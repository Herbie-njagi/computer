-- Run this SQL in the Supabase SQL Editor to enable Spare Parts & Accessories
-- categories (0..3) and technical icons alongside Laptops (4) and Desktop computers (5).

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category in (0, 1, 2, 3, 4, 5));

alter table public.products
  drop constraint if exists products_icon_type_check;

alter table public.products
  add constraint products_icon_type_check
  check (
    icon_type in (
      'laptop', 'desktop',
      'dimm', 'sodimm', 'ssd25', 'nvme', 'hdd', 'psu', 'cooler', 'mobo', 'paste',
      'battery', 'charger', 'screen', 'lkey',
      'hub', 'coolpad', 'mouse', 'keyboard', 'hdmi', 'flash', 'headset', 'webcam',
      'router', 'cat6', 'toner'
    )
  );
