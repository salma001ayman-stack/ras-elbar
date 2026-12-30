/* ==========================================================================
   journey.js — the visitor's journey (index.html).
     #            two doors          #chairs     the wall of drawings
     #8           a chair: its question, the reveal, then turn it in 3D
     #damietta    the hunt           #search     find the next story
     #lighthouse  one story          #end  #card the finish, the postcard
   Discoveries stay on the phone (localStorage "iti.journey"); nothing is sent.
   ========================================================================== */
import { SEATS, W } from "./journey-data.js";
import { chairIn } from "./links.js";
import { STORIES, SHUFFLED, TALKING } from "./damietta-data.js";
import { WALL } from "./tour-data.js";
import { aim, halt, sharp, still } from "./views.js";
import { scene, live } from "./yard.js";
import { camera, floor, show } from "./reveal.js";
import { openRoom } from "./room.js";
import { isOn, sound, toggle } from "./sound.js";
import { band, burst, corners, opening, sides } from "./pattern.js";

const $ = (id) => document.getElementById(id), app = $("app"), intro = $("intro"), root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
let ar = root.lang !== "en";
const T = (p) => p[ar ? 1 : 0];
const w = (k, v = {}) => T(W[k]).replace(/\{(\w)\}/g, (_, x) => v[x]);

/* ---------- one design: paper (the "ITI UI" look was removed, Dec 30 2026) ---------- */
const kit = () => false;
const ICON = { // [paper, kit: Phosphor, as the kit uses]
  pin: ['<path d="M12 21s-6.500-6-6.500-11.500a6.500 6.500 0 0 1 13 0C18.500 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.200"/>', '<path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z"/>'],
  play: ['<circle cx="12" cy="12" r="9"/><path d="M10 8.500l6 3.500-6 3.500z"/>', '<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm36.44,110.66-48,32A8.05,8.05,0,0,1,112,168a8,8,0,0,1-8-8V96a8,8,0,0,1,12.44-6.66l48,32a8,8,0,0,1,0,13.32Z"/>'],
  arrow: ['<path d="M4 12h15M13 6l6 6-6 6"/>', '<path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"/>'],
  lens: ['<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21M10.500 8v5M8 10.500h5"/>', '<path opacity=".2" d="M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z"/><path d="M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Z"/>'],
  room: ['<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>', '<path opacity=".2" d="M240,128a32,32,0,0,1-32,32v40a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V160a32,32,0,0,1,0-64V72A32,32,0,0,1,80,40h96a32,32,0,0,1,32,32V96A32,32,0,0,1,240,128Z"/><path d="M216,88.8V72a40,40,0,0,0-40-40H80A40,40,0,0,0,40,72V88.8a40,40,0,0,0,0,78.4V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V167.2a40,40,0,0,0,0-78.4ZM80,48h96a24,24,0,0,1,24,24V88.8A40.07,40.07,0,0,0,168,128H88A40.07,40.07,0,0,0,56,88.8V72A24,24,0,0,1,80,48ZM208.39,152H208a8,8,0,0,0-8,8v40H56V160a8,8,0,0,0-8-8h-.39A24,24,0,1,1,72,128v40a8,8,0,0,0,16,0V144h80v24a8,8,0,0,0,16,0V128a24,24,0,1,1,24.39,24Z"/>'],
  spark: ['<path d="M11 4l1.900 5.100L18 11l-5.100 1.900L11 18l-1.900-5.100L4 11l5.100-1.900z"/><path d="M18.500 15.500v5M16 18h5"/>', '<path opacity=".2" d="M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z"/><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>'],
};
const icon = (k) => { const f = k === "arrow" ? "flip" : ""; return kit() ? `<svg class="${f}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${ICON[k][1]}</svg>` : `<svg class="${f}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k][0]}</svg>`; };
const tone = (c) => ` data-tone="${"ybgp"[(c.n - 1) % 4]}"`;

/* ---------- what has been discovered ---------- */
let me = { c: [], s: [] };
try { me = { ...me, ...JSON.parse(store("iti.journey")) }; } catch { /* first visit */ }
me.c = me.c.filter((n) => SEATS[n - 1]); me.s = me.s.filter((id) => STORIES.some((x) => x.id === id));
// every scan may open a new tab: what another tab found is added, never overwritten
const saved = () => { try { return { c: [], s: [], ...JSON.parse(store("iti.journey")) }; } catch { return { c: [], s: [] }; } };
const both = (a, b) => [...new Set([...a, ...b])];
const keep = () => { const o = saved(); me = { c: both(o.c.filter((n) => SEATS[n - 1]), me.c), s: both(o.s.filter((id) => STORIES.some((x) => x.id === id)), me.s) }; store("iti.journey", JSON.stringify(me)); };
const got = (n) => me.c.includes(n), has = (id) => me.s.includes(id);
const nextC = (after = 0) => SEATS.find((c) => c.n > after && !got(c.n)) || SEATS.find((c) => !got(c.n));
const nextS = () => STORIES.find((s) => !has(s.id));

/* ---------- pictures ---------- */
const ink = (c, small) => `assets/chairs/sketch/${small ? "s/" : ""}${c.slug}.webp?v=5`;
const colour = (c, small) => (small ? `assets/chairs/stage/s/${c.slug}.webp?v=5` : c.flat || still(c.slug));
const draw = (s) => s.art || `assets/damietta/${s.id}.webp`;

