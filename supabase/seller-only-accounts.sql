drop policy if exists "Customers and admins can read orders" on public.orders;
drop policy if exists "Admins can read orders" on public.orders;
create policy "Admins can read orders"
  on public.orders for select to authenticated
  using (public.is_admin());

drop policy if exists "Verified customers can create orders" on public.orders;
revoke insert on public.orders from authenticated;
revoke insert (customer_id, customer_email, data, status) on public.orders from authenticated;
