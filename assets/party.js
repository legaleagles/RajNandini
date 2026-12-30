/* The biryani handi, the thali clock, the dining table and the wok. */
const CLOCK = ["Chicken Dum Biryani", "Paneer 65", "Chicken Noodles", "Dal Tadka", "Chicken Lollipop", "Butter Naan",
  "Egg Biryani", "Chicken 65", "Veg Fried Rice", "Butter Chicken", "Tandoori Chicken Half", "Kadai Paneer"]; /* 12 o'clock first */

/* Steel thali, 12 dishes as the hours. Hands: fork = hours, spoon = minutes, chilli = seconds. */
const CLOCK_PLATE = `<svg class="plate" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="198" fill="url(#steel)"/><circle cx="200" cy="200" r="184" fill="#C9D0D5"/><circle cx="200" cy="200" r="184" fill="none" stroke="#fff" stroke-width="2"/><circle cx="200" cy="200" r="98" fill="url(#steel)"/><circle cx="200" cy="200" r="93" fill="#F3F5F6"/></svg>`;
const CLOCK_HANDS = `<svg viewBox="0 0 400 400" aria-hidden="true">
<g id="hH"><path d="M200 214V160" stroke="#3A1D0F" stroke-width="8" stroke-linecap="round"/><path d="M190 128V148Q190 160 200 160Q210 160 210 148V128M200 128V158" stroke="#3A1D0F" stroke-width="5" stroke-linecap="round" fill="none"/></g>
<g id="hM"><path d="M200 218V146" stroke="#6B4C3B" stroke-width="6" stroke-linecap="round"/><ellipse cx="200" cy="128" rx="10" ry="17" fill="#6B4C3B"/><path d="M196 120Q196 116 200 115" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>
<g id="hS"><path d="M200 220C206 190 205 150 199 116C194 150 194 190 200 220z" fill="#D8261C"/><path d="M200 218V232" stroke="#1E7A3C" stroke-width="5" stroke-linecap="round"/></g>
<circle cx="200" cy="200" r="9" fill="#FFC914" stroke="#3A1D0F" stroke-width="3"/></svg>`;
const clockSpot = i => { const a = i * Math.PI / 6; return [50 + 35.6 * Math.sin(a), 50 - 35.6 * Math.cos(a)]; };

/* A round table seen from above with n chairs and the food in the middle */
function tableSVG(n, dishes, handi) {
  const w = Math.min(46, 860 / n), r = 168;
  let s = "";
  const cols = ["#C4261D", "#1D1547", "#1E7A3C", "#8A3C17"];
  for (let i = 0; i < n; i++) {
    const a = i / n * 360;
    s += `<g transform="rotate(${a.toFixed(1)} 200 200)"><g class="chair" style="transform-origin:200px 200px;animation-delay:${Math.min(600, i * 25)}ms"><rect x="${200 - w * .42}" y="${200 - r - w * .32}" width="${w * .84}" height="${w * .8}" rx="${w * .22}" fill="${cols[i % 4]}"/><rect x="${200 - w * .46}" y="${200 - r - w * .5}" width="${w * .92}" height="${w * .24}" rx="${w * .12}" fill="#3A1D0F"/></g></g>`;
  }
  s += `<circle cx="203" cy="207" r="148" fill="#3A1D0F" opacity=".25"/><circle cx="200" cy="200" r="148" fill="#7A431F"/><circle cx="200" cy="200" r="140" fill="#9A5A2E"/><path d="M75 160Q200 140 325 162M64 205Q200 190 336 208M80 252Q200 240 320 256" stroke="#7A431F" stroke-width="2.500" fill="none" opacity=".6"/>`;
  if (n <= 10) for (let i = 0; i < n; i++) s += `<g transform="rotate(${i / n * 360} 200 200)"><circle cx="200" cy="82" r="${n > 8 ? 17 : 20}" fill="url(#china)"/><circle cx="200" cy="82" r="${n > 8 ? 11 : 13}" fill="#fff"/></g>`;
  const put = (d, x, y, z) => { s += `<circle cx="${x + 2}" cy="${y + 4}" r="${z * .46}" fill="#000" opacity=".25"/><svg x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}" overflow="visible">${art(d)}</svg>`; };
  if (handi) put(dishes[0], 200, 200, { 10: 130, 20: 170, 30: 205, 50: 245, 100: 255, 200: 262 }[n]);
  else { const k = dishes.length, z = k < 3 ? 88 : k < 5 ? 74 : 60, q = k < 3 ? 44 : k < 5 ? 48 : 56;
    dishes.forEach((d, i) => { const a = i / k * 6.283 - (k < 3 ? 0 : 1.57); put(d, 200 + Math.cos(a) * q, 200 + Math.sin(a) * q, z); }); }
  return `<svg viewBox="0 0 400 400">${s}</svg>`;
}

