/* floor.js — the chair at its real size on the visitor's floor (Android, WebXR).
   Only the floor is accepted, never a table or a seat; nothing is placed until the visitor taps;
   the size is fixed. Models: assets/ar/<chair>.glb (real metres, feet at 0). */
import * as THREE from "./vendor/three-ar.js"; // three.js 0.170.0 with its two loaders, kept here so nothing depends on another site
import { GLTFLoader, RGBELoader } from "./vendor/three-ar.js";
import { VIEW } from "./views.js";

const W = {
  find: ["Point the phone down at the floor and move it slowly", "وجّه الموبايل على الأرض وحرّكه بالراحة"],
  high: ["That is higher than the floor. Aim at the floor.", "ده أعلى من الأرض. وجّه الموبايل على الأرض."],
  ready: ["Floor found", "لقينا الأرض"],
  done: ["Walk around it. Drag sideways to turn it.", "لف حواليه. اسحب بالجنب علشان تلفّه."],
  put: ["Stand it here", "حط الكرسي هنا"], move: ["Move it", "انقله"], turn: ["Turn", "لفّه"], shut: ["Close", "اقفل"],
  high_cm: ["Real height", "ارتفاعه الحقيقي"], cm: ["cm", "سم"],
};

/* A surface is the floor when it lies flat, well below the phone, and no higher than the lowest
   flat surface seen so far. A table or a chair seat fails at least one of these. */
export function isFloor(upY, y, camY, lowest) {
  return upY > 0.96 && camY - y > 0.85 && y < lowest + 0.1;
}

export async function loadChair(slug, version) {
  const gltf = await new GLTFLoader().loadAsync(`assets/ar/${slug}.glb${version}`);
  const model = gltf.scene, box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), mid = box.getCenter(new THREE.Vector3());
  model.position.set(-mid.x, -box.min.y, -mid.z); // its own middle over the chosen spot, feet on it
  const ink = document.createElement("canvas"); ink.width = ink.height = 128;
  const g = ink.getContext("2d"), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(0,0,0,.55)"); r.addColorStop(0.55, "rgba(0,0,0,.3)"); r.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(size.x * 1.35, size.z * 1.35), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(ink), transparent: true, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.y = 0.002;
  const chair = new THREE.Group(); chair.add(shade, model);
  return { chair, height: size.y };
}

export async function light(scene, renderer) {
  const hdr = await new RGBELoader().loadAsync("assets/surfaces/gallery.hdr");
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromEquirectangular(hdr).texture; hdr.dispose(); pmrem.dispose();
}

/* host: an element to hold the buttons. Must be called straight from a tap. ended(): the view closed. */
export async function floorView({ host, slug, version = "", lang = "en", ended }) {
  const t = (k) => W[k][lang === "ar" ? 1 : 0];
  const ui = document.createElement("div");
  ui.className = "rm__ar";
  ui.innerHTML = `<button class="rm__x" type="button" data-f="shut" aria-label="${t("shut")}">✕</button>
    <div class="rm__foot"><p role="status">${t("find")}</p><small></small>
    <div><button type="button" data-f="put" hidden>${t("put")}</button><button type="button" data-f="turn" hidden>${t("turn")}</button><button type="button" data-f="move" hidden>${t("move")}</button></div></div>`;
  host.append(ui);
  let session;
  try {
    session = await navigator.xr.requestSession("immersive-ar", { requiredFeatures: ["hit-test", "dom-overlay"], optionalFeatures: ["anchors"], domOverlay: { root: ui } });
  } catch (e) { ui.remove(); throw e; }

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(devicePixelRatio); renderer.setSize(innerWidth, innerHeight);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.xr.enabled = true; renderer.xr.setReferenceSpaceType("local");
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.23, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffdcae }));
  ring.visible = false; scene.add(ring);

  let chair = null, height = 0, placed = false, anchor = null, last = null, lowest = Infinity, source = null, over = false, spin = 0;
  const q = (s) => ui.querySelector(s), say = (k) => { const p = q("p"); if (p.textContent !== t(k)) p.textContent = t(k); };
  const buttons = () => { q('[data-f="put"]').hidden = placed || !ring.visible || !chair; q('[data-f="turn"]').hidden = q('[data-f="move"]').hidden = !placed; };
  const camPos = new THREE.Vector3(), m = new THREE.Matrix4();

  session.addEventListener("end", () => {
    over = true; renderer.setAnimationLoop(null); renderer.dispose(); ui.remove(); ended?.();
  });
  await renderer.xr.setSession(session);
  source = await session.requestHitTestSource({ space: await session.requestReferenceSpace("viewer") });
  loadChair(slug, version).then((c) => {
    if (over) return;
    chair = c.chair; height = c.height; chair.visible = false; scene.add(chair);
    q("small").textContent = `${t("high_cm")}: ${Math.round(height * 100)} ${t("cm")}`;
  });
  light(scene, renderer).catch(() => scene.add(new THREE.HemisphereLight(0xffffff, 0x554433, 2.5)));

  renderer.setAnimationLoop((_, frame) => {
    if (!frame) return;
    const space = renderer.xr.getReferenceSpace(), viewer = frame.getViewerPose(space);
    if (viewer) camPos.copy(viewer.transform.position);
    if (!placed && viewer) {
      let found = false, high = false;
      for (const hit of frame.getHitTestResults(source)) {
        const pose = hit.getPose(space); if (!pose) continue;
        m.fromArray(pose.transform.matrix);
        const up = m.elements[5], y = m.elements[13];
        if (up > 0.96 && camPos.y - y > 0.85) lowest = Math.min(lowest, y);
        if (!isFloor(up, y, camPos.y, lowest)) { high = high || up > 0.96; continue; }
        ring.position.set(m.elements[12], y, m.elements[14]); last = hit; found = true; break;
      }
      ring.visible = found;
      say(found ? "ready" : high ? "high" : "find");
      if (chair) { // a preview where it would stand, already facing the visitor
        chair.visible = found;
        if (found) { chair.position.copy(ring.position); face(); }
      }
      buttons();
    } else if (anchor) {
      const pose = frame.getPose(anchor.anchorSpace, space);
      if (pose) chair.position.copy(pose.transform.position);
    }
    renderer.render(scene, camera);
  });

  /* the same three-quarter side as its drawing, turned towards where the visitor stands */
  function face() { chair.rotation.y = Math.atan2(camPos.x - chair.position.x, camPos.z - chair.position.z) - (VIEW[slug]?.[0] ?? 0) * Math.PI / 180 + spin; }

  ui.addEventListener("beforexrselect", (e) => e.preventDefault());
  ui.addEventListener("click", (e) => {
    const a = e.target.closest("[data-f]")?.dataset.f;
    if (a === "shut") session.end();
    else if (a === "turn") { spin += Math.PI / 4; chair.rotation.y += Math.PI / 4; }
    else if (a === "put" && ring.visible && chair) {
      placed = true; ring.visible = false; say("done"); buttons();
      last?.createAnchor?.().then((x) => { if (placed) anchor = x; else x.delete(); }).catch(() => {});
    } else if (a === "move") { placed = false; anchor?.delete(); anchor = null; buttons(); }
  });
  let from = null;
  ui.addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) from = e.clientX; });
  ui.addEventListener("pointermove", (e) => { if (from === null || !placed) return; chair.rotation.y += (e.clientX - from) * 0.012; from = e.clientX; });
  for (const k of ["pointerup", "pointercancel"]) ui.addEventListener(k, () => { from = null; });
  return session;
}
