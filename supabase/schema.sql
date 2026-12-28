create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  name text not null check (char_length(name) between 2 and 140),
  category integer not null check (category in (0, 1, 2, 3, 4, 5)),
  price numeric not null check (price between 0 and 10000000),
  spec text not null default '' check (char_length(spec) <= 220),
  sku text not null check (char_length(sku) between 2 and 32 and sku ~ '^[A-Za-z0-9_-]+$'),
  stock integer not null check (stock between 0 and 100000),
  icon_type text not null check (
    icon_type in (
      'laptop', 'desktop',
      'dimm', 'sodimm', 'ssd25', 'nvme', 'hdd', 'psu', 'cooler', 'mobo', 'paste',
      'battery', 'charger', 'screen', 'lkey',
      'hub', 'coolpad', 'mouse', 'keyboard', 'hdmi', 'flash', 'headset', 'webcam',
      'router', 'cat6', 'toner'
    )
  ),
  image_url text not null default '' check (
    char_length(image_url) <= 500 and (
      image_url = '' or image_url ~* '^https?://[^[:space:]]+$' or
      image_url ~ '^/src/assets/images/[A-Za-z0-9_./-]+$'
    )
  ),
  image_urls text[] not null default '{}',
  note text not null default '' check (char_length(note) <= 400),
  box text not null default '' check (char_length(box) <= 300),
  active boolean not null default false,
  sort_order integer not null default 100 check (sort_order between 0 and 100000),
  updated_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (cardinality(image_urls) <= 5)
);

create table if not exists public.site_content (
  id text primary key check (id = 'main'),
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  updated_by text,
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  email text primary key check (email = lower(email)),
  user_id uuid,
  display_name text not null default '',
  role text not null default 'admin' check (role in ('admin', 'superadmin')),
  added_at timestamptz not null default now(),
  added_by text
);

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

create table if not exists public.orders (
  id text primary key default gen_random_uuid()::text,
  customer_id uuid references auth.users(id) on delete set null,
  customer_email text,
  legacy_customer_id text,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  status text not null default 'Received'
    check (status in ('Received', 'Confirmed', 'Preparing', 'Dispatched', 'Delivered', 'Cancelled')),
  tracking_number text check (tracking_number is null or char_length(tracking_number) <= 80),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (customer_email is null or customer_email = lower(customer_email))
);

create table if not exists public.seller_listings (
  id text primary key default gen_random_uuid()::text,
  owner_id uuid references auth.users(id) on delete set null,
  owner_email text,
  legacy_owner_id text,
  title text not null check (char_length(title) between 2 and 120),
  computer_type text not null check (computer_type in ('laptop', 'desktop')),
  image_url text not null check (
    char_length(image_url) between 1 and 500 and
    (image_url ~* '^https?://[^[:space:]]+$' or image_url ~ '^/src/assets/images/[A-Za-z0-9_./-]+$')
  ),
  image_urls jsonb not null default '[]'::jsonb,
  specs text not null check (char_length(specs) between 5 and 1000),
  price numeric not null check (price between 1 and 10000000),
  contact_phone text not null check (char_length(contact_phone) between 9 and 24 and contact_phone ~ '^[0-9+() -]+$'),
  location text not null check (char_length(location) between 2 and 160),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (owner_email is null or owner_email = lower(owner_email))
);

alter table public.seller_listings
  add column if not exists image_urls jsonb not null default '[]'::jsonb;
update public.seller_listings
set image_urls = jsonb_build_array(image_url)
where image_urls = '[]'::jsonb;
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'seller_listings_image_urls_check'
      and conrelid = 'public.seller_listings'::regclass
  ) then
    alter table public.seller_listings
      add constraint seller_listings_image_urls_check
      check (
        case
          when jsonb_typeof(image_urls) = 'array'
            then jsonb_array_length(image_urls) between 1 and 6
              and image_urls ->> 0 = image_url
          else false
        end
      );
  end if;
end $$;

create index if not exists products_active_order_idx on public.products (active, sort_order, name);
create index if not exists seller_listings_status_created_idx on public.seller_listings (status, created_at desc);
create index if not exists seller_listings_owner_idx on public.seller_listings (owner_id, created_at desc);
create index if not exists orders_customer_idx on public.orders (customer_id, created_at desc);
create index if not exists orders_customer_email_idx on public.orders (lower(customer_email), created_at desc);