/* ---------- where it hangs on the real wall ---------- */
const ROW = [["Top row", "الصف اللي فوق"], ["Middle row", "الصف اللي في النص"], ["Bottom row", "الصف اللي تحت"]];
const NTH = [["first", "الأول"], ["second", "التاني"], ["third", "التالت"]];
function place(n) {
  const k = (n - 1) % WALL.cols, row = T(ROW[Math.floor((n - 1) / WALL.cols)]), last = WALL.cols - 1;
  if (k * 2 === last) return ar ? `${row}، في النص بالظبط` : `${row}, right in the middle`;
  const near = k * 2 < last, right = (WALL.from === "right") === near, nth = T(NTH[near ? k : last - k]);
  return ar ? `${row}، ${nth} من ${right ? "اليمين" : "الشمال"}` : `${row}, ${nth} from the ${right ? "right" : "left"}`;
}

/* ---------- pieces ---------- */
const go = (href, small, big, pic) => `<div class="bar"><a class="go" href="${href}">${pic ? `<i class="th"><img src="${pic}" alt="" data-fly></i>` : ""}<span>${small ? `<small>${esc(small)}</small>` : ""}<b>${esc(big)}</b></span>${icon("arrow")}</a></div>`;
const invite = (href, big, small) => `<a class="invite" href="${href}"><span>${esc(big)}<small>${esc(small)}</small></span>${icon("arrow")}</a>`;

const meter = (a, b) => `<i class="meter" aria-hidden="true"><i style="width:${(100 * a) / b}%"></i></i>`;
const strip = calm ? "" : `<div class="strip" aria-hidden="true"></div>`; // ITI's tiles, see pattern.js

/* ---------- screens ---------- */
let doorAt = 0;
const DOOR = [1, 14, 3, 13, 8, 16, 20];
function home(lost) {
  const line = (n, N) => (!n ? w("start") : n < N ? w("on", { a: n, b: N }) : w("again")), c = SEATS[DOOR[doorAt] - 1];
  return `<div class="home">${lost ? `<p class="lost" role="status">${w("lost")} <a href="#chairs">${w("back")}</a></p>` : ""}<h1 tabindex="-1">${T(W.h).map((x) => `<span>${x}</span>`).join("")}</h1><h2>${w("pick")}</h2>
    <div class="doors">
      <a class="door" href="#damietta"><span class="door__pic"><i class="beam"></i><img class="sea" src="assets/damietta/lighthouse.webp" alt=""></span><span><b>${w("d")}</b><p>${w("dp")}</p>${meter(me.s.length, STORIES.length)}<em>${line(me.s.length, STORIES.length)}${icon("arrow")}</em></span></a>
      <a class="door" href="#chairs"><span class="door__pic" id="door"><img src="${ink(c)}" alt=""><img class="col" src="${colour(c)}" alt=""></span><span><b>${w("c")}</b><p>${w("cp")}</p>${meter(me.c.length, SEATS.length)}<em>${line(me.c.length, SEATS.length)}${icon("arrow")}</em></span></a>
    </div>
    ${me.c.length + me.s.length ? `<p class="mid"><button class="quiet" type="button" data-do="reset">${w("reset")}</button></p>` : ""}
    ${strip}</div>`;
}

const tile = (c, now) => `<li><a class="tile${got(c.n) ? " got" : ""}${now ? " now" : ""}"${tone(c)} href="#${c.n}" aria-label="${esc(`${w("chair", { n: c.n })}${got(c.n) ? `, ${T(c.name)}, ${w("found")}` : ""}`)}"><span class="pic"><img src="${got(c.n) ? colour(c, 1) : ink(c, 1)}" alt="" data-fly loading="lazy"><span class="num">${c.n}</span></span><span class="cap">${got(c.n) ? esc(T(c.name)) : w("chair", { n: c.n })}</span></a></li>`;
function wall() {
  const nx = nextC(me.c.at(-1));
  return `<div class="page"><h1 tabindex="-1">${w("c")}</h1><p class="lead">${w("ci")}</p>
    <ul class="grid">${SEATS.map((c) => tile(c, c === nx)).join("")}</ul>
    ${me.c.length ? invite("#card", w("card"), w("cardP")) : ""}${strip}</div>
    ${nx ? go(`#${nx.n}`, "", me.c.length ? w("cont", { n: nx.n }) : w("first"), ink(nx, 1)) : go("#end", "", w("fin"))}`;
}

const thread = (n) => `<div class="thread" role="img" aria-label="${w("chair", { n })}, ${w("on", { a: me.c.length, b: SEATS.length })}">${SEATS.map((c) => `<i class="${c.n === n ? "on" : got(c.n) ? "been" : ""}"></i>`).join("")}</div>`;
function answer(c) {
  const row = (k, v) => (v ? `<div><dt>${w(k)}</dt><dd>${v}</dd></div>` : "");
  return `<p class="q">${esc(T(c.q))}</p><h1 tabindex="-1">${esc(T(c.name))}</h1><p class="sub">${esc(T(c.by))} · <bdi>${esc(T(c.when))}</bdi></p><p class="a">${esc(T(c.a))}</p>
    <div class="txt"><p>${esc(T(c.text))}</p></div>
    <dl>${row("by", c.maker && esc(T(c.by)))}${row("era", c.era && esc(T(c.era)))}${row("date", `<bdi>${esc(T(c.when))}</bdi>`)}${row("made", c.made && esc(T(c.made)))}${row("src", c.src && `<a href="${c.src[1]}" target="_blank" rel="noopener"><bdi>${esc(c.src[0])}</bdi></a>`)}</dl>
    ${c.note ? `<p class="note">${esc(T(c.note))}</p>` : ""}
    <p class="mid" style="margin-top:14px"><a class="quiet" href="#chairs">${w("back")}</a></p>`;
}
const onward = (c) => { const x = nextC(c.n); return x ? go(`#${x.n}`, w("next"), T(x.q), ink(x, 1)) : go("#end", w("fin"), w("finP")); };
function chair(c) {
  const told = got(c.n);
  return `<article class="chair${told ? " told" : ""}" id="chair">${thread(c.n)}
    <div class="stage${c.model ? "" : " plain"}" id="stage"${tone(c)}${told ? "" : ' data-do="tell"'}><i class="sun"></i><div class="fig" id="fig"><img class="col" src="${colour(c)}" alt="${told ? esc(T(c.name)) : ""}">${told ? "" : `<img class="sketch" src="${ink(c)}" alt="">`}</div><span class="num" aria-hidden="true">${c.n}</span></div>
    <div class="${told ? "ans" : "ask"}" id="words">${told ? answer(c) : `<p class="where">${w("chair", { n: c.n })} · ${place(c.n)}</p><h1 tabindex="-1">${esc(T(c.q))}</h1>`}</div></article>
    <div id="foot">${told ? onward(c) : `<div class="bar"><button class="go go--show" type="button" data-do="tell"><span><b>${w("show")}</b></span>${icon("spark")}</button></div>`}</div>`;
}

