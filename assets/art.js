/* Draws every dish from above. art(dish) returns SVG text on a 100 x 100 grid. */
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#B9C1C6"/><stop offset=".6" stop-color="#EEF2F4"/><stop offset="1" stop-color="#8A949B"/></linearGradient>
<linearGradient id="copper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC79B"/><stop offset=".35" stop-color="#C5642B"/><stop offset=".6" stop-color="#F2A067"/><stop offset="1" stop-color="#83370F"/></linearGradient>
<linearGradient id="iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#77706C"/><stop offset=".4" stop-color="#2B2523"/><stop offset="1" stop-color="#110D0C"/></linearGradient>
<linearGradient id="china" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#D8DEE6"/></linearGradient>
<radialGradient id="shade" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
</defs></svg>`;

/* art(dish, true) draws a biryani with far more detail, for big sizes */
function art(d, big) {
  let seed = 7; for (const c of d.name) seed = (seed * 31 + c.charCodeAt(0)) % 233280;
  const R = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const pick = a => a[Math.floor(R() * a.length)];
  const f = x => x.toFixed(1);
  const spot = r => { const a = R() * 6.283, q = Math.sqrt(R()) * r; return [50 + Math.cos(a) * q, 50 + Math.sin(a) * q]; };
  /* n places spread round a ring, one in the middle when there are many */
  const ring = (n, r) => Array.from({ length: n }, (_, i) => {
    if (n > 4 && i === 0) return [50, 50];
    const k = n > 4 ? n - 1 : n, a = (i / k) * 6.283 + 0.5;
    return [50 + Math.cos(a) * r, 50 + Math.sin(a) * r];
  });
  const at = (x, y, rot, s, body) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${s})">${body}</g>`;
  const has = (...w) => w.some(x => d.name.includes(x));
  const sec = d.section;

  const leaf = (x, y, s = 1) => at(x, y, R() * 360, s, `<path d="M-7 0Q0-6 7 0Q0 6-7 0z" fill="#3E9B3B"/><path d="M-6 0H6" stroke="#1F6B2A" stroke-width=".8"/>`);
  const bits = (n, cols, r = 33) => Array.from({ length: n }, () => { const [x, y] = spot(r); return `<rect x="${f(x)}" y="${f(y)}" width="4" height="2" rx=".8" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})" fill="${pick(cols)}"/>`; }).join("");

  const red = ["#B3261A", "#C93A1E", "#9E1D14"], brown = ["#8A3C17", "#A34B1D", "#743011"], gold = ["#D98A22", "#E39B33", "#C47517"];
  let glaze = has("65", "555", "Schezwan", "Dragon", "Lollipop") ? red : has("Manchurian", "Pepper", "Roast", "Ginger") ? brown : has("Lemon", "Garlic", "Salt", "Malai", "Afghani", "Majestic") ? gold : red;
  const wet = has("Wet");

  const chicken = (x, y, s = 1) => at(x, y, R() * 360, s, `<path d="M-10-3Q-8-10 1-9Q11-8 10 1Q8 9-2 8Q-12 7-10-3z" fill="${pick(glaze)}"/><path d="M-6-4Q-2-8 4-5" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-4 4L3 3" stroke="#3B0F08" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round"/>`);
  const leg = (x, y, rot, s = 1) => at(x, y, rot, s, `<path d="M8 0H25" stroke="#F6E7CC" stroke-width="5" stroke-linecap="round"/><circle cx="26" cy="-2.5" r="3" fill="#F6E7CC"/><circle cx="26" cy="2.5" r="3" fill="#F6E7CC"/><path d="M-17-3Q-15-13-3-12Q9-10 14 0Q8 10-4 11Q-17 11-17-3z" fill="${pick(red)}"/><path d="M-10-5L-4 6M-3-8L3 6M5-6L8 3" stroke="#3B0F08" stroke-width="2" stroke-opacity=".6" stroke-linecap="round"/><path d="M-12-5Q-8-10-1-9" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  const paneer = (x, y, s = 1) => at(x, y, R() * 90, s, `<rect x="-7.500" y="-7" width="15" height="14" rx="2.500" fill="${sec.includes("starter") || has("Tikka") ? "#E9A34B" : "#FBEFD5"}"/><path d="M-4-7V7M3-7V7" stroke="${sec.includes("starter") || has("Tikka") ? "#8A3C17" : "#E2C48E"}" stroke-width="1.600"/><path d="M-6-5H5" stroke="#fff" stroke-opacity=".7" stroke-width="1.500"/>`);
  const mushroom = (x, y, s = 1) => at(x, y, R() * 360, s, `<path d="M-3 0V9H3V0z" fill="#EAD7BA"/><path d="M-10 2Q-10-9 0-9Q10-9 10 2Q0 5-10 2z" fill="#B98A5B"/><path d="M-6-3Q-3-7 2-7" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  const gobi = (x, y, s = 1) => at(x, y, R() * 360, s, `<path d="M-2 0L-4 9H4L2 0z" fill="#F0DDA9"/><circle cx="-5" cy="-1" r="6" fill="${pick(glaze)}"/><circle cx="5" cy="-1" r="6" fill="${pick(glaze)}"/><circle cy="-5" r="6.500" fill="${pick(glaze)}"/><circle cx="-2" cy="-7" r="1.800" fill="#fff" fill-opacity=".5"/>`);
  const ball = (x, y, s = 1) => at(x, y, 0, s, `<circle r="8.500" fill="${pick(has("Kofta") ? gold : brown)}"/><circle cx="-3" cy="-3" r="2.200" fill="#fff" fill-opacity=".5"/><circle cx="3" cy="2" r="1" fill="#3E9B3B"/>`);
  const egg = (x, y, s = 1) => at(x, y, R() * 360, s, `<ellipse rx="10" ry="8" fill="#fff"/><circle cx="1" r="4.600" fill="#F9A90B"/><circle cx="-1" cy="-1.500" r="1.300" fill="#fff" fill-opacity=".8"/>`);
  const kaju = (x, y, s = 1) => at(x, y, R() * 360, s, `<path d="M-8-2Q-6 8 3 6Q10 4 8-4Q6-6 4-2Q1 2-3-3Q-6-6-8-2z" fill="#F3D9A0" stroke="#D1A85C" stroke-width="1"/>`);
  const tomato = (x, y, s = 1) => at(x, y, R() * 360, s, `<circle r="7.500" fill="#E0402A"/><circle r="5" fill="#F47A5C"/><path d="M0-5V5M-5 0H5" stroke="#E0402A" stroke-width="2"/>`);
  const capsi = (x, y, s = 1) => at(x, y, R() * 360, s, `<path d="M-7-4Q0-9 7-4Q3 0 7 5Q0 8-7 4Q-3 0-7-4z" fill="#4C9A2A"/>`);

  let piece = has("Paneer", "Methi Chaman") ? paneer : has("Mushroom") ? mushroom : has("Gobi") ? gobi : has("Kaju") ? kaju
    : d.type === "e" || has("Egg ") && !has("Chicken") ? egg : has("Chicken") ? chicken : has("Kofta", "Veg Manchurian") ? ball : has("Tomato") ? tomato : has("Capsicum", "Kadai Veg") ? capsi : null;
  const pieces = (n, r, s) => piece ? ring(n, r).map(([x, y]) => piece(x, y, s)).join("") : "";
  const grains = (n, cols, r) => Array.from({ length: n }, () => { const [x, y] = spot(r), a = R() * 3.14; return `<path d="M${f(x - Math.cos(a) * 2.6)} ${f(y - Math.sin(a) * 2.6)}L${f(x + Math.cos(a) * 2.6)} ${f(y + Math.sin(a) * 2.6)}" stroke="${pick(cols)}"/>`; }).join("");
  const pot = (metal, inner) => `<circle cx="50" cy="50" r="46" fill="url(#${metal})"/><circle cx="50" cy="50" r="39.500" fill="${inner}"/>`;
  const rim = `<circle cx="50" cy="50" r="39.500" fill="url(#shade)"/><path d="M20 34A34 34 0 0 1 40 18" stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  let g;

  if (sec === "Biryanis" && big) {
    const rice = ["#FFF8E3", "#FFE9AE", "#FBC64A", "#FFF8E3", "#F08E1C", "#FFF1C9"];
    const grain = n => Array.from({ length: n }, () => { const [x, y] = spot(37.5), a = R() * 3.14, l = 1.1 + R() * .7; return `<path d="M${f(x - Math.cos(a) * l)} ${f(y - Math.sin(a) * l)}Q${f(x + .4)} ${f(y - .5)} ${f(x + Math.cos(a) * l)} ${f(y + Math.sin(a) * l)}" stroke="${pick(rice)}"/>`; }).join("");
    const curl = n => Array.from({ length: n }, () => { const [x, y] = spot(33); return at(x, y, R() * 360, .5, `<path d="M-6 0Q-3-6 1-1T7-2" stroke="#7A3510" stroke-width="2" fill="none" stroke-linecap="round"/>`); }).join("");
    const dents = Array.from({ length: 44 }, (_, i) => { const t = i / 44 * 6.283; return `<circle cx="${f(50 + Math.cos(t) * 43)}" cy="${f(50 + Math.sin(t) * 43)}" r="1.300" fill="#83370F" fill-opacity=".45"/>`; }).join("");
    const main = has("Lollipop", "Dum", "Fry Piece") ? [[36, 38, 200], [64, 36, -30], [68, 62, 40], [40, 66, 150]].map(([x, y, r]) => leg(x, y, r, .62)).join("") + chicken(52, 50, .8)
      : piece ? [...ring(7, 23), [50, 50]].slice(1).map(([x, y]) => piece(x, y, .72)).join("") : ring(6, 21).map(([x, y], i) => (i % 2 ? capsi : tomato)(x, y, .6)).join("");
    g = `<rect x="-3" y="41" width="12" height="18" rx="5" fill="url(#copper)"/><rect x="91" y="41" width="12" height="18" rx="5" fill="url(#copper)"/>` + pot("copper", "#D98A1E") + dents
      + `<g stroke-width="1.050" stroke-linecap="round" fill="none">${grain(big === true ? 430 : big)}</g>` + main
      + `<g stroke-width="1.050" stroke-linecap="round" fill="none">${grain(60)}</g>` + curl(14) + (piece || has("Dum") ? "" : bits(8, ["#3E9B3B", "#FF8A00"], 30))
      + leaf(47, 27, .75) + leaf(27, 53, .7) + leaf(56, 72, .75) + leaf(75, 49, .65) + leaf(53, 43, .7) + rim;
  } else if (sec === "Biryanis") {
    g = `<rect x="-1" y="42" width="10" height="16" rx="4" fill="url(#copper)"/><rect x="91" y="42" width="10" height="16" rx="4" fill="url(#copper)"/>` + pot("copper", "#E9A62B")
      + `<g stroke-width="2" stroke-linecap="round">${grains(95, ["#FFF6DC", "#FFE08A", "#F7B733", "#FFF6DC", "#EE8A1D"], 37)}</g>`
      + (piece ? pieces(5, 21, 1.05) : bits(12, ["#E0402A", "#3E9B3B", "#FF8A00"], 30)) + leaf(40, 32) + leaf(64, 66) + leaf(66, 36, .8) + rim;
  } else if (sec === "Fried rice") {
    const warm = has("Schezwan", "Tomato") ? ["#F2A071", "#E9764A", "#FFD9B0"] : has("Jeera") ? ["#FFFDF2", "#F4E8C8", "#8A5A2B"] : ["#FFF3D0", "#F6DDA0", "#EBC777"];
    g = pot("china", warm[1]) + `<circle cx="50" cy="50" r="43" fill="none" stroke="#C4261D" stroke-width="1.500"/><g stroke-width="2.200" stroke-linecap="round">${grains(95, warm, 36)}</g>`
      + (has("Jeera") ? "" : bits(18, ["#3E9B3B", "#FF8A00", "#E0402A"], 32)) + pieces(5, 20, .9) + (has("Double Egg") ? egg(33, 63, .9) : "") + leaf(62, 34, .8);
  } else if (sec === "Noodles") {
    const c = has("Schezwan") ? ["#E8703A", "#F09457"] : ["#F3C65B", "#FADB8B", "#E3AC3A"];
    let s = "";
    for (let i = 0; i < 17; i++) { const [x, y] = spot(17), r = 9 + R() * 13; s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r * .7)}" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})" stroke="${c[i % c.length]}"/>`; }
    g = pot("iron", "#8A4A16") + `<circle cx="50" cy="50" r="34" fill="#D99A34"/><g fill="none" stroke-width="3.200">${s}</g>` + bits(16, ["#3E9B3B", "#FF8A00", "#E0402A"], 30) + pieces(3, 18, .85) + (has("Double Egg Chicken") ? egg(62, 62, .9) : "")
      + `<path d="M97 5L56 45M101 13L61 50" stroke="#C4261D" stroke-width="3" stroke-linecap="round"/>`;
  } else if (sec.includes("starters")) {
    g = `<circle cx="50" cy="50" r="46" fill="url(#china)"/><circle cx="50" cy="50" r="35" fill="#fff"/><circle cx="50" cy="50" r="41" fill="none" stroke="#FFC914" stroke-width="2.500"/>`
      + (wet ? `<path d="M20 48Q24 22 50 24Q80 24 79 52Q76 78 50 77Q20 74 20 48z" fill="${glaze[2]}"/>` : `<path d="M22 58Q30 46 50 50Q74 44 78 58Q72 76 50 76Q28 76 22 58z" fill="#8CC152"/>`)
      + (has("Lollipop") ? [200, 260, 320, 20].map(a => leg(50 + Math.cos(a / 57.3) * 11, 52 + Math.sin(a / 57.3) * 11, a, .82)).join("") : pieces(7, 20, 1.08))
      + bits(10, ["#3E9B3B", "#7CC043", "#C4261D"], 26) + (has("Lemon", "65") ? at(72, 72, 20, 1, `<circle r="8" fill="#F7D21E"/><circle r="5.800" fill="#FFF3A0"/><path d="M0-5.800V5.800M-5 -3L5 3M5-3L-5 3" stroke="#F7D21E"/>`) : leaf(70, 70));
  } else if (sec === "Tandoori") {
    g = `<ellipse cx="50" cy="50" rx="48" ry="38" fill="#8A5A2B"/><ellipse cx="50" cy="50" rx="42" ry="32" fill="url(#iron)"/><ellipse cx="50" cy="50" rx="37" ry="27" fill="#221B19"/>`
      + (has("Tandoori", "Tangdi") ? (has("Full") ? [[36, 40, 160], [63, 38, 20], [36, 62, 200], [63, 62, -20]] : [[42, 42, 170], [58, 60, 10]]).map(([x, y, a]) => leg(x, y, a, has("Full") ? .82 : 1.05)).join("")
        : [38, 61].map(y => `<path d="M13 ${y}H87" stroke="#D5DBDF" stroke-width="2"/>` + [27, 42, 57, 72].map(x => (piece || (has("Malai") ? chicken : ball))(x, y, .85)).join("")).join(""))
      + at(50, 75, 0, .8, `<circle r="7" fill="#F7D21E"/><circle r="5" fill="#FFF3A0"/>`) + leaf(24, 52, .8) + leaf(78, 51, .8);
  } else if (sec === "Rotis") {
    const naan = has("Naan", "Kulcha"), thin = has("Phulka", "Butter Roti", "Tandoori Roti");
    const shape = naan ? "M50 15Q74 24 80 50Q82 80 52 83Q20 82 20 54Q24 24 50 15z" : "M50 17Q84 18 83 50Q82 84 50 83Q17 82 17 50Q18 17 50 17z";
    let ch = ""; for (let i = 0; i < 12; i++) { const [x, y] = spot(25); ch += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(2 + R() * 4)}" ry="${f(1.5 + R() * 2.5)}" transform="rotate(${f(R() * 180)} ${f(x)} ${f(y)})" fill="#8A4A1C" fill-opacity="${f(.4 + R() * .4)}"/>`; }
    g = `<circle cx="50" cy="50" r="46" fill="url(#steel)"/><circle cx="50" cy="50" r="40" fill="#D5DBDF"/><path d="${shape}" transform="translate(3 4)" fill="#000" fill-opacity=".2"/><path d="${shape}" fill="${thin ? "#E8C48A" : "#F2D29A"}" stroke="#C99653" stroke-width="1.500"/>` + ch
      + (has("Butter") ? `<rect x="43" y="42" width="15" height="12" rx="2.500" transform="rotate(14 50 48)" fill="#FFE45C"/><path d="M45 45l9 2" stroke="#fff" stroke-width="2"/>` : "") + (has("Garlic", "Methi", "Masala", "Aloo", "Paneer") ? bits(16, ["#3E9B3B", "#2C7A2E", has("Garlic") ? "#fff" : "#C4261D"], 25) : "");
  } else {
    const c = has("Dal") ? "#E5A41F" : has("Methi", "Hyderabadi") ? "#6E7A22" : has("Malai", "Shahi", "Mughlai", "Afghani", "Kaju Curry") ? "#E8B56A" : has("Butter", "Tikka") ? "#E0662A" : has("Andhra", "Kolhapuri", "Punjabi") ? "#A3200F" : "#C2501B";
    glaze = brown;
    let dots = ""; for (let i = 0; i < 9; i++) { const [x, y] = spot(33); dots += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.5 + R() * 2.5)}" fill="#fff" fill-opacity=".18"/>`; }
    g = pot("steel", c) + dots + (piece ? pieces(5, 19, 1) : has("Dal") ? `<path d="M34 58Q44 40 62 44" stroke="#A3200F" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="60" cy="62" r="2" fill="#3B1A08"/><circle cx="42" cy="38" r="2" fill="#3B1A08"/><circle cx="50" cy="66" r="2" fill="#3B1A08"/>` : bits(20, ["#3E9B3B", "#FF8A00", "#F6E7CC"], 28))
      + (has("Butter", "Malai", "Shahi", "Dal Tadka") ? `<path d="M30 62Q40 74 52 68T72 58" stroke="#FFF6DC" stroke-width="3" fill="none" stroke-linecap="round"/>` : "") + leaf(60, 32) + leaf(36, 40, .8) + rim;
  }
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${g}</svg>`;
}