create or replace function public.is_email_verified()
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
  );
$$;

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

grant execute on function public.is_email_verified() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
revoke all on function public.is_superadmin() from public, anon;
grant execute on function public.is_superadmin() to authenticated;
revoke all on function public.get_superadmin_analytics() from public, anon, authenticated;
grant execute on function public.get_superadmin_analytics() to authenticated;

alter table public.products enable row level security;
alter table public.site_content enable row level security;
alter table public.admins enable row level security;
alter table public.orders enable row level security;
alter table public.seller_listings enable row level security;

drop policy if exists "Public can read active computer products" on public.products;
create policy "Public can read active computer products"
  on public.products for select to anon, authenticated
  using (active);
drop policy if exists "Admins manage computer products" on public.products;
create policy "Admins manage computer products"
  on public.products for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read storefront content" on public.site_content;
create policy "Public can read storefront content"
  on public.site_content for select to anon, authenticated
  using (id = 'main');
drop policy if exists "Admins manage storefront content" on public.site_content;
create policy "Admins manage storefront content"
  on public.site_content for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can read administrator list" on public.admins;
create policy "Admins can read administrator list"
  on public.admins for select to authenticated
  using (public.is_admin());

drop policy if exists "Customers and admins can read orders" on public.orders;
drop policy if exists "Admins can read orders" on public.orders;
create policy "Admins can read orders"
  on public.orders for select to authenticated
  using (public.is_admin());
drop policy if exists "Verified customers can create orders" on public.orders;
drop policy if exists "Admins can update orders" on public.orders;
create policy "Admins can update orders"
  on public.orders for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Public can read approved computer listings" on public.seller_listings;
create policy "Public can read approved computer listings"
  on public.seller_listings for select to anon, authenticated
  using (status = 'approved');
drop policy if exists "Verified sellers can read their listings" on public.seller_listings;
create policy "Verified sellers can read their listings"
  on public.seller_listings for select to authenticated
  using (
    public.is_admin()
    or (
      public.is_email_verified()
      and (
        owner_id = (select auth.uid())
        or lower(owner_email) = lower((select auth.jwt() ->> 'email'))
      )
    )
  );
drop policy if exists "Verified sellers can submit listings" on public.seller_listings;
create policy "Verified sellers can submit listings"
  on public.seller_listings for insert to authenticated
  with check (
    public.is_email_verified()
    and owner_id = (select auth.uid())
    and lower(owner_email) = lower((select auth.jwt() ->> 'email'))
    and status = 'pending'
  );
drop policy if exists "Admins can review seller listings" on public.seller_listings;
create policy "Admins can review seller listings"
  on public.seller_listings for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant usage on schema public to anon, authenticated;
grant select on public.products, public.site_content, public.seller_listings to anon, authenticated;
grant select, insert, update, delete on public.products, public.site_content to authenticated;
grant select on public.admins to authenticated;
revoke insert, update on public.orders from authenticated;
revoke insert (customer_id, customer_email, data, status) on public.orders from authenticated;
revoke insert, update on public.seller_listings from authenticated;
grant select on public.orders to authenticated;
grant update (status, tracking_number, updated_at) on public.orders to authenticated;
grant select on public.seller_listings to authenticated;
grant insert (owner_id, owner_email, title, computer_type, image_url, image_urls, specs, price, contact_phone, location, status)
  on public.seller_listings to authenticated;
grant update (status, updated_at) on public.seller_listings to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'computer-images',
  'computer-images',
  true,
  4194304,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read computer images" on storage.objects;
create policy "Public can read computer images"
  on storage.objects for select to public
  using (bucket_id = 'computer-images');
drop policy if exists "Verified users can upload computer images" on storage.objects;
create policy "Verified users can upload computer images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'computer-images'
    and public.is_email_verified()
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
drop policy if exists "Owners and admins can delete computer images" on storage.objects;
create policy "Owners and admins can delete computer images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'computer-images'
    and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or public.is_admin()
    )
  );