// small ITI tiles are part of every drawing: painted into the place pictures (id-t.webp), and against the edge of each person's circle
const face = (s) => (s.person ? ` face it it-${s.id}` : " it");
const tiled = (s) => (s.person ? draw(s) : `assets/damietta/${s.id}-t.webp`);
function hunt() {
  const n = nextS(), open = me.s.length;
  return `<div class="page"><h1 tabindex="-1">${n ? w("d") : w("dend")}</h1><p class="lead">${n ? w("di") : w("dendP")}</p><div class="scene scene--yard">${scene()}</div>
    ${open ? `<h2>${w("mine")}</h2><ul class="grid hunt">${STORIES.filter((s) => has(s.id)).map((s) => `<li><a class="tile got${face(s)}" href="#${s.id}"><span class="pic"><img src="${tiled(s)}" alt="" data-fly loading="lazy"><span class="num">${STORIES.indexOf(s) + 1}</span></span><span class="cap">${esc(T(s.name))}</span></a></li>`).join("")}</ul>` : ""}${strip}</div>
    ${n ? go(open ? "#search" : `#${n.id}`, "", w(open ? "don" : "dgo")) : go("#chairs", "", w("c"), ink(SEATS[0], 1))}`;
}
function search() {
  const n = nextS(), i = STORIES.indexOf(n), left = SHUFFLED.filter((id) => !has(id));
  // near the end a few found ones stay, so the last hint is still a question
  const spare = SHUFFLED.filter((id) => has(id) && id !== STORIES[i - 1].id).slice(0, Math.max(0, 4 - left.length)), show = [...left, ...spare];
  return `<section class="hint"><h1 tabindex="-1">${w("hint")}</h1><p>${esc(T(STORIES[i - 1].clue))}</p><div><output id="told" aria-live="polite"></output><button class="quiet" type="button" data-do="help">${w("help")}</button></div></section>
    <ul class="grid hunt">${SHUFFLED.filter((id) => show.includes(id)).map((id) => STORIES.find((s) => s.id === id)).map((s) => `<li data-id="${s.id}"><button class="tile now${face(s)}" type="button" data-do="try:${s.id}"><span class="pic"><img src="${tiled(s)}" alt=""></span><span class="cap">${esc(T(s.name))}</span></button></li>`).join("")}</ul>`;
}
/* ---------- the person talks, inside the same circle as the picture ---------- */
const talk = (s) => (TALKING.includes(s.id) ? `<video class="talk" src="assets/damietta/talk/${s.id}.mp4" preload="none" playsinline></video><button class="talk__key" type="button" data-do="talk" aria-pressed="false" aria-label="${ar ? "اسمع" : "Listen to"} ${esc(T(s.name))}${ar ? "" : " (in Arabic)"}"><i><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l11-6.500z"/></svg><svg class="s" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5.500h3.500v13H7zM13.500 5.500H17v13h-3.500z"/></svg></i></button>` : "");
function speak(b) {
  const v = b.parentElement.querySelector(".talk"), box = b.parentElement;
  if (!v.onplaying) {
    v.onplaying = () => { box.classList.add("on"); box.classList.remove("wait"); b.setAttribute("aria-pressed", "true"); };
    v.onwaiting = () => box.classList.add("wait");
    v.onpause = () => { box.classList.remove("wait"); b.setAttribute("aria-pressed", "false"); };
    v.onended = () => { box.classList.remove("on"); v.currentTime = 0; }; // back to the drawing, ready to play again
    v.onerror = () => { box.classList.remove("on", "wait"); b.setAttribute("aria-pressed", "false"); };
  }
  if (!v.paused) { v.pause(); return; }
  box.classList.add("wait"); v.play().catch(() => box.classList.remove("wait"));
}
function story(s) {
  const i = STORIES.indexOf(s), n = nextS();
  return `<article class="page"><div class="scene tale-scene${face(s)}"><img src="${tiled(s)}" alt="${esc(T(s.name))}">${talk(s)}</div><div class="tale"><p class="new"><span class="num">${i + 1}</span>${w("story", { n: i + 1 })}</p><h1 tabindex="-1">${esc(T(s.name))}</h1><div class="txt">${T(s.text).split("\n").map((p) => `<p>${esc(p)}</p>`).join("")}</div>
    ${s.map ? `<p class="visit"><a class="chip" href="${esc(s.map)}" target="_blank" rel="noopener">${icon("pin")}<span>${w("map")}</span></a><a class="chip" href="${esc(s.video)}" target="_blank" rel="noopener">${icon("play")}<span>${w("video")}</span></a></p>` : ""}
    <p class="outro">${esc(T(s.outro))}</p>
    <p class="mid" style="margin-top:14px"><a class="quiet" href="#damietta">${w("mine")}</a></p></div></article>
    ${n ? go(n === STORIES[0] ? `#${n.id}` : "#search", w("hintN"), n === STORIES[0] ? T(n.name) : T(STORIES[STORIES.indexOf(n) - 1].clue)) : go("#damietta", "", w("dend"))}`;
}
function end() {
  const row = `<div>${SEATS.map((c) => `<img src="${colour(c, 1)}" alt="" loading="lazy">`).join("")}</div>`;
  return `<div class="page"><h1 tabindex="-1">${w("end")}</h1><p class="lead">${w("endP")}</p><div class="parade" aria-hidden="true">${row}${row}</div>${invite("#damietta", w("d"), w("dp"))}<p class="mid" style="margin-top:12px"><a class="quiet" href="#chairs">${w("back")}</a></p>${strip}</div>${go("#card", "", w("card"))}`;
}

