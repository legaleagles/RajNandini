/* Private numbers for the shop. Counts only: no names, phone numbers or order details.
   Bottom of the page: chilli = visitors today, handi = orders sent to WhatsApp today.
   Three quick taps on them open the full numbers. That phone is then no longer counted.
   The counts live at abacus.jasoncameron.dev. If it is down, nothing else on the site is affected. */
(() => {
const API = "https://abacus.jasoncameron.dev/", SPACE = "/rajnandini-food-court/";
const LIVE = ["legaleagles.github.io", "rajnandinibiryani.co.in", "www.rajnandinibiryani.co.in"].includes(location.hostname);
const day = back => new Date(Date.now() + 19800000 - back * 864e5).toISOString().slice(0, 10);   /* India date */
const box = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
const hit = kind => {
  if (!LIVE || box.get("rn-staff")) return;
  for (const key of [kind + "-" + day(0), kind + "-all"]) fetch(API + "hit" + SPACE + key, { keepalive: true }).catch(() => {});
};
const read = key => fetch(API + "get" + SPACE + key, { cache: "no-store" }).then(r => r.status === 404 ? { value: 0 } : r.ok ? r.json() : Promise.reject()).then(d => d.value).catch(() => "?");

if (box.get("rn-day") !== day(0)) { hit("visit"); box.set("rn-day", day(0)); }
addEventListener("shop", e => hit(e.detail));
document.addEventListener("click", e => {
  const a = e.target.closest?.("a"); if (!a) return;
  if (a.href.startsWith("tel:")) hit("call"); else if (a.href.includes("google.com/maps")) hit("map");
});

const mark = document.getElementById("mark"); if (!mark) return;
const [v, o] = mark.querySelectorAll("span");
const show = async () => { [v.textContent, o.textContent] = await Promise.all([read("visit-" + day(0)), read("order-" + day(0))]); };
new IntersectionObserver((seen, eye) => { if (seen[0].isIntersecting) { eye.disconnect(); show(); } }).observe(mark);

let taps = [];
mark.onclick = async () => {
  taps = [...taps.filter(t => Date.now() - t < 1500), Date.now()];
  if (taps.length < 3) return;
  taps = []; box.set("rn-staff", "1");
  const d = document.createElement("dialog"); d.className = "nums"; d.innerHTML = "<p>Loading</p>"; document.body.append(d); d.showModal();
  d.onclick = e => { if (e.target === d || e.target.tagName === "BUTTON") d.close(); }; d.onclose = () => d.remove();
  const rows = [["Visitors", "visit"], ["Orders sent to WhatsApp", "order"], ["Handi price asked", "ask"], ["Calls tapped", "call"], ["Map opened", "map"]];
  const got = await Promise.all(rows.map(([, k]) => Promise.all([day(0), day(1), "all"].map(w => read(k + "-" + w)))));
  d.innerHTML = `<h2>Shop numbers</h2><table><tr><th></th><th>Today</th><th>Yesterday</th><th>Total</th></tr>${rows.map(([n], i) => `<tr><th>${n}</th>${got[i].map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table><p>Counting started 30 December 2026. "Orders" means WhatsApp was opened with an order typed in. Your phone is no longer counted.</p><button type="button">Close</button>`;
  show();
};
})();
