/* room.js — "In your room": the chair over the visitor's own camera, inside this page.
   It opens the camera itself, so it needs no other app. (Google switched its Android room viewer
   off in October 2026; every link to it closes at once.) No camera, or an ordinary http address:
   the visitor picks a photo of the room instead. The picture never leaves the phone.
   Where the phone can measure the floor, a second button stands the chair there at its real size:
     Android  Chrome's AR (WebXR) through floor.js: floor only, placed by a tap, fixed size
     iPhone   Apple's Quick Look, with assets/ar/<chair>.usdz */
import { VIEW } from "./views.js";

const UA = navigator.userAgent;
const IOS = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const quickLook = !window.claude && IOS && (/CriOS\/|EdgiOS\/|FxiOS\/|GSA\/|DuckDuckGo\//.test(UA) || !!document.createElement("a").relList?.supports?.("ar"));

/* Chrome 156+ draws nothing through its new XR layers with this version of the viewer.
   Hiding them makes it use the older path, which still works. */
try {
  if (self.XRRenderState && "layers" in XRRenderState.prototype) Object.defineProperty(XRRenderState.prototype, "layers", { get: () => undefined, configurable: true });
} catch {}

const W = {
  shut: ["Close", "اقفل"], turn: ["Turn it", "لفّه"], big: ["Bigger", "أكبر"], small: ["Smaller", "أصغر"],
  hint: ["Drag to move it. Pinch to resize.", "حرّكه بصباعك، وكبّره بصباعين."],
  real: ["Real size on the floor", "بحجمه الحقيقي على الأرض"],
  eye: ["Size here is by eye", "الحجم هنا تقريبي"],
  pick: ["Use a photo of your room", "استخدم صورة لأوضتك"],
  wait: ["Allow the camera to see your room", "اسمح للكاميرا علشان تشوف أوضتك"],
  noCam: ["The camera did not open. Take or choose a photo of your room instead.", "الكاميرا مفتحتش. صوّر أوضتك أو اختار صورة ليها."],
  noAr: ["The floor view did not open on this phone. You can place the chair here.", "عرض الأرض مفتحش على الموبايل ده. تقدر تحط الكرسي هنا."],
  load: ["Loading 3D", "المجسّم بيحمّل"], fail: ["The chair did not load. Check your connection.", "الكرسي محمّلش. اتأكد من النت."],
};
const I = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

if (!document.querySelector('link[href*="assets/room.css"]')) document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "assets/room.css" }));

export const appleLink = (model) => `${new URL(model.replace("/models/", "/ar/").replace(/\.glb(\?.*)?$/, ".usdz"), location.href).href}#allowsContentScaling=0`; // real size only

