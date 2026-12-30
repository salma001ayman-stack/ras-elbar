/* yard.js — the shipyard picture at the top of Damietta: two clean boats and the lighthouse, built
   from ITI's own shapes and colours: a yellow sun, pale sand, grey lines of sea, three small tiles. It leans with the finger, the pointer, the phone's tilt and the scroll,
   and drifts gently by itself. A tap sends a ripple and sets the gulls off again. */
const gull = (i, x, y, s, t, d) => `<i class="gull" style="left:${x}%;top:${y}%;--s:${s};--t:${t}s;--d:${d}s"><svg viewBox="0 0 40 16"><path d="M1 9Q10 0 20 9Q30 0 39 9"/></svg></i>`;
const tile = (cls, x, y, w, t, d) => `<i class="tl tl-${cls[0]} tl-k${cls[1]} y-tile" style="left:${x}%;top:${y}%;width:${w}%;--t:${t}s;--d:${d}s"></i>`;
const sea = (cls) => `<svg class="sea2 ${cls}" viewBox="0 0 800 20" preserveAspectRatio="none"><path d="M0 10${"q25-9 50 0t50 0".repeat(8)}"/></svg>`;

export const scene = () => `<div class="yard" aria-hidden="true">
  <div class="y-l" data-z="-.35"><i class="y-sun"></i>${tile("r0", 79, 8, 7, 9, -1)}${tile("g1", 87, 8, 7, 11, -5)}${tile("d2", 87, 15.7, 7, 13, -8)}</div>
  <div class="y-l" data-z="-.2"><div class="y-sea">${sea("a")}${sea("b")}</div><img class="tower" src="assets/damietta/lighthouse.webp" alt="">${gull(0, 6, 14, 1, 21, -5)}${gull(1, 12, 20, 0.7, 21, -4)}${gull(2, 2, 24, 0.55, 21, -3.2)}</div>
  <div class="y-l" data-z=".1"><i class="y-sand"></i></div>
  <div class="y-l y-boat" data-z=".5"><img src="assets/damietta/yard-mid2.webp" alt=""></div>
  <div class="y-l y-boat" data-z=".9"><img src="assets/damietta/yard-front2.webp" alt=""></div>
</div>`;

let stop = () => {};
export function live(el, calm) {
  stop();
  if (!el) return;
  const layers = [...el.querySelectorAll("[data-z]")];
  let tx = 0, ty = 0, x = 0, y = 0, held = 0, job = 0, seen = true;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  const aim = (e) => { const r = el.getBoundingClientRect(); tx = clamp((e.clientX - r.left - r.width / 2) / (r.width / 2)); ty = clamp((e.clientY - r.top - r.height / 2) / (r.height / 2)); held = performance.now(); };
  const tilt = (e) => { if (e.gamma == null) return; tx = clamp(e.gamma / 18); ty = clamp((e.beta - 45) / 25); held = performance.now(); };
  const tap = (e) => {
    aim(e);
    const r = el.getBoundingClientRect(), o = document.createElement("i");
    o.className = "plink"; o.style.left = `${e.clientX - r.left}px`; o.style.top = `${e.clientY - r.top}px`;
    el.append(o); o.addEventListener("animationend", () => o.remove());
    el.querySelectorAll(".gull").forEach((g) => { g.style.animation = "none"; void g.offsetWidth; g.style.animation = ""; });
  };
  el.addEventListener("pointermove", aim); el.addEventListener("pointerdown", tap);
  if (!calm) addEventListener("deviceorientation", tilt);
  const eye = new IntersectionObserver(([v]) => { seen = v.isIntersecting; el.classList.toggle("rest", !seen); });
  eye.observe(el);
  const step = (t) => {
    if (!el.isConnected) return stop();
    job = requestAnimationFrame(step);
    if (!seen) return;
    if (t - held > 2500) { tx = Math.sin(t / 3400) * 0.7; ty = Math.sin(t / 5200) * 0.4; } // left alone, it drifts
    x += (tx - x) * 0.05; y += (ty - y) * 0.05;
    const down = clamp(scrollY / 300);
    for (const l of layers) { const z = +l.dataset.z; l.style.transform = `translate3d(${(-x * z * 11).toFixed(2)}px,${(-y * z * 5 - down * z * 14).toFixed(2)}px,0)`; }
  };
  if (!calm) job = requestAnimationFrame(step);
  stop = () => { cancelAnimationFrame(job); eye.disconnect(); removeEventListener("deviceorientation", tilt); stop = () => {}; };
}
