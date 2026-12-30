/* ==========================================================================
   reveal.js — the moment a drawing turns into a chair, and what says "3D".
     camera()  moves a <model-viewer> by hand, starting from the photo's angle
     floor()   a real ring on the floor around the chair, with two arrows
     show()    inside the chair's window: tall and dark, drawing into model, back to size
   ========================================================================== */
import { VIEW } from "./views.js";

const RAD = Math.PI / 180;
const out = (k) => 1 - (1 - k) ** 4, soft = (k) => k * k * (3 - 2 * k);
const frame = () => new Promise(requestAnimationFrame);

/* turn and tilt in degrees, k in photo distances. "rest" looks down a little, so the seat shows */
export function camera(mv, slug) {
  // the chair comes to rest exactly where its drawing was drawn from, so the two line up
  const [turn, tilt, far] = VIEW[slug], photo = [turn, tilt, 1], rest = [turn, tilt, 1];
  let at = photo, job = 0, end = () => {};
  const pose = (p, glide) => { at = p; mv.cameraOrbit = `${p[0].toFixed(3)}deg ${Math.min(p[1], 95).toFixed(3)}deg ${(far * p[2]).toFixed(4)}m`; if (!glide) mv.jumpCameraToGoal(); };
  const stop = () => { cancelAnimationFrame(job); job = 0; end(false); end = () => {}; }; // whoever was waiting must hear it
  // f(0 to 1) gives the pose; resolves true if it ran to the end
  const run = (ms, f) => new Promise((ok) => {
    stop(); end = ok;
    let t0 = 0, mine = 0;
    const step = (t) => {
      if (job !== mine || !mv.isConnected) return ok(false);
      t0 ||= t;
      const k = Math.min(1, (t - t0) / ms);
      pose(f(k));
      if (k < 1) job = mine = requestAnimationFrame(step); else { job = 0; ok(true); }
    };
    job = mine = requestAnimationFrame(step);
  });
  return {
    photo, rest, pose, stop, ratio: VIEW[slug][7], get at() { return at; },
    settle: () => { const a = at; return run(1300, (k) => a.map((v, i) => v + (rest[i] - v) * soft(k))); },
    // once all the way round at one distance, looking down a little on the way, back to where it began
    spin: (ms) => run(ms, (k) => [turn + 360 * soft(k), tilt - 11 * Math.sin(k * Math.PI), 1]),
  };
}

/* the ring is worked out from the viewer's own camera, so it lies on the chair's floor from every side */
export function floor(mv, stage) {
  const NS = "http://www.w3.org/2000/svg", mk = (cls, inner) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("class", `ring ${cls}`); s.setAttribute("aria-hidden", "true"); s.innerHTML = inner; return s; };
  const back = mk("ring--back", '<path class="ring__all"/>'), front = mk("ring--front", '<path class="ring__arc"/><path class="ring__tip"/><path class="ring__tip"/>');
  stage.prepend(back); stage.append(front);
  const d = mv.getDimensions(), c = mv.getBoundingBoxCenter(), y0 = c.y - d.y / 2, R = Math.hypot(d.x, d.z) * 0.53;
  const draw = () => {
    const w = stage.clientWidth, h = stage.clientHeight, o = mv.getCameraOrbit(), t = mv.getCameraTarget();
    if (!w || !h) return;
    const [sT, cT, sP, cP] = [Math.sin(o.theta), Math.cos(o.theta), Math.sin(o.phi), Math.cos(o.phi)];
    const eye = [t.x + o.radius * sP * sT, t.y + o.radius * cP, t.z + o.radius * sP * cT];
    const lens = h / 2 / (Math.tan((mv.getFieldOfView() * RAD) / 2) * Math.max(1, mv.getIdealAspect() / (w / h)));
    const at = (deg) => { // 0 is the point nearest the visitor
      const a = o.theta + deg * RAD, p = [c.x + R * Math.sin(a) - eye[0], y0 - eye[1], c.z + R * Math.cos(a) - eye[2]];
      const z = -(p[0] * sP * sT + p[1] * cP + p[2] * sP * cT);
      return [w / 2 + (lens * (p[0] * cT - p[2] * sT)) / z, h / 2 - (lens * (-p[0] * cP * sT + p[1] * sP - p[2] * cP * cT)) / z];
    };
    const line = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => at(a + ((b - a) * i) / n).map((v) => v.toFixed(1)).join(" "));
    back.firstChild.setAttribute("d", `M${line(0, 360, 60).join("L")}Z`);
    front.children[0].setAttribute("d", `M${line(-62, 62, 30).join("L")}`);
    [-62, 62].forEach((end, i) => {
      const p = at(end), q = at(end * 0.86), a = Math.atan2(p[1] - q[1], p[0] - q[0]), v = (s) => `${(p[0] - 13 * Math.cos(a + s)).toFixed(1)} ${(p[1] - 13 * Math.sin(a + s)).toFixed(1)}`;
      front.children[i + 1].setAttribute("d", `M${v(0.6)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}L${v(-0.6)}`);
    });
  };
  mv.addEventListener("camera-change", draw);
  draw();
  return { draw };
}