/* c: { slug, model }   name: in the page's language   viewer: a promise for the <model-viewer> code */
export function openRoom(c, name, viewer) {
  const t = (k) => W[k][document.documentElement.lang === "ar" ? 1 : 0];
  const d = document.createElement("dialog"), back = document.activeElement;
  d.className = "rm"; d.setAttribute("aria-label", name);
  d.innerHTML = `<video class="rm__bg" playsinline muted autoplay></video><img class="rm__bg" alt="" hidden>
    <div class="rm__pad"><model-viewer class="rm__chair"></model-viewer></div>
    <div class="rm__top"><b></b><button type="button" data-a="shut" aria-label="${t("shut")}">${I("M6 6l12 12M18 6L6 18")}</button></div>
    <div class="rm__low"><p class="rm__say" role="status"></p>
      <label class="rm__pick" hidden><input type="file" accept="image/*"><span>${t("pick")}</span></label>
      <button class="rm__real" type="button" data-a="real" hidden>${t("real")}</button>
      <div class="rm__keys"><button type="button" data-a="small" aria-label="${t("small")}">${I("M5 12h14")}</button><button type="button" data-a="turn">${I("M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500")}<span>${t("turn")}</span></button><button type="button" data-a="big" aria-label="${t("big")}">${I("M5 12h14M12 5v14")}</button></div>
      <small>${t("eye")}</small></div>`;
  const q = (s) => d.querySelector(s), video = q("video"), photo = q("img"), pad = q(".rm__pad"), mv = q("model-viewer"), real = q(".rm__real"), pick = q(".rm__pick");
  q(".rm__top b").textContent = name;
  const say = (k) => { q(".rm__say").textContent = k ? t(k) : ""; };

  /* ---- the chair: x and y as parts of the screen, size in screen widths, turn in degrees ---- */
  let x = 0.5, y = 0.58, size = 0.9, turn = VIEW[c.slug]?.[0] ?? 0, url = "", stream = null, shut = false, ready = false, seen = false;
  const place = () => {
    const w = pad.clientWidth, h = pad.clientHeight, s = size * Math.min(w, h * 0.75);
    mv.style.width = mv.style.height = `${s}px`;
    mv.style.transform = `translate(${x * w - s / 2}px,${y * h - s / 2}px)`;
  };
  const face = () => mv.setAttribute("camera-orbit", `${turn}deg 77deg auto`);
  const set = { src: c.model, alt: name, "interaction-prompt": "none", "shadow-intensity": "1.1", "shadow-softness": "0.7", exposure: "1.05", "environment-image": "assets/surfaces/gallery.hdr", "interpolation-decay": "90" };
  for (const k in set) mv.setAttribute(k, set[k]);
  face();
  mv.addEventListener("load", async () => {
    ready = true; mv.classList.add("on"); if (seen) say("hint");
  });
  // fetched ahead, so the tap on the button can open the floor view at once
  let floor = null;
  if (quickLook) real.hidden = false;
  else if (!window.claude) navigator.xr?.isSessionSupported("immersive-ar").then(async (ok) => {
    if (!ok || shut) return;
    floor = await import("./floor.js"); real.hidden = false;
  }).catch(() => {});
  mv.addEventListener("error", () => { if (!ready) say("fail"); });
  viewer.catch(() => say("fail"));

  /* ---- what is behind it ---- */
  const stop = () => { stream?.getTracks().forEach((k) => k.stop()); stream = null; video.srcObject = null; };
  const shown = () => { seen = true; say(ready ? "hint" : "load"); };
  const camera = async () => {
    if (shut || stream) return;
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw 0;
      say("wait");
      const s = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
      if (shut) return s.getTracks().forEach((k) => k.stop());
      stream = s; video.srcObject = s; photo.hidden = true; pick.hidden = true;
      video.play().catch(() => {});
      shown();
    } catch { if (!shut && photo.hidden) { pick.hidden = false; say("noCam"); if (y > 0.46) { y = 0.44; place(); } } }
  };
  q("input").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    URL.revokeObjectURL(url); photo.src = url = URL.createObjectURL(f); photo.hidden = false; shown();
  });

  /* ---- fingers: one moves, two resize and turn ---- */
  const on = new Map(); let from = null;
  const two = () => { const [a, b] = [...on.values()]; return { l: Math.hypot(a.x - b.x, a.y - b.y) || 1, a: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  const begin = () => { const p = on.size > 1 ? two() : on.size ? { ...on.values().next().value } : null; from = p && { p, x, y, size, turn, n: on.size }; };
  pad.addEventListener("pointerdown", (e) => { pad.setPointerCapture(e.pointerId); on.set(e.pointerId, { x: e.clientX, y: e.clientY }); begin(); });
  pad.addEventListener("pointermove", (e) => {
    if (!on.has(e.pointerId) || !from) return;
    on.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const p = from.n > 1 ? two() : on.get(e.pointerId);
    x = clamp(from.x + (p.x - from.p.x) / pad.clientWidth, 0.05, 0.95); y = clamp(from.y + (p.y - from.p.y) / pad.clientHeight, 0.1, 0.95);
    if (from.n > 1) {
      size = clamp(from.size * p.l / from.p.l, 0.25, 2.2);
      let g = (p.a - from.p.a) * 180 / Math.PI; g -= 360 * Math.round(g / 360);
      turn = from.turn - g; face();
    }
    place();
  });
  for (const k of ["pointerup", "pointercancel"]) pad.addEventListener(k, (e) => { on.delete(e.pointerId); begin(); });
  pad.addEventListener("wheel", (e) => { e.preventDefault(); size = clamp(size * (e.deltaY < 0 ? 1.08 : 0.93), 0.25, 2.2); place(); }, { passive: false });

  /* ---- buttons ---- */
  d.addEventListener("click", (e) => {
    const a = e.target.closest("[data-a]")?.dataset.a;
    if (a === "shut") leave();
    else if (a === "turn") { turn += 45; face(); }
    else if (a === "big" || a === "small") { size = clamp(size * (a === "big" ? 1.15 : 0.87), 0.25, 2.2); place(); }
    else if (a === "real") {
      if (quickLook) {
        const l = document.createElement("a");
        l.rel = "ar"; l.href = appleLink(c.model); l.append(document.createElement("img")); // Safari wants a picture inside
        l.click();
      } else if (floor) { // straight from the tap: phones refuse it later
        stop();
        floor.floorView({ host: d, slug: c.slug, version: c.model.match(/\?.*$/)?.[0] || "", lang: document.documentElement.lang, ended: () => camera() })
          .catch(() => { real.hidden = true; camera().then(() => say("noAr")); });
      }
    }
  });
  const again = () => { if (!document.hidden && stream && stream.getTracks().some((k) => k.readyState === "ended")) { stop(); camera(); } };
  document.addEventListener("visibilitychange", again);
  const ro = new ResizeObserver(place);
  const leave = (e) => { // at once: the camera light must go out with the tap
    if (shut) return;
    shut = true; stop(); ro.disconnect(); URL.revokeObjectURL(url);
    document.removeEventListener("visibilitychange", again); removeEventListener("popstate", leave); removeEventListener("hashchange", leave);
    if (d.open) d.close();
    d.remove(); back?.focus?.({ preventScroll: true });
    if (!/state|hash/.test(e?.type || "") && history.state?.room) history.back(); // take back the step added below
  };
  addEventListener("popstate", leave); addEventListener("hashchange", leave);
  d.addEventListener("close", leave); // Escape, or the phone's back gesture
  history.pushState({ room: 1 }, ""); // so the phone's Back closes the room and not the page
  document.body.append(d); d.showModal(); ro.observe(pad); camera();
}
