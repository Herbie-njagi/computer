alter table public.admins drop constraint if exists admins_role_check;
alter table public.admins
  add constraint admins_role_check check (role in ('admin', 'superadmin'));

insert into public.admins (email, display_name, role)
values ('herbertnjagi4@gmail.com', 'Superadmin', 'superadmin')
on conflict (email) do update
set display_name = case
      when public.admins.display_name = '' then excluded.display_name
      else public.admins.display_name
    end,
    role = 'superadmin';

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users as user_record
    where user_record.id = (select auth.uid())
      and user_record.email_confirmed_at is not null
      and (
        lower(user_record.email) = 'herbertnjagi4@gmail.com'
        or exists (
          select 1
          from public.admins as admin_record
          where admin_record.role in ('admin', 'superadmin')
            and (
              lower(admin_record.email) = lower(user_record.email)
              or admin_record.user_id = user_record.id
            )
        )
      )
  );
$$;

create or replace function public.is_superadmin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from auth.users as user_record
    where user_record.id = (select auth.uid())
      and user_record.email_confirmed_at is not null
      and lower(user_record.email) = 'herbertnjagi4@gmail.com'
  );
$$;

create or replace function public.guard_site_image_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  images_changed boolean;
  trusted_service_request boolean;
begin
  trusted_service_request := coalesce((select auth.jwt() ->> 'role'), '') = 'service_role';

  if tg_op = 'INSERT' then
    images_changed :=
      coalesce(new.content ->> 'heroImageUrl', '') <> ''
      or coalesce(new.content ->> 'brandLogoUrl', '') <> '';
  elsif tg_op = 'DELETE' then
    images_changed :=
      coalesce(old.content ->> 'heroImageUrl', '') <> ''
      or coalesce(old.content ->> 'brandLogoUrl', '') <> '';
  else
    images_changed :=
      coalesce(new.content ->> 'heroImageUrl', '') is distinct from coalesce(old.content ->> 'heroImageUrl', '')
      or coalesce(new.content ->> 'brandLogoUrl', '') is distinct from coalesce(old.content ->> 'brandLogoUrl', '');
  end if;

  if images_changed and not public.is_superadmin() and not trusted_service_request then
    raise exception 'Superadmin permission required to change storefront images.' using errcode = '42501';
  end if;

  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_site_images_for_superadmin on public.site_content;
create trigger protect_site_images_for_superadmin
  before insert or update or delete on public.site_content
  for each row execute function public.guard_site_image_changes();

create or replace function public.get_superadmin_analytics()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_superadmin() then
    raise exception 'Superadmin permission required.' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'orders', (
      select jsonb_build_object(
        'total', count(*),
        'orderValue', coalesce(sum(
          case
            when order_record.status <> 'Cancelled'
              and (order_record.data ->> 'total') ~ '^[0-9]+([.][0-9]+)?$'
            then (order_record.data ->> 'total')::numeric
            else 0::numeric
          end
        ), 0),
        'averageOrderValue', coalesce(round(avg(
          case
            when order_record.status <> 'Cancelled'
              and (order_record.data ->> 'total') ~ '^[0-9]+([.][0-9]+)?$'
            then (order_record.data ->> 'total')::numeric
            else null
          end
        ), 2), 0),
        'byStatus', coalesce((
          select jsonb_object_agg(status_counts.status, status_counts.total)
          from (
            select order_record.status, count(*) as total
            from public.orders as order_record
            group by order_record.status
          ) as status_counts
        ), '{}'::jsonb)
      )
      from public.orders as order_record
    ),
    'products', (
      select jsonb_build_object(
        'total', count(*),
        'active', count(*) filter (where product_record.active),
        'lowStock', count(*) filter (where product_record.stock between 1 and 3),
        'outOfStock', count(*) filter (where product_record.stock = 0),
        'unitsInStock', coalesce(sum(product_record.stock), 0)
      )
      from public.products as product_record
    ),
    'sellerListings', (
      select jsonb_build_object(
        'total', count(*),
        'pending', count(*) filter (where listing_record.status = 'pending'),
        'approved', count(*) filter (where listing_record.status = 'approved'),
        'rejected', count(*) filter (where listing_record.status = 'rejected')
      )
      from public.seller_listings as listing_record
    ),
    'customers', (
      select jsonb_build_object(
        'registered', count(*),
        'verified', count(*) filter (where user_record.email_confirmed_at is not null),
        'newLast30Days', count(*) filter (where user_record.created_at >= now() - interval '30 days')
      )
      from auth.users as user_record
    ),
    'monthlyOrders', coalesce((
      select jsonb_agg(
        jsonb_build_object(
          'month', to_char(monthly.month_start, 'YYYY-MM'),
          'orders', monthly.total,
          'orderValue', monthly.order_value
        )
        order by monthly.month_start
      )
      from (
        select
          generated.month_start,
          count(order_record.id) as total,
          coalesce(sum(
            case
              when order_record.status <> 'Cancelled'
                and (order_record.data ->> 'total') ~ '^[0-9]+([.][0-9]+)?$'
              then (order_record.data ->> 'total')::numeric
              else 0::numeric
            end
          ), 0) as order_value
        from generate_series(
          date_trunc('month', now()) - interval '5 months',
          date_trunc('month', now()),
          interval '1 month'
        ) as generated(month_start)
        left join public.orders as order_record
          on order_record.created_at >= generated.month_start
          and order_record.created_at < generated.month_start + interval '1 month'
        group by generated.month_start
      ) as monthly
    ), '[]'::jsonb)
  );
end;
$$;

revoke all on function public.is_superadmin() from public, anon;
grant execute on function public.is_superadmin() to authenticated;
revoke all on function public.get_superadmin_analytics() from public, anon, authenticated;
grant execute on function public.get_superadmin_analytics() to authenticated;