/* The reveal happens inside the chair's own window. The window opens tall and dark, the question is
   asked, a line of light turns the drawing into the chair, the chair turns once, and the window
   settles back to its normal size. Tap to skip. */
export function show({ stage, q, name, when, loading, ready, cam, sound, buzz }) {
  const veil = document.createElement("div");
  veil.className = "veil"; veil.setAttribute("aria-hidden", "true");
  veil.innerHTML = '<p class="veil__q"></p><p class="veil__wait"></p><div class="veil__name"><b></b><span></span></div>';
  veil.querySelector("b").textContent = name; veil.querySelector(".veil__name span").textContent = when; veil.querySelector(".veil__q").textContent = q;

  // light on the chair itself: a soft pool on the floor, a line that turns the drawing into the chair,
  // rings spreading on its floor and a little dust in the beam
  const fx = document.createElement("div");
  fx.className = "fx"; fx.setAttribute("aria-hidden", "true");
  fx.innerHTML = `<i class="pool"></i><i class="halo"></i><i class="halo"></i><i class="scan"></i>${Array.from({ length: 16 }, (_, i) => `<i class="mote" style="left:${12 + ((i * 47) % 76)}%;top:${30 + ((i * 29) % 60)}%;--s:${1.5 + (i % 3)}px;--t:${3 + (i % 4) * 0.7}s;--w:${(i % 7) * 0.28}s"></i>`).join("")}`;
  const fig = stage.querySelector(".fig");

  let skip = false, left = false, wake = () => {};
  const born = performance.now(), skipped = new Promise((ok) => { wake = (e) => { if (e && performance.now() - born < 700) return; skip = true; ok(); }; }); // a double tap is not a skip
  const nap = (ms) => Promise.race([new Promise((ok) => setTimeout(ok, ms)), skipped]);
  const gone = () => left || !stage.isConnected;
  stage.addEventListener("click", wake);
  const clean = () => { left = true; wake(); cam?.stop(); veil.remove(); fx.remove(); stage.removeEventListener("click", wake); stage.classList.remove("showing", "big", "hold", "lit", "flat", "lifting"); };

  const done = (async () => {
    // 1 · the window opens tall and the lights go down
    const side = matchMedia("(max-height:480px) and (orientation:landscape)").matches; // the name stands beside the chair
    const room = Math.max(side ? 200 : 320, innerHeight - stage.getBoundingClientRect().top - 14);
    stage.style.setProperty("--big", `${Math.round(room)}px`);
    const w = stage.clientWidth / (side ? 2 : 1), h = room - (side ? 0 : 150), tall = Math.min(h, w / (cam?.ratio || 0.8));
    fx.style.setProperty("--floor", `${(h - tall) / 2 + tall * 0.9}px`);
    stage.append(fx, veil);
    stage.classList.add("showing", "big");
    await frame(); veil.classList.add("on"); sound("rise");
    await nap(1900);
    // the chair may still be on its way: the drawing waits for it
    let solid = null;
    const got = ready.then((v) => { solid = v; });
    await Promise.race([got, frame()]);
    if (solid === null && !skip) {
      stage.classList.add("hold"); veil.querySelector(".veil__wait").textContent = loading;
      await Promise.race([got, nap(9000)]);
      stage.classList.remove("hold"); veil.querySelector(".veil__wait").textContent = "";
    }
    if (gone()) return;
    // 2 · the light passes up and the drawing becomes the real thing, in the same place
    stage.classList.toggle("flat", !solid);
    if (solid) cam.pose(cam.photo);
    fig.offsetWidth;
    stage.classList.add("lit"); veil.classList.add("lit");
    if (!skip) { sound("grand"); buzz(); await nap(1400); }
    // 3 · then it turns once, to show it is all there
    if (solid && !skip) { cam.spin(3200); await nap(3600); } else if (!skip) await nap(1200);
    if (gone()) return;
    if (solid) { cam.stop(); cam.pose(cam.rest); }
    // 4 · the window settles back and the lights come up
    stage.classList.add("lifting"); stage.classList.remove("big"); veil.classList.remove("on");
  })();
  const away = done.then(() => new Promise((ok) => setTimeout(ok, 850))).then(() => { if (!left) clean(); });
  return { done, away, clean };
}