/* ---------- the postcard ---------- */
let fav = 0;
const pic = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const canShare = !window.claude && (() => { try { return navigator.canShare?.({ files: [new File([""], "a.png", { type: "image/png" })] }) || false; } catch { return false; } })();
function card() {
  if (!got(fav)) fav = me.c.at(-1);
  return `<div class="page"><h1 tabindex="-1">${w("card")}</h1><div class="picks" role="group" aria-label="${w("cardP")}">${me.c.map((n) => `<button type="button" data-do="fav:${n}" aria-pressed="${n === fav}" aria-label="${esc(T(SEATS[n - 1].name))}"><img src="${colour(SEATS[n - 1], 1)}" alt=""></button>`).join("")}</div>
    <canvas class="postcard" id="post" width="1080" height="1440" role="img"></canvas></div><div class="bar"><button class="go" type="button" data-do="save"><span>${w(canShare ? "share" : "save")}</span>${icon("arrow")}</button></div>`;
}
let printing = 0;
async function print() {
  const cv = $("post"), job = ++printing, c = SEATS[fav - 1];
  if (!cv) return;
  const [seat, light, ship, logo] = await Promise.all([pic(colour(c)), pic("assets/damietta/lighthouse.webp"), pic("assets/damietta/ship.webp"), pic(`assets/brand/iti-${ar ? "ar" : "en"}.png`), ...(kit() ? ['700 60px "IBM Plex Sans Arabic"', '600 30px "IBM Plex Sans Arabic"', "700 60px Archivo", "600 30px Archivo"] : ["900 60px Cairo", "600 30px Cairo"]).map((f) => document.fonts.load(f, "أA"))]).catch(() => []);
  if (job !== printing || !seat) return;
  const g = cv.getContext("2d"), X = 1080, fit = (i, x, y, bw, bh) => { const k = Math.min(bw / i.width, bh / i.height); g.drawImage(i, x + (bw - i.width * k) / 2, y + (bh - i.height * k) / 2, i.width * k, i.height * k); };
  cv.setAttribute("aria-label", `${w("mine2")}: ${T(c.name)}`);
  const K = kit(), face = K ? "Archivo, \"IBM Plex Sans Arabic\"" : "Cairo", bold = K ? 700 : 900;
  g.fillStyle = K ? "#f3f2ef" : "#fefefd"; g.fillRect(0, 0, X, 1440);
  g.globalCompositeOperation = "multiply"; g.filter = "contrast(2.2) brightness(.85)"; g.drawImage(ship, 40, 1130, 380, 272); g.filter = "none"; g.drawImage(light, 760, 1020, 278, 412); g.globalCompositeOperation = "source-over";
  if (K) { g.fillStyle = { y: "#fdd36f", b: "#cfe3f1", g: "#dedddb", p: "#f9d7b3" }["ybgp"[(c.n - 1) % 4]]; g.beginPath(); g.roundRect(90, 220, 900, 820, ar ? [200, 60, 60, 60] : [60, 200, 60, 60]); g.fill(); }
  else { g.fillStyle = "#fbc98e"; g.beginPath(); g.arc(540, 640, 350, 0, 7); g.fill(); }
  fit(seat, K ? 130 : 90, K ? 250 : 230, K ? 820 : 900, K ? 760 : 800);
  g.drawImage(logo, ar ? X - 64 - (logo.width * 112) / logo.height : 64, 60, (logo.width * 112) / logo.height, 112);
  g.direction = ar ? "rtl" : "ltr"; g.textAlign = "center";
  g.fillStyle = "#5b585c"; g.font = `600 32px ${face}`; g.fillText(w("mine2"), 540, 1086);
  g.fillStyle = K ? "#232323" : "#b01a26"; let size = 64; do { g.font = `${bold} ${size}px ${face}`; size -= 2; } while (g.measureText(T(c.name)).width > 700 && size > 30);
  g.fillText(T(c.name), 540, 1164);
  g.fillStyle = "#1d1c1f"; g.font = `700 34px ${face}`; g.fillText(T(c.when), 540, 1222);
  g.font = `600 28px ${face}`; g.fillStyle = "#5b585c"; g.fillText(w("place"), 560, 1384);
}
async function save(b) {
  const blob = await new Promise((ok) => $("post").toBlob(ok, "image/png"));
  if (!blob) return;
  const file = new File([blob], `${SEATS[fav - 1].slug}-ras-el-bar.png`, { type: "image/png" });
  if (canShare) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; } }
  if (window.claude?.use) { // inside Claude, files are saved through the viewer
    const d = await window.claude.use("downloads");
    if (!d) return;
    try { await d.save({ filename: file.name, data: blob }); } catch { return; }
    b.querySelector("span").textContent = $("say").textContent = w("saved");
    return;
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000);
  b.querySelector("span").textContent = $("say").textContent = w("saved");
}

