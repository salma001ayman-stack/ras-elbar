/* ==========================================================================
   views.js — one camera per chair, so the picture and the 3D model line up.
   --------------------------------------------------------------------------
   Each camera was recovered from the chair's own photograph by laying the
   model's outline over the photo's. Chairs 12 and 19 have photographs of
   other chairs, so theirs is a chosen view.
   [turn°, tilt°, distance m, lens (picture heights), target x y z m, width/height]
   Pictures in chairs/stage/ are the models seen from here, with PAD of air.
   ========================================================================== */
export const PAD = 1.18;
export const VIEW = {
  "adam-side-chair": [31.78, 81.6, 2.5941, 2.4278, -0.015, 0.4395, 0.0028, 0.6837],
  "barcelona-chair": [-106.12, 73.06, 2.5878, 2.5339, 0.0015, 0.3108, -0.0271, 0.9505],
  "bibendum": [37.7, 79.46, 2.0979, 2.3636, 0.0084, 0.351, 0.0309, 1.1438],
  "biedermeier-side-chair": [25.95, 84.65, 2.4342, 2.3998, -0.0336, 0.4289, -0.0113, 0.5889],
  "casa-calvet": [-36.17, 87.19, 2.2443, 2.2996, 0.0125, 0.4159, 0.024, 0.5918],
  "chippendale-armchair": [-22.99, 83.14, 3.4982, 2.4322, 0.0221, 0.5815, 0.0035, 0.746],
  "curule-armchair": [-40.03, 77.85, 2.7099, 2.5162, 0.0086, 0.42, 0.0102, 0.7825],
  "eames-armchair": [-30.0, 78.0, 2.486, 2.4, 0.022, 0.3878, 0.0272, 0.937],
  "empire-desk-chair": [-2.34, 87.01, 2.8749, 2.3325, 0.0077, 0.5531, 0.0522, 0.7685],
  "first-chair": [-68.5, 80.55, 2.2807, 2.3793, 0.0003, 0.4242, -0.0223, 0.5064],
  "klismos": [-33.16, 76.54, 2.4773, 2.5131, -0.0345, 0.3826, 0.0284, 0.8268],
  "mackintosh-side-chair": [-30, 78, 3.6167, 2.4, -0.0064, 0.6547, 0.0034, 0.447],
  "morris-chair": [35.11, 68.7, 3.2104, 2.314, -0.0164, 0.4075, -0.0201, 0.9171],
  "ottoman-armchair": [39.81, 67.52, 2.5722, 2.2667, -0.0161, 0.4052, 0.0226, 0.7243],
  "red-blue-chair": [32.31, 77.58, 2.9507, 2.7143, -0.0064, 0.4005, 0.0, 0.8093],
  "renaissance-armchair": [26.68, 79.38, 2.999, 2.2826, -0.023, 0.5702, 0.0375, 0.5249],
  "standard-chair": [36.79, 83.93, 2.0656, 2.3923, 0.0171, 0.3862, -0.003, 0.7028],
  "tutankhamun-throne": [-124.44, 82.92, 2.8524, 2.6366, -0.0762, 0.4926, 0.0451, 0.7415],
  "wassily": [-55.51, 75.24, 2.3511, 2.4079, -0.0011, 0.3143, -0.0215, 1.0227],
  "wishbone-chair": [-30.44, 74.14, 2.1145, 2.4649, 0.0077, 0.3498, 0.052, 0.712],
};
export const still = (slug) => `assets/chairs/stage/${slug}.webp?v=5`;

/* point a <model-viewer> exactly where the picture was taken from.
   The viewer rescales its own zoom while loading and resizing, and only listens
   to a value that changed, so each call differs by an invisible hair. Call it
   again after "load" and after a resize. */
let hair = 0;
export function aim(mv, slug, box) {
  const [az, tilt, far, lens, x, y, z, ratio] = VIEW[slug], w = box.clientWidth, h = box.clientHeight;
  if (!w || !h) return;
  const tall = Math.min(h, w / ratio); // the picture's height once it is fitted in the box
  hair = hair ? 0 : 0.002;
  const widen = Math.max(1, (mv.loaded && mv.getIdealAspect ? mv.getIdealAspect() : 0) / (w / h)); // it zooms out in narrow frames; undo that
  const fov = 2 * Math.atan((0.5 * PAD * h) / tall / lens / widen) * 180 / Math.PI;
  const set = {
    "min-camera-orbit": `auto 5deg ${(far * 0.65).toFixed(2)}m`, "max-camera-orbit": `auto 100deg ${far}m`, "min-field-of-view": "14deg", "max-field-of-view": `${(fov + 0.01).toFixed(3)}deg`,
    "camera-target": `${x}m ${y}m ${z}m`, "camera-orbit": `${az}deg ${tilt}deg ${far}m`,
    "field-of-view": `${(fov + hair).toFixed(3)}deg`,
  };
  // the limits are sent once only: the viewer jumps, instead of turning, whenever it hears them
  for (const k in set) if (!/^m(in|ax)/.test(k) || mv.getAttribute(k) !== set[k]) mv.setAttribute(k, set[k]);
}

/* hand the turntable's spin to the camera, so stopping it never makes the chair jump.
   Resolves, once the viewer has taken that in, to how far it still has to turn (radians). */
export async function halt(mv, towards) {
  mv.removeAttribute("auto-rotate");
  if (!mv.loaded || !mv.getCameraOrbit) return 0;
  const o = mv.getCameraOrbit(), full = 2 * Math.PI, to = (towards * Math.PI) / 180;
  let a = o.theta - mv.turntableRotation;
  a = to + ((((a - to + Math.PI) % full) + full) % full) - Math.PI; // the short way round
  mv.resetTurntableRotation(0);
  mv.cameraOrbit = `${a}rad ${o.phi}rad ${o.radius}m`;
  mv.jumpCameraToGoal();
  await mv.updateComplete;
  await new Promise((ok) => setTimeout(ok, 40)); // the jump itself lands a moment after the update
  return Math.abs(a - to);
}

/* under load the viewer may draw at a quarter of the size and scale it up; stop well before that shows */
export function sharp(m) {
  const V = customElements.get("model-viewer");
  if (V) V.minimumRenderScale = 0.75;
  return m;
}
