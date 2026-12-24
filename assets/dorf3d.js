/* 3D-Dorf: alle Bauprojekte als Voxel-Modell, drehen, zoomen, anklicken. Nutzt three.js (MIT, assets/vendor). */
window.DORF3D = (() => {
const THREE = window.THREE3D;

const N = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
// Ecken je Fläche (gegen den Uhrzeigersinn von außen gesehen)
const F = [
  [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]],
  [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]],
  [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]], [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]]
];
const SH = [0.93, 0.88, 1, 0.6, 0.96, 0.85];

// Dünne Blöcke kleiner zeichnen: [x0, y0, z0, x1, y1, z1] im Block
function form(b){
  if (/Fence|Iron Bars|Wall$|Chain$|Lightning Rod/.test(b)) return [0.37, 0, 0.37, 0.63, 1, 0.63];
  if (/Lantern|Candle|Torch|Flower Pot|Bell/.test(b)) return [0.3, 0, 0.3, 0.7, 0.6, 0.7];
  if (/Carpet|Rail|Pressure Plate|Redstone Dust|Snow$/.test(b)) return [0, 0, 0, 1, 0.1, 1];
  if (/Trapdoor/.test(b)) return [0, 0.8, 0, 1, 1, 1];
  if (/Slab/.test(b)) return [0, 0, 0, 1, 0.5, 1];
  if (/Button|Lever|Ladder|Sign|Banner/.test(b)) return [0.35, 0.3, 0.35, 0.65, 0.7, 0.65];
  return null;
}
function geo(vox, farbe, durchsichtig){
  const S = new Map(); vox.forEach(([x, y, z, b]) => S.set(x + "," + y + "," + z, b));
  const pos = [], col = [], nor = [], idx = [];
  const alpha = b => farbe(b)[3] < 0.85;
  for (const [x, y, z, b] of vox) {
    const a = alpha(b); if (a !== durchsichtig) continue;
    for (let f = 0; f < 6; f++) {
      const n = N[f], nb = S.get((x + n[0]) + "," + (y + n[1]) + "," + (z + n[2])), fo = form(b);
      if (!fo && nb && !form(nb) && (!alpha(nb) || (a && nb === b))) continue;
      const c = farbe(b, f !== 2), k = SH[f] / 255, v0 = pos.length / 3, L = q => Math.pow(q * k, 2.2);
      for (const [cx, cy, cz] of F[f]) { if (fo) pos.push(x + fo[cx * 3], y + fo[1 + cy * 3], z + fo[2 + cz * 3]); else pos.push(x + cx, y + cy, z + cz); col.push(L(c[0]), L(c[1]), L(c[2])); nor.push(n[0], n[1], n[2]); }
      idx.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3);
    }
  }
  if (!idx.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx); g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

