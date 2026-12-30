/* Raj Nandini's Food Court: shop details and menu.
   This is the only file to edit for prices, dishes and shop details. */

const SHOP = {
  name: "Raj Nandini's Food Court",
  demo: false,       // change to false when the owner is ready to take real orders
  whatsapp: "919052717222",      // order number with 91 in front, digits only, e.g. "919876543210"
  phone: "919052717222",         // number for calls and catering, same format
  timings: "12 noon to 11:30 pm",       // e.g. "11 am to 11 pm, all days"
  opens: "12:00",    // pickup times allowed, 24-hour clock
  closes: "23:30",
  address: "Plot no. 402, Surekha Enclave, APR Nagar, Patancheru",
  mapLink: "https://www.google.com/maps/search/?api=1&query=17.5431753%2C78.2726115&query_place_id=ChIJK4TlwAnzyzsRPDn3mwb_5Cs"        // Google Maps share link
};

/* 31 December packages. They switch off by themselves at "until" (India time).
   "items" uses dish names exactly as in the menu below, with the quantity.
   The website works out the usual price from the menu and shows the saving.
   price: null shows "Ask for a price" instead. */
const PARTY = {
  until: "2026-12-31T23:30:00+05:30",
  handiNote: "Please order handis by 5 pm on 31 December.",
  packs: [
    { name: "Midnight for Two", serves: 2, type: "n", price: 449,
      items: { "Chicken 65": 1, "Chicken Dum Biryani": 2 } },
    { name: "Family Countdown", serves: 4, type: "n", price: 1049,
      items: { "Chicken Manchurian": 1, "Tandoori Chicken Half": 1, "Chicken Dum Biryani": 4 } },
    { name: "Full Gang Feast", serves: 8, type: "n", price: 2149,
      items: { "Tandoori Chicken Full": 1, "Chicken Lollipop": 1, "Chicken Majestic": 1, "Chicken Noodles": 2, "Chicken Dum Biryani": 6 } },
    { name: "Party Handi 10", serves: 10, type: "n", price: 1349, handi: true, items: { "Chicken Dum Biryani": 10 } },
    { name: "Party Handi 20", serves: 20, type: "n", price: 2669, handi: true, items: { "Chicken Dum Biryani": 20 } },
    { name: "Party Handi 30", serves: 30, type: "n", price: 3990, handi: true, items: { "Chicken Dum Biryani": 30 } },
    { name: "Party Handi 50", serves: 50, type: "n", price: 6649, handi: true, items: { "Chicken Dum Biryani": 50 } },
    { name: "Party Handi 100", serves: 100, type: "n", price: 14000, handi: true, items: { "Chicken Dum Biryani": 100 } },
    { name: "Party Handi 200", serves: 200, type: "n", price: 27000, handi: true, items: { "Chicken Dum Biryani": 200 } },
    { name: "Green Midnight for Two", serves: 2, type: "v", price: 469,
      items: { "Paneer 65": 1, "Veg Biryani": 2 } },
    { name: "Green Family Countdown", serves: 4, type: "v", price: 1139,
      items: { "Paneer 65": 1, "Gobi Manchurian": 1, "Veg Biryani": 2, "Veg Fried Rice": 1, "Paneer Butter Masala": 1, "Butter Naan": 4 } },
    { name: "Green Gang Feast", serves: 8, type: "v", price: 1929,
      items: { "Paneer Majestic": 1, "Gobi 65": 1, "Veg Manchurian": 1, "Veg Biryani": 5, "Veg Noodles": 2, "Paneer Butter Masala": 1, "Butter Naan": 6 } },
    { name: "Green Handi 10", serves: 10, type: "v", price: null, handi: true, items: { "Veg Biryani": 10 } },
    { name: "Green Handi 20", serves: 20, type: "v", price: null, handi: true, items: { "Veg Biryani": 20 } },
    { name: "Green Handi 30", serves: 30, type: "v", price: null, handi: true, items: { "Veg Biryani": 30 } },
    { name: "Green Handi 50", serves: 50, type: "v", price: null, handi: true, items: { "Veg Biryani": 50 } },
    { name: "Green Handi 100", serves: 100, type: "v", price: null, handi: true, items: { "Veg Biryani": 100 } },
    { name: "Green Handi 200", serves: 200, type: "v", price: null, handi: true, items: { "Veg Biryani": 200 } }
  ]
};

/* One dish per line: name | price | type
   type: v = veg, e = egg, n = non-veg
   Add "| sold out" at the end of a line to mark it sold out. */
