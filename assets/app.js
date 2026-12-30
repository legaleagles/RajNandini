(() => {
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const rs = n => "₹" + n.toLocaleString("en-IN");
const TYPES = { v: "Veg", e: "Egg", n: "Non-veg" };
document.body.insertAdjacentHTML("afterbegin", DEFS);
const byName = new Map(MENU.flatMap(s => s.items).map(d => [d.name, d]));
const partyOn = Date.now() < Date.parse(PARTY.until);
if (partyOn) PARTY.packs.forEach(p => {
  const dishes = Object.entries(p.items);
  p.section = "Biryanis";
  p.inside = dishes.map(([n, q]) => `${q} ${n}`).join(", ");
  p.usual = dishes.reduce((t, [n, q]) => t + byName.get(n).price * q, 0);
  p.soldOut = dishes.some(([n]) => byName.get(n).soldOut);
  if (p.price) byName.set(p.name, p);
});
const KEY = "rajnandini-order";

/* The order is remembered on this phone until it is sent. */
let cart = new Map();
try {
  for (const [n, q] of JSON.parse(localStorage.getItem(KEY) || "[]"))
    if (byName.has(n) && !byName.get(n).soldOut && q > 0 && q < 100) cart.set(n, q);
} catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...cart])); } catch {} };

function fillQty(box, d) {
  const q = cart.get(d.name) || 0;
  box.replaceChildren();
  if (d.soldOut) { box.append(el("em", "", "Sold out")); return; }
  if (!q) {
    const b = el("button", "add", "Add"); b.type = "button";
    b.setAttribute("aria-label", "Add " + d.name);
    b.onclick = () => change(d, 1, box);
    box.append(b); return;
  }
  const less = el("button", "st", "−"), more = el("button", "st", "+");
  less.type = more.type = "button";
  less.setAttribute("aria-label", "One less " + d.name);
  more.setAttribute("aria-label", "One more " + d.name);
  less.onclick = () => change(d, -1, box, "less");
  more.onclick = () => change(d, 1, box);
  box.append(less, el("b", "", q), more);
}
function change(d, by, box, which) {
  const q = Math.min(99, (cart.get(d.name) || 0) + by);
  q > 0 ? cart.set(d.name, q) : cart.delete(d.name);
  save();
  document.querySelectorAll(".qty").forEach(b => { if (b.dataset.dish === d.name) fillQty(b, d); });
  if (box.isConnected) (which === "less" ? box.querySelector("button") : box.querySelector("button:last-child"))?.focus({ preventScroll: true });
  sums();
  if (!q) lines();
}
function row(d) {
  const li = el("li", "dish" + (d.soldOut ? " out" : ""));
  const m = el("i", "mark " + d.type); m.setAttribute("role", "img"); m.setAttribute("aria-label", TYPES[d.type]);
  const box = el("div", "qty"); box.dataset.dish = d.name; fillQty(box, d);
  const pic = el("span", "pic"); pic.innerHTML = art(d.items ? byName.get(Object.keys(d.items).find(n => n.includes("Biryani"))) : d);
  const tx = el("div", "tx"), pr = el("span", "pr"); pr.append(m, rs(d.price));
  tx.append(el("span", "nm", d.name));
  if (d.inside) tx.append(el("span", "in", d.inside));
  tx.append(pr); li.append(pic, tx, box);
  return li;
}

/* Menu */
MENU.forEach(s => {
  const sec = el("section"); sec.id = s.id;
  const ul = el("ul", "dishes");
  s.rows = s.items.map(d => { const li = row(d); ul.append(li); return [d, li]; });
  sec.append(el("h2", "", s.title), ul); $("menu").append(sec);
  const a = el("a", "", s.title); a.href = "#" + s.id; $("nav").append(a);
  s.sec = sec; s.link = a;
});
const none = el("p", "none", "No dish matches. Try a shorter word, or turn off Veg only.");
none.hidden = true; $("menu").append(none);

function filter() {
  const words = $("q").value.toLowerCase().split(/\s+/).filter(Boolean), veg = $("vegOnly").checked;
  let any = false;
  MENU.forEach(s => {
    let n = 0;
    s.rows.forEach(([d, li]) => {
      const hay = (d.name + " " + s.title).toLowerCase();
      const ok = (!veg || d.type === "v") && words.every(w => hay.includes(w));
      li.hidden = !ok; n += ok;
    });
    s.sec.hidden = s.link.hidden = !n; any = any || n > 0;
  });
  none.hidden = any; spy();
}
$("q").oninput = $("vegOnly").onchange = () => {
  filter();
  const top = $("menu").offsetTop - document.querySelector(".tools").offsetHeight;
  if (scrollY > top) scrollTo({ top, behavior: "instant" });
};

let current;
function spy() {
  const shown = MENU.filter(s => !s.sec.hidden);
  let now = shown[0];
  for (const s of shown) if (s.sec.getBoundingClientRect().top < 170) now = s;
  if (now === current) return;
  current = now;
  MENU.forEach(s => s.link.classList.toggle("on", s === now));
  if (now) $("nav").scrollTo({ left: now.link.offsetLeft - $("nav").offsetLeft - 20 });
}
addEventListener("scroll", spy, { passive: true });