/* ---------- drawing the screen ---------- */
const here = () => {
  let k = location.hash.slice(1);
  try { k = decodeURIComponent(k); } catch { /* a broken link still opens the front page */ }
  const n = chairIn(k); // a printed code carries the chair's name: #klismos is #2
  if (!SEATS[n - 1]) return k;
  if (k !== String(n)) history.replaceState(history.state, "", `#${n}`);
  return String(n);
};
let cleanup = () => {};
function render(moved) {
  cleanup(); cleanup = () => {};
  const k = here(), c = SEATS[+k - 1], s = STORIES.find((x) => x.id === k), fresh = s && !has(k);
  if (fresh) { me.s.push(k); keep(); }
  const dam = s || k === "damietta" || k === "search", chairs = c || ["chairs", "end", "card"].includes(k), can = me.c.length > 0;
  root.lang = ar ? "ar" : "en"; root.dir = ar ? "rtl" : "ltr"; document.title = c && got(c.n) ? `${T(c.name)} · ${w("title")}` : w("title");
  app.innerHTML = c ? chair(c) : s ? story(s) : k === "chairs" || ((k === "card" || k === "end") && !can) ? wall() : k === "card" ? card() : k === "end" ? end()
    : k === "search" && nextS() && nextS() !== STORIES[0] ? search() : dam ? hunt() : home(!!k);
  app.classList.toggle("has-bar", !!app.querySelector(".bar"));
  $("logo").firstElementChild.src = `assets/brand/iti-${ar ? "ar" : "en"}.png`; $("logo").setAttribute("aria-label", `ITI, ${w("title")}`);
  $("lang").textContent = ar ? "EN" : "عربي"; $("lang").setAttribute("aria-label", ar ? "English" : "العربية"); $("lang").lang = ar ? "en" : "ar";
  $("sound").setAttribute("aria-label", ar ? "الصوت" : "Sound"); $("sound").setAttribute("aria-pressed", String(isOn()));
  $("count").hidden = !dam && !chairs; $("count").href = dam ? "#damietta" : "#chairs"; tally(dam);
  if (fresh) bump();
  if (moved) entrance();
  if (c) (got(c.n) ? visit : ask)(c);
  if ($("post")) { print(); const on = app.querySelector('.picks [aria-pressed="true"]'), box = on?.parentElement; if (on) box.scrollBy(on.getBoundingClientRect().left + on.offsetWidth / 2 - box.getBoundingClientRect().left - box.clientWidth / 2, 0); }
  live(app.querySelector(".yard"), calm);
  const st = app.querySelector(".strip"); if (st) band(st, st.closest(".home") ? 1 : 2);
  sides(!calm && !c && !s); // a chair or a person has the screen to itself
  $("door")?.lastElementChild.addEventListener("animationiteration", (e) => {
    const n = SEATS[DOOR[(doorAt = (doorAt + 1) % DOOR.length)] - 1], d = $("door"), [a, b] = d.children;
    a.src = ink(n); b.style.visibility = "hidden"; b.onload = () => { b.style.visibility = ""; }; b.src = colour(n);
  });
  if (moved) { scrollTo(0, 0); (app.querySelector("h1") || app).focus({ preventScroll: true }); }
}
// the pieces of a screen come in one after another; a chair's page has its own entrance
function entrance() {
  app.classList.remove("enter");
  if (calm) return;
  const parts = app.querySelectorAll(".home>h1,.home>h2,.door,.page>h1,.lead,.page>.scene:not(.tale-scene),.page>h2,.grid>li,.invite,.picks,.postcard,.hint,.parade");
  parts.forEach((el, i) => { el.dataset.in = ""; el.style.setProperty("--i", Math.min(i, 14)); });
  void app.offsetWidth; app.classList.add("enter");
}
const tally = (dam) => { const [a, b] = dam ? [me.s.length, STORIES.length] : [me.c.length, SEATS.length]; $("count").textContent = ar ? `${a} من ${b}` : `${a} / ${b}`; $("count").setAttribute("aria-label", w("on", { a, b })); };
const buzz = () => { if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(14); };
const bump = () => { const n = $("count"); n.classList.remove("bump"); void n.offsetWidth; n.classList.add("bump"); };

