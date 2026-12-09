# Bytebay Parts

Prototype storefront for selling computer spare parts and accessories.

## Open it
Double-click `index.html`. It runs in any modern browser, with no install or server needed.

## What it does
- Browse 24 example products, search, filter by category, sort by price or name
- Cart (kept in the browser), delivery regions with fees, checkout form
- Payment options shown: M-Pesa, card, cash on delivery

## What it does not do yet
It is a prototype. Products, prices and stock are example data in the `P` array inside `index.html`, and placing an order does not charge anyone or send the order anywhere. Going live needs a hosted shop platform or a backend with a real payment gateway and order handling.

## Easy edits (all inside `index.html`)
- Shop name: search for `Bytebay Parts`
- Products: edit the `P` array
- Delivery regions and fees: edit `ZONES`; free-delivery threshold: `FREE_OVER`
- Colours and fonts: the `:root` block at the top of the `<style>`