const MENU_TEXT = {
"Biryanis": `
Veg Biryani | 160 | v
Paneer Biryani | 210 | v
Mushroom Biryani | 210 | v
Kaju Biryani | 260 | v
Egg Biryani | 140 | e
Chicken Dum Biryani | 149 | n
Chicken Fry Piece Biryani | 220 | n
Chicken 65 Biryani | 260 | n
Chicken Lollipop Biryani | 260 | n
Boneless Chicken Biryani | 260 | n
Chicken Mughlai Biryani | 260 | n`,
"Veg starters": `
Veg Manchurian | 150 | v
Veg Manchurian Wet | 160 | v
Gobi 65 | 160 | v
Gobi Chilli | 160 | v
Gobi Chilli Wet | 170 | v
Gobi Manchurian | 160 | v
Gobi Manchurian Wet | 170 | v
Paneer 65 | 200 | v
Paneer Chilli | 200 | v
Paneer Manchurian | 200 | v
Paneer Majestic | 220 | v
Mushroom 65 | 200 | v
Mushroom Chilli | 200 | v
Mushroom Manchurian | 200 | v
Mushroom Roast | 220 | v
Mushroom Pepper | 220 | v`,
"Non-veg starters": `
Chicken 65 | 200 | n
Chicken Chilli | 200 | n
Chicken Chilli Wet | 220 | n
Chicken Manchurian | 200 | n
Chicken Manchurian Wet | 220 | n
Chicken Lollipop | 240 | n
Chicken Majestic | 220 | n
Chicken 555 | 220 | n
Chicken Dragon | 220 | n
Chicken Garlic | 220 | n
Chicken Ginger | 200 | n
Chicken Pepper | 210 | n
Chicken Roast | 210 | n
Chicken Lemon | 210 | n
Chicken Salt & Pepper | 220 | n
Egg Manchurian | 180 | e
Egg 65 | 190 | e
Egg Chilli | 190 | e`,
"Fried rice": `
Jeera Rice | 180 | v
Tomato Rice | 180 | v
Veg Fried Rice | 130 | v
Schezwan Veg Fried Rice | 150 | v
Mixed Veg Fried Rice | 160 | v
Veg Manchurian Fried Rice | 160 | v
Gobi Fried Rice | 160 | v
Paneer Fried Rice | 190 | v
Mushroom Fried Rice | 190 | v
Egg Fried Rice | 150 | e
Double Egg Fried Rice | 160 | e
Chicken Fried Rice | 170 | n
Double Egg Chicken Fried Rice | 180 | n
Schezwan Chicken Fried Rice | 190 | n`,
"Noodles": `
Veg Noodles | 130 | v
Gobi Veg Noodles | 160 | v
Veg Manchurian Noodles | 160 | v
Mixed Veg Noodles | 160 | v
Schezwan Veg Noodles | 150 | v
Egg Noodles | 150 | e
Double Egg Noodles | 160 | e
Chicken Noodles | 170 | n
Double Egg Chicken Noodles | 180 | n`,
"Tandoori": `
Tandoori Chicken Full | 699 | n
Tandoori Chicken Half | 370 | n
Tangdi Chicken Full | 420 | n
Tangdi Chicken Half | 210 | n
Paneer Tikka | 300 | v
Chicken Tikka | 340 | n
Malai Kabab | 340 | n`,
"Veg curries": `
Dal Fry | 170 | v
Dal Tadka | 190 | v
Kadai Veg | 210 | v
Veg Kolhapuri | 220 | v
Tomato Curry | 190 | v
Capsicum Masala | 190 | v
Kaju Tomato | 260 | v
Paneer Tikka Masala | 320 | v
Kaju Paneer | 280 | v
Paneer Butter Masala | 260 | v
Mushroom Masala | 260 | v
Kaju Curry | 300 | v
Mixed Veg Curry | 200 | v
Methi Chaman | 320 | v
Paneer Shahi Kurma | 320 | v
Kadai Paneer | 280 | v
Malai Kofta | 320 | v`,
"Non-veg curries": `
Andhra Chicken Curry | 280 | n
Butter Chicken | 300 | n
Chicken Tikka Masala | 340 | n
Chicken Mughlai | 320 | n
Kadai Chicken | 300 | n
Afghani Chicken | 320 | n
Methi Chicken | 300 | n
Punjabi Chicken | 340 | n
Hyderabadi Chicken | 340 | n
Chicken Kolhapuri | 320 | n
Egg Curry | 190 | e
Egg Bhurji | 180 | e
Egg Kheema Curry | 200 | e
Egg Masala | 180 | e`,
"Rotis": `
Tandoori Roti | 20 | v
Phulka | 20 | v
Plain Naan | 40 | v
Butter Naan | 50 | v
Methi Roti | 40 | v
Garlic Naan | 60 | v
Butter Roti | 25 | v
Aloo Paratha | 100 | v
Paneer Paratha | 120 | v
Masala Kulcha | 120 | v`
};

const MENU = Object.entries(MENU_TEXT).map(([title, text]) => ({
  title,
  id: title.toLowerCase().replace(/[^a-z]+/g, "-"),
  items: text.trim().split("\n").map(line => {
    const [name, price, type, flag] = line.split("|").map(s => s.trim());
    return { name, price: Number(price), type, section: title, soldOut: flag === "sold out" };
  })
}));