/* Order ticket */
const total = () => [...cart].reduce((t, [n, q]) => t + byName.get(n).price * q, 0);
function sums() {
  const n = [...cart.values()].reduce((a, b) => a + b, 0);
  $("bar").hidden = !n;
  $("barText").textContent = `${n} ${n === 1 ? "item" : "items"}, ${rs(total())}`;
  $("total").textContent = rs(total());
  if (!n && $("ticket").open) $("ticket").close();
}
function lines() { $("lines").replaceChildren(...[...cart.keys()].map(n => row(byName.get(n)))); }
const mode = () => document.querySelector("[name=mode]:checked").value;
function showMode() {
  $("tableF").hidden = mode() !== "Dine-in"; $("timeF").hidden = mode() !== "Pickup"; $("err").textContent = "";
}
document.querySelectorAll("[name=mode]").forEach(r => r.onchange = showMode);
$("bar").onclick = () => { lines(); $("err").textContent = ""; $("ticket").showModal(); };
$("close").onclick = () => $("ticket").close();
$("ticket").onclick = e => { if (e.target === $("ticket")) $("ticket").close(); };

/* Pickup day and time */
const pad = n => String(n).padStart(2, "0");
const stamp = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const clock = t => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + pad(m) : ""} ${h < 12 ? "am" : h === 12 && !m ? "noon" : "pm"}`; };
$("time").min = stamp(new Date());
$("time").max = stamp(new Date(Date.now() + 60 * 864e5));
$("time").onclick = () => { try { $("time").showPicker(); } catch {} };
$("time").onchange = () => { $("err").textContent = $("time").value ? pickupError() : ""; };
function pickupError() {
  const t = $("time").value;
  if (!t) return "Choose the pickup day and time.";
  if (t < stamp(new Date())) return "That time has passed. Choose a later time.";
  const at = t.slice(11, 16);
  return at < SHOP.opens || at > SHOP.closes ? `Choose a time between ${clock(SHOP.opens)} and ${clock(SHOP.closes)}.` : "";
}
function pickupText() {
  const t = $("time").value, d = new Date(t);
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()], month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()];
  return `${day} ${d.getDate()} ${month}, ${clock(t.slice(11, 16))}`;
}

$("form").onsubmit = e => {
  e.preventDefault();
  const v = id => $(id).value.trim(), dine = mode() === "Dine-in";
  const missing = dine && !v("table") ? ["table", "Enter your table number."]
    : !dine && pickupError() ? ["time", pickupError()]
    : !v("name") ? ["name", "Enter your name."] : null;
  if (missing) { $("err").textContent = missing[1]; $(missing[0]).focus(); return; }
  const msg = [
    (SHOP.demo ? "[Demo] " : "") + "*Order for " + SHOP.name + "*",
    dine ? "Dine-in, table " + v("table") : "Pickup: " + pickupText(),
    "Name: " + v("name"), "",
    ...[...cart].flatMap(([n, q]) => { const d = byName.get(n);
      return [`${q} x ${n} = ${rs(d.price * q)}`, ...(d.inside ? [`   (each pack: ${d.inside})`] : [])]; }), "",
    "*Total: " + rs(total()) + "*",
    ...(v("note") ? ["Note: " + v("note")] : [])
  ].join("\n");
  whatsapp(msg, "order");
};
function whatsapp(msg, kind) { dispatchEvent(new CustomEvent("shop", { detail: kind })); open("https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener"); }

/* Shop details */
$("hint").textContent = SHOP.whatsapp
  ? "WhatsApp opens with your order typed in. Press send there. The restaurant will confirm it."
  : "Demo: WhatsApp asks you which chat to send to. Choose your own chat to see how the order looks.";
const link = (href, text) => { const a = el("a", "", text); a.href = href; return a; };
const phone = SHOP.phone.replace(/^91(\d{5})(\d{5})$/, "$1 $2");
const callLink = () => link("tel:+" + SHOP.phone, "Call " + phone);
$("demo").hidden = false;
if (!SHOP.demo) $("demo").replaceChildren(`Open ${SHOP.timings}. `, callLink());
if (SHOP.phone) $("catering").append(callLink());
else $("catering").textContent = "Phone number to be added.";
$("visit").append(SHOP.timings || "Timings to be added.", el("br"), SHOP.address || (SHOP.demo ? "Address to be added." : "Call us for directions."));
if (SHOP.mapLink) $("visit").append(el("br"), link(SHOP.mapLink, "Open in Google Maps"));

/* A table QR opens the page with ?table=5 */
const t = (new URLSearchParams(location.search).get("table") || "").replace(/\D/g, "").slice(0, 3);
if (t) {
  $("tableTag").hidden = false; $("tableTag").textContent = "You are at table " + t;
  document.querySelector("[value=Dine-in]").checked = true; $("table").value = t;
}
showMode(); sums(); spy();
startParty({ $, el, rs, byName, partyOn, whatsapp,
  veg: () => $("vegOnly").checked,
  add: names => { names.forEach(n => cart.set(n, Math.min(99, (cart.get(n) || 0) + 1))); save();
    document.querySelectorAll(".qty").forEach(b => { if (names.includes(b.dataset.dish)) fillQty(b, byName.get(b.dataset.dish)); }); sums(); } });
})();