// how far in a screen is, so the slide can go forward or back
const depth = (k) => (SEATS[+k - 1] ? 2 + +k / 100 : STORIES.some((x) => x.id === k) ? 3 : { "": 0, chairs: 1, damietta: 1, search: 2.5, end: 4, card: 5 }[k] || 0);
let was = here();
// the drawing in the button or on the wall flies up and becomes the next big drawing
addEventListener("hashchange", () => {
  const to = here();
  if (STORIES.some((x) => x.id === to)) sound("sea"); else if (to === "end") sound("finish"); else if (SEATS[+to - 1]) sound("paper");
  // a chair chosen by a tap opens straight into its reveal; a scanned or typed address asks first
  if (tapped && SEATS[+to - 1] && !got(+to) && !calm) { was = to; return render(true); }
  tapped = false;
  const story = STORIES.some((x) => x.id === to), sel = `a[href="#${CSS.escape(to)}"] [data-fly]${story ? `,[data-do="try:${CSS.escape(to)}"] img` : ""}`;
  const fly = to ? [...app.querySelectorAll(sel)].at(-1) : null;
  root.dataset.way = depth(to) < depth(was) ? "back" : "on"; was = to;
  if (!document.startViewTransition || calm || document.hidden) return render(true);
  if (fly && SEATS[+to - 1]) { const f = $("fig"); if (f) f.style.viewTransitionName = "none"; fly.style.viewTransitionName = "chair"; }
  if (fly && story) fly.style.viewTransitionName = "shot";
  const t = document.startViewTransition(() => { render(true); if (story && !fly) app.querySelector(".tale-scene")?.classList.add("drawing"); });
  t.ready.catch(() => {}); t.finished.catch(() => {});
});
// a new language or design fades in, without sliding
const fade = (change) => {
  if (!document.startViewTransition || calm || document.hidden) return change();
  root.dataset.way = "same";
  const t = document.startViewTransition(change); t.ready.catch(() => {}); t.finished.catch(() => {});
};

/* ---------- the chair in 3D, exactly over its picture ---------- */
/* once a finger takes over, the turning axis is the upright line through the middle of the chair's
   footprint: it stays in the middle of the view however far the visitor zooms or turns */
