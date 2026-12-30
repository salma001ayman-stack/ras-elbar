/* ==========================================================================
   pattern.js — ITI's tile pattern, moving the way it does in the 2027 screen video:
   on plain white, single tiles light up in scattered places, in full colour, with
   white left between them, then go. Never a sweep in one direction.
     opening()  the first seconds of the intro, around the logos, two sizes
     corners()  a loose cluster in each top corner of the intro, blinking now and then
     band()     a strip of tiles at the end of a screen
     sides()    the empty space beside the page on a wide screen
     burst()    a few small tiles leap out of something just found
   ========================================================================== */
const C = ["r", "g", "y", "d"], R = Math.random;
const leaf = (cls, x, y, w, c, k, css = "") => `<i class="tl ${cls} tl-${c} tl-k${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;${css}"></i>`;
const s2 = (n) => `${n.toFixed(2)}s`;
const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const layer = (cls, html) => { const d = document.createElement("div"); d.className = `pat ${cls}`; d.setAttribute("aria-hidden", "true"); d.innerHTML = html; return d; };

// free cells of a grid, filled at random: some doubles first, then singles; a colour never touches itself
function scatter(cols, rows, share, doubles) {
  const used = new Map(), out = [], near = (x, y, z) => { const n = new Set(); for (let i = -1; i <= z; i++) for (let j = -1; j <= z; j++) n.add(used.get(`${x + i},${y + j}`)); return n; };
  const put = (x, y, z) => {
    for (let i = 0; i < z; i++) for (let j = 0; j < z; j++) if (used.has(`${x + i},${y + j}`)) return false;
    const n = near(x, y, z), c = mix([...C]).find((k) => !n.has(k));
    if (!c) return false;
    for (let i = 0; i < z; i++) for (let j = 0; j < z; j++) used.set(`${x + i},${y + j}`, c);
    out.push({ x, y, z, c, k: z === 1 && R() < 0.18 ? 2 : R() < 0.5 ? 1 : 0 });
    return true;
  };
  for (let t = 0, n = 0; n < doubles && t < 60; t++) if (put(Math.floor(R() * (cols - 1)), Math.floor(R() * (rows - 1)), 2)) n++;
  const want = cols * rows * share;
  for (const i of mix(Array.from({ length: cols * rows }, (_, k) => k))) { if (used.size >= want) break; put(i % cols, Math.floor(i / cols), 1); }
  return out;
}

export function opening(box, wait, logos) {
  const W = innerWidth, H = innerHeight, u = Math.max(54, Math.min(120, Math.min(W, H) / 7)), cols = Math.ceil(W / u), rows = Math.ceil(H / u), dx = (W - cols * u) / 2;
  // the logos come first, alone (wait); then the tiles, and none comes near them
  const b = logos.getBoundingClientRect(), clear = (t) => { const x = dx + t.x * u, y = t.y * u, z = t.z * u; return x + z < b.left - 14 || x > b.right + 14 || y + z < b.top - 14 || y > b.bottom + 14; };
  const T = mix(scatter(cols, rows, 0.62, Math.round((cols * rows) / 12)).filter(clear));
  box.append(layer("pat--open", T.map((t, i) => leaf("once", dx + t.x * u + 3, t.y * u + 3, t.z * u - 6, t.c, t.k, `--in:${s2(wait + (i / T.length) * 1.2)};--out:${s2(wait + 2.1 + R() * 0.6)}`)).join("")));
}

const SHAPE = [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [0, 2]]; // a corner cluster, loose at its edge
export function corners(box, wait, logos) {
  const b = logos.getBoundingClientRect(), hits = (x, y, w) => y + w > b.top - 8 && x + w > b.left - 8 && x < b.right + 8;
  const u = Math.max(40, Math.min(90, Math.min(innerWidth, innerHeight) / 8.5)), order = mix(Array.from({ length: 12 }, (_, i) => i));
  const col = [["r", "g", "y", "g", "d", "y"], ["d", "y", "g", "g", "r", "y"]], k = [[1, 0, 2, 0, 1, 1], [1, 0, 1, 2, 1, 1]];
  box.append(layer("pat--corner", [0, 1].map((s) => SHAPE.map(([x, y], i) => hits(s ? innerWidth - (x + 1) * u : x * u, y * u, u) ? "" : leaf("stay", s ? innerWidth - (x + 1) * u + 2 : x * u + 2, y * u + 2, u - 4, col[s][i], k[s][i], `--in:${s2(wait + order[s * 6 + i] * 0.09)};--dip:${s2(wait + 2 + order[s * 6 + i] * 0.33)}`)).join("")).join("")));
}

// tiles that light and go for as long as the screen is open; each keeps its own time
const blink = (x, y, w, t) => { const T = 5 + R() * 4; return leaf("blink", x, y, w, t.c, t.k, `--t:${s2(T)};--w:${s2(-R() * T)}`); };
export function band(box, rows = 2) {
  const w = box.clientWidth, cols = Math.max(7, Math.round(w / 52)), u = w / cols;
  box.dataset.w = w; box.style.height = `${rows * u}px`;
  box.append(layer("pat--band", scatter(cols, rows, 0.85, 0).map((t) => blink(t.x * u + 2, t.y * u + 2, u - 4, t)).join("")));
}
let side = null;
export function sides(on) {
  side?.remove(); side = null;
  const free = (innerWidth - 700) / 2;
  if (!on || free < 90) return;
  const u = Math.min(84, free / Math.max(1, Math.floor(free / 72))), cols = Math.floor(free / u), rows = Math.ceil(innerHeight / u);
  side = layer("pat--side", [0, 1].map((s) => scatter(cols, rows, 0.55, cols > 2 ? 2 : 0).map((t) => blink((s ? innerWidth - (t.x + t.z) * u : t.x * u) + 3, t.y * u + 3, t.z * u - 6, t)).join("")).join(""));
  document.body.prepend(side);
}

export function burst(from) {
  const b = from.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, n = 14, r0 = Math.max(b.width, b.height) * 0.55;
  const el = layer("pat--burst", Array.from({ length: n }, (_, i) => {
    const a = ((i + 0.5) / n) * 2 * Math.PI, r = r0 + [46, 14, 74, 30][i % 4], w = [26, 17, 21][i % 3];
    return leaf("fly", x - w / 2, y - w / 2, w, ["r", "y", "d", "g"][i % 4], [1, 2, 0][i % 3], `--x:${(r * Math.cos(a)).toFixed(0)}px;--y:${(r * Math.sin(a)).toFixed(0)}px;--r:${i % 2 ? 160 : -160}deg;--in:${s2((i % 3) * 0.03)}`);
  }).join(""));
  document.body.append(el); setTimeout(() => el.remove(), 1100);
}