function start(box, W, ui){
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  box.prepend(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#cfe0ee"); scene.fog = new THREE.Fog("#cfe0ee", 500, 1100);
  const cam = new THREE.PerspectiveCamera(45, 1, 1, 3000);
  scene.add(new THREE.HemisphereLight("#ffffff", "#8a9aae", 2.2));
  const sun = new THREE.DirectionalLight("#fff6e8", 1.4); sun.position.set(-0.5, 1, 0.35); scene.add(sun);

  // Boden mit Wegen und Meer
  const tex = new THREE.CanvasTexture(W.boden.canvas); tex.magFilter = THREE.NearestFilter; tex.colorSpace = THREE.SRGBColorSpace;
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(W.w, W.h), new THREE.MeshLambertMaterial({ map: tex }));
  plane.rotation.x = -Math.PI / 2; plane.position.set(W.x0 + W.w / 2, 0.98, W.z0 + W.h / 2); scene.add(plane);
  const weit = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshLambertMaterial({ color: "#eff3f7" }));
  weit.rotation.x = -Math.PI / 2; weit.position.set(0, 0.9, 0); scene.add(weit);
  const meer = new THREE.Mesh(new THREE.PlaneGeometry(3000, 6000), new THREE.MeshLambertMaterial({ color: "#3e70aa" }));
  meer.rotation.x = -Math.PI / 2; meer.position.set(W.x1 + 1500, 0.95, 0); scene.add(meer);

  // Gebäude: je Teil ein Mesh (fest) und eins für Glas/Eis
  const meshes = [];
  for (const t of W.teile) {
    const grp = new THREE.Group(); grp.userData.t = t;
    for (const d of [false, true]) {
      const g = geo(t.vox, W.farbe, d); if (!g) continue;
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, transparent: d, opacity: d ? 0.45 : 1, depthWrite: !d }));
      m.userData.t = t; m.userData.glas = d; grp.add(m); if (!d) meshes.push(m);
    }
    t.grp = grp; scene.add(grp);
  }

  const controls = new THREE.OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.12; controls.screenSpacePanning = false;
  controls.maxPolarAngle = 1.42; controls.minDistance = 15; controls.maxDistance = 900;
  controls.target.set(-20, 0, 10); cam.position.set(140, 260, 330);
  controls.addEventListener("change", () => dirty = true);

  let dirty = true, aktiv = true, sel = null;
  const resize = () => { const w = box.clientWidth, h = box.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true; };
  const ro = new ResizeObserver(resize); ro.observe(box); resize();

  // Namen über den Gebäuden
  const kn = t => window.DORF_WELT.kurzName(t);
  const labels = W.teile.filter(t => t.gross && kn(t)).map(t => {
    const el = document.createElement("button"); el.type = "button"; el.className = "d3lab"; el.innerHTML = `<i></i>${kn(t)}`; el.title = t.name;
    el.onclick = () => waehle(t, true); box.appendChild(el);
    return { t, el, p: new THREE.Vector3((t.b.x0 + t.b.x1 + 1) / 2, t.b.y1 + 3, (t.b.z0 + t.b.z1 + 1) / 2) };
  });
  const v = new THREE.Vector3();
  function labelsSetzen(){
    const w = box.clientWidth, h = box.clientHeight, zeigen = ui.opt.namen;
    for (const L of labels) {
      const sicht = zeigen && L.t.grp.visible;
      if (!sicht) { L.el.style.display = "none"; continue; }
      v.copy(L.p).project(cam);
      if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) { L.el.style.display = "none"; continue; }
      L.el.style.display = ""; L.el.style.transform = `translate(${(v.x + 1) / 2 * w}px,${(1 - v.y) / 2 * h}px) translate(-50%,-100%)`;
      L.el.querySelector("i").style.background = ui.FARBEN[L.t.status] || ui.FARBEN.geplant;
      L.el.classList.toggle("an", L.t === sel);
    }
  }

  function anwenden(){
    for (const t of W.teile) {
      const fertig = t.status === "fertig", sichtbar = fertig ? ui.opt.fertig : ui.opt.geplant;
      t.grp.visible = sichtbar;
      const geist = !fertig && ui.opt.geist;
      t.grp.children.forEach(m => { const mt = m.material;
        mt.transparent = m.userData.glas || geist; mt.opacity = m.userData.glas ? 0.45 : geist ? 0.28 : 1; mt.depthWrite = !mt.transparent;
        mt.emissive.set(t === sel ? "#3a3000" : "#000000"); mt.needsUpdate = true; });
    }
    dirty = true;
  }

  function flieg(t){
    const c = new THREE.Vector3((t.b.x0 + t.b.x1) / 2, Math.min(12, t.b.y1 / 2), (t.b.z0 + t.b.z1) / 2);
    const r = Math.max(30, Math.max(t.b.x1 - t.b.x0, t.b.z1 - t.b.z0) * 1.5);
    const p0 = cam.position.clone(), t0 = controls.target.clone(), dir = p0.clone().sub(t0).normalize();
    const p1 = c.clone().add(dir.multiplyScalar(r)); if (p1.y < c.y + r * 0.45) p1.y = c.y + r * 0.45;
    const s = performance.now();
    (function step(){ const k = Math.min(1, (performance.now() - s) / 650), e = k * k * (3 - 2 * k);
      cam.position.lerpVectors(p0, p1, e); controls.target.lerpVectors(t0, c, e); dirty = true; if (k < 1 && aktiv) requestAnimationFrame(step); })();
  }
  function waehle(t, fliegen){ sel = t; anwenden(); ui.auswahl(t); if (fliegen && t) flieg(t); }

  // Klick auf Gebäude (nicht beim Drehen)
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(); let down = null;
  renderer.domElement.addEventListener("pointerdown", e => down = [e.clientX, e.clientY]);
  renderer.domElement.addEventListener("pointerup", e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(m2, cam);
    const hit = ray.intersectObjects(meshes.filter(m => m.parent.visible), false)[0];
    waehle(hit ? hit.object.userData.t : null, false);
  });

  function loop(){
    if (!aktiv) return;
    if (!box.isConnected) { stop(); return; }
    if (controls.update()) dirty = true;
    if (dirty) { renderer.render(scene, cam); labelsSetzen(); dirty = false; }
    requestAnimationFrame(loop);
  }
  function stop(){ aktiv = false; ro.disconnect(); controls.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); tex.dispose(); renderer.dispose(); }
  anwenden(); loop();
  return { anwenden, waehle, flieg, stop, ansicht(art){
    const c = new THREE.Vector3((W.x0 + W.x1) / 2 - 20, 0, (W.z0 + W.z1) / 2);
    if (art === "oben") { controls.target.copy(c); cam.position.set(c.x, 620, c.z + 1); }
    else { controls.target.set(-20, 0, 10); cam.position.set(140, 260, 330); }
    dirty = true; } };
}
return { start };
})();