const pivot = (mv) => { if (!mv.loaded) return; const c = mv.getBoundingBoxCenter(), t = mv.getCameraTarget(); mv.cameraTarget = `${c.x}m ${t.y}m ${c.z}m`; };
let load = null;
const loadViewer = () => (load ||= import("./vendor/model-viewer.min.js").then(sharp).catch((e) => { load = null; throw e; }));
function build(c) {
  const stage = $("stage"), mv = document.createElement("model-viewer"), cam = camera(mv, c.slug);
  const set = { src: c.model, alt: T(c.name), "camera-controls": "", "touch-action": "pan-y", "disable-tap": "", "interaction-prompt": "none", a11y: JSON.stringify({ "interaction-prompt": w("turn") }), "shadow-intensity": "1", "shadow-softness": "0.65", exposure: "1.05", "environment-image": "assets/surfaces/gallery.hdr", "interpolation-decay": "120" };
  for (const k in set) mv.setAttribute(k, set[k]);
  mv.innerHTML = '<span slot="ar-button" hidden></span>';
  const v = { mv, cam, own: false, ring: null, off: () => { ro.disconnect(); cam.stop(); } };
  const fit = () => { if (v.own) return; const p = cam.at; aim(mv, c.slug, $("fig")); if (p !== cam.photo) cam.pose(p); else if (mv.loaded) mv.jumpCameraToGoal(); v.ring?.draw(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(fit)); ro.observe($("fig"));
  // true once it can be drawn, false if it never will be
  v.ready = new Promise((ok) => {
    mv.addEventListener("load", () => { fit(); requestAnimationFrame(() => requestAnimationFrame(() => ok(true))); }, { once: true });
    mv.addEventListener("error", (e) => { if (e.detail?.type === "loadfailure") ok(false); });
    loadViewer().catch(() => ok(false)); // no connection to the viewer: the picture stays
  });
  mv.addEventListener("pointerdown", cam.stop);
  mv.addEventListener("camera-change", (e) => { if (e.detail.source === "user-interaction" && !v.own) { v.own = true; cam.stop(); pivot(mv); } });
  // two fingers may slide the view over the chair, never off it; the floor ring belongs to the whole view only
  mv.addEventListener("camera-change", (e) => {
    if (!mv.loaded || stage.classList.contains("near")) return;
    const t = mv.getCameraTarget(), c = mv.getBoundingBoxCenter(), d = mv.getDimensions();
    const in_ = (k) => Math.min(c[k] + d[k] / 2, Math.max(c[k] - d[k] / 2, t[k]));
    const off = ["x", "y", "z"].some((k) => Math.abs(in_(k) - t[k]) > 0.005);
    if (off && e.detail.source === "user-interaction") mv.cameraTarget = `${in_("x")}m ${in_("y")}m ${in_("z")}m`;
    stage.classList.toggle("zoomed", v.own && mv.getFieldOfView() < parseFloat(mv.getAttribute("field-of-view")) * 0.94);
  });
  // two quick taps: back to the whole chair, as first seen
  v.whole = () => { if (!v.own || stage.classList.contains("near")) return; v.own = false; stage.classList.remove("zoomed"); aim(mv, c.slug, $("fig")); cam.pose(cam.rest, true); };
  mv.addEventListener("dblclick", v.whole);
  $("fig").append(mv);
  fit();
  return v;
}
// what a revealed chair offers: the ring that says "turn me", a closer look, your own room
function equip(c, v) {
  const { mv, cam } = v, stage = $("stage");
  if (stage.querySelector(".tools")) return;
  v.ring = floor(mv, stage);
  let close = false;
  const bar = document.createElement("div"); bar.className = "tools";
  bar.innerHTML = `${c.close ? `<button class="chip" type="button" aria-pressed="false">${icon("lens")}<span>${esc(T([c.close.label.en, c.close.label.ar]))}</span></button>` : "<i></i>"}<button class="chip" type="button" data-room>${icon("room")}<span>${w("room")}</span></button>`;
  bar.addEventListener("click", async (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    cam.stop();
    if ("room" in b.dataset) { sound("tap"); return openRoom(c, T(c.name), loadViewer()); }
    close = v.own = !close; stage.classList.toggle("near", close);
    sound(close ? "look" : "away");
    b.setAttribute("aria-pressed", String(close));
    b.lastElementChild.textContent = close ? w("whole") : T([c.close.label.en, c.close.label.ar]);
    if (close) { mv.minCameraOrbit = "auto 5deg 0.35m"; mv.minFieldOfView = "8deg"; mv.maxCameraOrbit = "auto 100deg auto"; mv.maxFieldOfView = "75deg"; await halt(mv, parseFloat(c.close.orbit)); mv.fieldOfView = "auto"; mv.cameraTarget = c.close.target; mv.cameraOrbit = c.close.orbit; }
    else { await halt(mv, 0); for (const k of ["min-camera-orbit", "min-field-of-view", "max-camera-orbit", "max-field-of-view"]) mv.removeAttribute(k); aim(mv, c.slug, $("fig")); cam.pose(cam.rest, true); }
  });
  // zoomed in by hand: a way back that can be seen
  const back = document.createElement("button"); back.type = "button"; back.className = "chip whole"; back.textContent = w("whole");
  back.addEventListener("click", () => { sound("away"); v.whole(); });
  stage.append(bar, back);
  soon(false); stage.querySelector(".col").alt = ""; // the model speaks for itself now
  // the next chair, fetched quietly on a good connection
  const x = nextC(c.n), net = navigator.connection;
  if (x?.model && !net?.saveData && !/2g|3g/.test(net?.effectiveType || "")) setTimeout(() => { if (stage.isConnected) fetch(x.model, { priority: "low" }).then((r) => r.blob()).catch(() => {}); }, 1500);
}
// says that the 3D is still on its way, where its buttons will be
function soon(on) {
  $("stage")?.querySelector(".soon")?.remove();
  if (on) $("stage").insertAdjacentHTML("beforeend", `<p class="soon" role="status">${w("load")}</p>`);
}

/* ---------- a chair met before: its picture, then the model in the same place ---------- */
async function visit(c) {
  if (!c.model) return;
  const v = build(c); cleanup = v.off;
  const late = setTimeout(() => { if (v.mv.isConnected) soon(true); }, 900), ok = await v.ready;
  clearTimeout(late);
  if (!v.mv.isConnected) return;
  if (!ok) return soon(false);
  $("stage").classList.add("is-ready");
  equip(c, v); // it already stands exactly where its picture did
}

/* ---------- a new chair: the question first, then the reveal ---------- */
let tell = () => {}, tapped = false;
function ask(c) {
  const v = c.model ? build(c) : null; // it loads while the visitor reads
  let told = false;
  cleanup = () => { told = true; v?.off(); };
  tell = async () => {
    if (told) return;
    told = true;
    const stage = $("stage");
    me.c.push(c.n); keep();
    if (!calm) { scrollTo(0, 0); root.style.overflow = "hidden"; $("top").inert = true; }
    delete stage.dataset.do;
    $("chair").classList.add("told", "hush"); stage.querySelector(".col").alt = T(c.name); document.title = `${T(c.name)} · ${w("title")}`;
    const t = $("words"); t.className = "ans"; t.innerHTML = answer(c);
    $("foot").innerHTML = onward(c);
    const x = nextC(c.n); if (x) { new Image().src = ink(x); new Image().src = colour(x); }
    const open = () => { root.style.overflow = ""; $("top").inert = false; };
    if (!calm) {
      const s = show({ stage, q: T(c.q), name: T(c.name), when: T(c.when), loading: w("load"), ready: v ? v.ready : Promise.resolve(false), cam: v?.cam, sound, buzz });
      $("foot").inert = true;
      cleanup = () => { s.clean(); v?.off(); open(); $("foot").inert = false; };
      await s.done;
      if (!stage.isConnected) return;
      if (v?.mv.loaded) stage.classList.add("is-ready");
      $("chair").classList.remove("hush"); tally(); bump(); burst(stage.querySelector(".num"));
      t.querySelector("h1").focus({ preventScroll: true });
      await s.away; open(); $("foot").inert = false;
    } else { $("chair").classList.remove("hush"); tally(); sound("grand"); buzz(); t.querySelector("h1").focus({ preventScroll: true }); }
    if (!v || !stage.isConnected) return;
    if (!v.mv.loaded) soon(true);
    if (!(await v.ready) || !stage.isConnected) return stage.isConnected && soon(false);
    if (!stage.classList.contains("is-ready")) { stage.classList.add("is-ready"); } // it came late
    if (stage.isConnected) equip(c, v);
  };
  if (tapped) { tapped = false; tell(); }
}

/* ---------- taps ---------- */
let miss = 0, locked = false, armed = 0;
app.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const [act, arg] = b.dataset.do.split(":");
  if (act === "tell") tell();
  else if (act === "talk") speak(b);
  else if (act === "fav") { sound("tap"); fav = +arg; app.querySelectorAll(".picks button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); print(); }
  else if (act === "save") { sound("stamp"); save(b); }
  else if (act === "help") {
    sound("help");
    const left = SHUFFLED.filter((x) => !has(x)), g = left.indexOf(nextS().id), n = left.length, show = new Set([0, 1, 2, 3].map((j) => left[(g + Math.ceil((j * n) / 4)) % n]));
    if (!calm) { const s = document.createElement("i"); s.className = "sweep"; app.append(s); setTimeout(() => s.remove(), 1200); await wait(450); }
    app.querySelectorAll(".hunt li").forEach((l) => { l.inert = !show.has(l.dataset.id); l.classList.toggle("dim", l.inert); });
    $("told").textContent = `${T(STORIES[STORIES.indexOf(nextS()) - 1].help)} ${w("few")}`;
    app.querySelector(".hunt li:not(.dim)")?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  } else if (act === "try" && !locked) {
    if (arg === nextS().id) { locked = true; miss = 0; b.classList.add("got"); $("told").textContent = w("yes"); buzz(); sound("found"); if (!calm) burst(b.querySelector(".pic")); await wait(850); locked = false; location.hash = arg; }
    else { b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); sound("no"); $("told").textContent = T(W.no)[Math.min(miss++, 2)]; }
  } else if (act === "reset") {
    if (Date.now() - armed < 5000) { armed = 0; me = { c: [], s: [] }; store("iti.journey", JSON.stringify(me)); render(); return; }
    armed = Date.now(); b.textContent = $("say").textContent = w("sure");
    setTimeout(() => { if (b.isConnected) b.textContent = w("reset"); }, 5000);
  }
});
app.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a) { sound("tap"); tapped = !!SEATS[+a.hash.slice(1) - 1] && a.hash !== location.hash; } });
$("sound").addEventListener("click", () => $("sound").setAttribute("aria-pressed", String(toggle())));
$("lang").addEventListener("click", () => { sound("tap"); ar = !ar; store("calvet.lang", ar ? "ar" : "en"); fade(render); });
$("logo").addEventListener("click", (e) => { e.preventDefault(); if (location.hash) location.hash = ""; play(false); });