function startParty({ $, el, rs, byName, partyOn, whatsapp, veg, add }) {
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* Chillies burst from a button like a cracker */
  function burst(btn) {
    if (calm) return;
    const b = btn.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    for (let i = 0; i < 18; i++) {
      const c = document.createElement("div"); c.className = "chilli"; c.style.left = x - 17 + "px"; c.style.top = y - 8 + "px";
      c.innerHTML = `<svg viewBox="0 0 34 16"><path d="M7 5C15 1 26 5 33 14C22 14 10 14 6 9z" fill="${["#D8261C", "#1E7A3C", "#FF8A00"][i % 3]}"/><path d="M8 7L2 3" stroke="#1E7A3C" stroke-width="3" stroke-linecap="round"/></svg>`;
      document.body.append(c);
      const a = -Math.PI * (i + .5) / 18, d = 110 + Math.random() * 130, dx = Math.cos(a) * d, dy = Math.sin(a) * d * 1.3, r = Math.random() * 720;
      c.animate([{ transform: "scale(.3)" }, { transform: `translate(${dx}px,${dy}px) rotate(${r / 2}deg)`, offset: .45, easing: "ease-in" }, { transform: `translate(${dx * 1.3}px,${dy + 330}px) rotate(${r}deg)`, opacity: 0 }], { duration: 1200, easing: "ease-out" }).onfinish = () => c.remove();
    }
  }

  /* Handi: the lid lifts on the biryani you choose */
  const biryanis = MENU.find(s => s.title === "Biryanis").items;
  function serve(d) {
    const h = $("handi"); h.classList.remove("open"); void h.offsetWidth; h.classList.add("open");
    $("hpot").innerHTML = art(d, true);
    [...$("hpick").children].forEach((b, i) => b.setAttribute("aria-pressed", biryanis[i] === d));
    const a = el("button", "", d.soldOut ? "Sold out" : "Add"); a.type = "button"; a.disabled = d.soldOut;
    a.setAttribute("aria-label", "Add " + d.name);
    a.onclick = () => { add([d.name]); burst(a); };
    $("hsay").replaceChildren(el("span", "", d.name), el("b", "", rs(d.price)), a);
  }
  biryanis.forEach(d => { const b = el("button", "", d.name.replace(/ ?Biryani/, "")); b.type = "button"; b.onclick = () => serve(d); $("hpick").append(b); });
  serve(byName.get("Chicken Dum Biryani"));

  if (partyOn) {
    $("event").hidden = $("party").hidden = false;
    const clock = $("clock"); clock.innerHTML = CLOCK_PLATE;
    const said = el("div", "pickd"); clock.after(said);
    const bowls = CLOCK.map((n, i) => {
      const d = byName.get(n), b = el("button", "bowl"), [x, y] = clockSpot(i);
      b.type = "button"; b.style.left = x + "%"; b.style.top = y + "%"; b.innerHTML = art(d);
      b.setAttribute("aria-label", `${n}, ${rs(d.price)}`);
      b.onclick = () => choose(i); clock.append(b); return b;
    });
    clock.insertAdjacentHTML("beforeend", CLOCK_HANDS);
    function choose(i) {
      const d = byName.get(CLOCK[i]);
      bowls.forEach((b, k) => b.classList.toggle("on", k === i));
      const a = el("button", "", d.soldOut ? "Sold out" : "Add"); a.type = "button"; a.disabled = d.soldOut;
      a.setAttribute("aria-label", "Add " + d.name);
      a.onclick = () => { add([d.name]); burst(a); };
      said.replaceChildren(el("span", "", `${d.name}, ${rs(d.price)}`), a);
    }
    const midnight = Date.parse("2027-01-01T00:00:00+05:30"), DAY = 864e5;
    const turn = (id, deg) => $(id).setAttribute("transform", `rotate(${deg} 200 200)`);
    function tick() {
      const now = Date.now(), s = Math.floor((now + 19800000) % DAY / 1000);
      turn("hH", s / 120 % 360); turn("hM", s / 10 % 360); turn("hS", calm ? 0 : s % 60 * 6);
      const left = midnight - now, p = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
      const m = Math.floor(left / 6e4), d = Math.floor(m / 1440), h = Math.floor(m / 60) % 24;
      const text = left <= 0 ? "Happy New Year 2027!" : `${d ? p(d, "day") + " " : ""}${p(h, "hour")} ${p(m % 60, "minute")} to 2027`;
      if ($("left").textContent !== text) $("left").textContent = text;
    }
    tick(); setInterval(tick, 1000);
    choose(Math.floor((Date.now() + 19800000) % DAY / 36e5) % 12);

    /* Table */
    [2, 4, 8, 10, 20, 30, 50, 100, 200].forEach(n => {
      const l = el("label"), i = el("input"); i.type = "radio"; i.name = "size"; i.value = n; i.checked = n === 4; i.onchange = lay;
      l.append(i, el("span", "", n)); $("sizes").append(l);
    });
    document.querySelectorAll("[name=ptype]").forEach(r => r.onchange = lay);
    function lay() {
      const n = +document.querySelector("[name=size]:checked").value, type = document.querySelector("[name=ptype]:checked").value;
      const p = PARTY.packs.find(p => p.serves === n && p.type === type), dishes = Object.keys(p.items).map(k => byName.get(k));
      $("tableArt").innerHTML = tableSVG(n, dishes, p.handi);
      const ul = el("ul");
      Object.entries(p.items).forEach(([k, q]) => { const li = el("li"); li.innerHTML = art(byName.get(k)); li.append(p.handi ? `${k}, one handi for ${n} people` : `${q} ${k}`); ul.append(li); });
      const box = $("pack"); box.replaceChildren(el("h3", "", p.name), ul);
      const btn = el("button", "big"); btn.type = "button";
      if (p.price) {
        const c = el("div", "cost"); c.append(el("b", "", rs(p.price)));
        if (p.usual > p.price) c.append(el("s", "", rs(p.usual)), el("span", "save", "Save " + rs(p.usual - p.price)));
        box.append(c, el("p", "small", `About ${rs(Math.round(p.price / n))} a person.`));
        btn.textContent = p.soldOut ? "Sold out" : "Add to my order"; btn.disabled = p.soldOut;
        btn.onclick = () => { add([p.name]); burst(btn); };
      } else {
        btn.textContent = "Ask for a price on WhatsApp";
        btn.onclick = () => whatsapp(`${SHOP.demo ? "[Demo] " : ""}Hello ${SHOP.name}, what is the price of a ${type === "v" ? "veg" : "chicken dum"} biryani handi for ${n} people on 31 December?`, "ask");
      }
      if (p.handi) box.append(el("p", "small", PARTY.handiNote));
      box.append(btn);
    }
    lay();
  }

  /* Wok: one starter, one rice or noodles, one biryani or curry with naan */
  const from = (...secs) => MENU.filter(s => secs.includes(s.title)).flatMap(s => s.items).filter(d => !d.soldOut && (!veg() || d.type === "v"));
  const any = a => a[Math.floor(Math.random() * a.length)];
  function toss(move) {
    const got = [any(from("Veg starters", "Non-veg starters", "Tandoori").filter(d => d.price < 400)), any(from("Fried rice", "Noodles")), any(from("Biryanis"))].filter(Boolean);
    const f = $("flying"); f.innerHTML = got.map(art).join("");
    [...f.children].forEach((s, i) => {
      s.style.left = 12 + i * 78 + "px";
      if (move && !calm) s.animate([{ transform: "translateY(60px) scale(.2)", opacity: 0 }, { transform: `translateY(-70px) rotate(${200 + i * 80}deg) scale(1.1)`, opacity: 1, offset: .5 }, { transform: "rotate(360deg)" }], { duration: 850 + i * 130, easing: "cubic-bezier(.3,.7,.4,1)" });
    });
    if (move) { const w = $("wokBtn"); w.classList.remove("go2"); void w.offsetWidth; w.classList.add("go2"); }
    const b = el("button", "big", `Add all three for ${rs(got.reduce((t, d) => t + d.price, 0))}`); b.type = "button";
    b.onclick = () => { add(got.map(d => d.name)); burst(b); };
    $("tossed").replaceChildren(el("p", "", got.map(d => d.name).join(", ")), b);
  }
  $("wokBtn").onclick = () => toss(true);
  toss(false);
}
