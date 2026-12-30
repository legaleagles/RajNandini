# Raj Nandini's Food Court

Menu and WhatsApp ordering website. Plain HTML, CSS and JavaScript, no build step.

- `index.html`: menu and order page
- `assets/count.js`: visitor and order counts (numbers only). Tap the small chilli and handi at the bottom of the page three times to see them
- `tables.html`: prints a QR card for each table
- `assets/menu.js`: **the only file to edit** for prices, dishes, sold-out items and shop details

- `assets/name.svg`: the shop name, with Ganesha as the "j". For the website only, not for flyers or parcels
- `assets/art.js`: draws each dish from its name and section
- `assets/party.js`: the biryani handi, the thali clock, the dining table and the wok

## 31 December packages
They are in `PARTY` at the top of `assets/menu.js`. They disappear by themselves when the shop closes, 11:30 pm on 31 December 2026.
The usual price is added up from the menu, so the saving shown is always true.

## Live since 30 December 2026
Orders go to the WhatsApp number in `assets/menu.js`.
After changing any file in `assets`, raise the `?v=` number in `index.html` so phones load the new version.

Fonts: Shrikhand and Mukta (SIL Open Font License). QR codes: qrcode-generator (MIT).