/* ---------- another tab found something ---------- */
addEventListener("storage", (e) => {
  if (e.key !== "iti.journey") return;
  const o = saved(), k = here(); me = { c: o.c.filter((n) => SEATS[n - 1]), s: o.s.filter((id) => STORIES.some((x) => x.id === id)) };
  if (["", "chairs", "damietta"].includes(k)) render(); else tally(!$("count").href.endsWith("#chairs"));
});

/* ---------- the opening ---------- */
let bye = () => {};
async function play(quick) {
  bye(true);
  const l = ar ? "ar" : "en", R = ar ? [33.22, 39.44, 1.79, 46.98, 1.859] : [27.5, 32.83, 1.48, 38.7, 2.247], B = "assets/brand/", timers = [], rest = [$("top"), app];
  intro.className = `intro${quick ? " quick" : ""}`; intro.hidden = false; root.style.overflow = "hidden"; rest.forEach((x) => { x.inert = true; });
  intro.innerHTML = `${quick ? "" : '<div class="coast"><img class="a" src="assets/damietta/lighthouse.webp" alt=""><img class="c" src="assets/damietta/ship.webp" alt=""></div>'}
    <div class="mk"><i class="glow"></i><img class="mcit" src="${B}mcit-${l}.webp" width="944" height="480" alt="${ar ? "وزارة الاتصالات وتكنولوجيا المعلومات" : "Ministry of Communications and Information Technology"}"><div class="iti" role="img" aria-label="ITI" style="aspect-ratio:${R[4]}"><i class="m" style="left:0;width:${R[0]}%"><img src="${B}iti-mark-${l}.webp" alt=""></i><i class="b1" style="left:${R[1]}%;width:${R[2]}%"><img src="${B}iti-bar-${l}.webp" alt=""></i><i class="x" style="left:${R[3]}%;right:0"><img src="${B}iti-text-${l}.webp" alt=""></i></div>${w("motto") ? `<p class="sl">${w("motto")}</p>` : ""}<p class="sle">People Develop Countries,<br>We Develop P.E.O.P.L.E.</p></div>
    <p class="wel">${w("hi")}<b>${w("town")}</b></p><button class="quiet skip" type="button">${w("skip")}</button>`;
  let shut = false;
  bye = (now) => {
    if (shut) return;
    shut = true; timers.forEach(clearTimeout); root.style.overflow = ""; rest.forEach((x) => { x.inert = false; });
    store("iti.opened", Date.now());
    if (now === true) return;
    intro.classList.add("out"); setTimeout(() => { if (shut && intro.classList.contains("out")) { intro.hidden = true; intro.innerHTML = ""; } }, calm ? 0 : 900);
  };
  const mine = bye; intro.onclick = () => mine();
  await Promise.race([Promise.all([...intro.querySelectorAll("img")].map((i) => i.decode().catch(() => {})).concat(document.fonts.load(kit() ? '700 20px "IBM Plex Sans Arabic"' : "900 20px Cairo", "أA").catch(() => {}))), wait(3000)]);
  if (shut) return;
  if (!calm && !quick) opening(intro, 3.3, intro.querySelector(".mk"));
  if (!calm) corners(intro, quick ? 1.1 : 6, intro.querySelector(".mk"));
  intro.classList.add("playing");
  if (!quick) timers.push(setTimeout(() => intro.classList.add("s2"), calm ? 1800 : 6700));
  timers.push(setTimeout(mine, quick ? 2600 : calm ? 3600 : 9400));
}
addEventListener("keydown", (e) => { if (e.key === "Escape") bye(); });
let turned = 0; addEventListener("resize", () => { clearTimeout(turned); turned = setTimeout(() => { const st = app.querySelector(".strip"), k = here(); if (st && st.clientWidth !== +st.dataset.w) { st.textContent = ""; band(st, st.closest(".home") ? 1 : 2); } sides(!calm && !SEATS[+k - 1] && !STORIES.some((x) => x.id === k)); }, 250); });

/* ---------- start ---------- */
store("calvet.lang", ar ? "ar" : "en");
// someone who scanned a chair's code wants that chair: no opening in the way. The front page always opens with
// the logos; any other address, at most every half hour
if (!location.hash) { if (Date.now() - store("iti.opened") > 4e3) play(false); } // an app that reloads the page at once must not play it twice
 else if (!SEATS[+here() - 1] && Date.now() - store("iti.opened") > 18e5) play(true);
render();
