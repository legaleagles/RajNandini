# Raj Nandini's Food Court

Menu and WhatsApp ordering website. Plain HTML, CSS and JavaScript, no build step.

- `index.html`: menu and order page
- `tables.html`: prints a QR card for each table
- `assets/menu.js`: **the only file to edit** for prices, dishes, sold-out items and shop details

- `assets/art.js`: draws each dish from its name and section
- `assets/party.js`: the biryani handi, the thali clock, the dining table and the wok

## 31 December packages
They are in `PARTY` at the top of `assets/menu.js`. They disappear by themselves at 1 am on 1 January 2027.
The usual price is added up from the menu, so the saving shown is always true.

## Before going live
1. In `assets/menu.js`, fill in the WhatsApp number, phone, timings, address and map link, and set `demo` to `false`.
2. In `index.html`, remove the `noindex` line so Google can list the site.
3. Print the table cards from the live website, so the QR codes carry the right address.

Fonts: Shrikhand and Mukta (SIL Open Font License). QR codes: qrcode-generator (MIT).
