/* 3D-Ansicht der Baupläne (WebGL): drehen, zoomen, verschieben, Vollbild, Blöcke antippen.
   Nutzung: V3.show(element, { E, leg, layer, lo, hi, onLayer }) – E und leg wie bei HB.drawIso.
   three.js (MIT) wird erst geladen, wenn die erste 3D-Ansicht gebraucht wird.
   Ohne WebGL erscheint die einfache Ansicht mit Dreh-Knopf. */
window.V3 = (() => {
  let libP = null;
  const base = document.currentScript.src.replace(/view3d\.js.*$/, "");
  const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = base + src; s.onload = ok; s.onerror = () => no(new Error(src + " nicht geladen")); document.head.appendChild(s); });
  const lib = () => libP = libP || script("vendor/three.min.js").then(() => window.THREE3D).catch(e => { libP = null; throw e; });
  const webgl = (() => { let r; return () => { if (r === undefined) { try { const c = document.createElement("canvas"), g = c.getContext("webgl2"); r = !!g; g?.getExtension("WEBGL_lose_context")?.loseContext(); } catch (e) { r = false; } } return r; }; })();

  /* ---------- Blockformen ---------- */
  // Seiten: Normale und Ecken (oben links, oben rechts, unten rechts, unten links, von außen gesehen)
  const SIDES = [
    { n: [0, 1, 0], c: (a, b) => [[a[0], b[1], a[2]], [b[0], b[1], a[2]], [b[0], b[1], b[2]], [a[0], b[1], b[2]]], uv: p => [p[0], p[2]], sh: 1 },
    { n: [0, -1, 0], c: (a, b) => [[a[0], a[1], b[2]], [b[0], a[1], b[2]], [b[0], a[1], a[2]], [a[0], a[1], a[2]]], uv: p => [p[0], 1 - p[2]], sh: 0.5 },
    { n: [0, 0, 1], c: (a, b) => [[a[0], b[1], b[2]], [b[0], b[1], b[2]], [b[0], a[1], b[2]], [a[0], a[1], b[2]]], uv: p => [p[0], 1 - p[1]], sh: 0.84 },
    { n: [0, 0, -1], c: (a, b) => [[b[0], b[1], a[2]], [a[0], b[1], a[2]], [a[0], a[1], a[2]], [b[0], a[1], a[2]]], uv: p => [1 - p[0], 1 - p[1]], sh: 0.78 },
    { n: [1, 0, 0], c: (a, b) => [[b[0], b[1], b[2]], [b[0], b[1], a[2]], [b[0], a[1], a[2]], [b[0], a[1], b[2]]], uv: p => [1 - p[2], 1 - p[1]], sh: 0.68 },
    { n: [-1, 0, 0], c: (a, b) => [[a[0], b[1], a[2]], [a[0], b[1], b[2]], [a[0], a[1], b[2]], [a[0], a[1], a[2]]], uv: p => [p[2], 1 - p[1]], sh: 0.64 }
  ];
  const DIR = { N: [0, -1], S: [0, 1], O: [1, 0], W: [-1, 0] }, D4 = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  const FULL = [[0, 0, 0, 1, 1, 1]];
  const thin = b => /Fence|Wall$|Iron Bars|Pane$|Chain$|Lightning Rod|Stairs$|Slab$|Carpet$|Rail$|Redstone Dust|Lantern$|Candle$|Lever$|Bell$|Button$|Ladder$|door$|Door$|Cake$|Campfire$|Bed$|Heavy Core|Cauldron|Shelf$|Lectern|Anvil$|Hopper$|Poppy|Kelp|Sugar Cane|Carrots|Stonecutter/.test(b) && !/Bookshelf/.test(b);
  // Liefert Teilquader [x0,y0,z0,x1,y1,z1]; at(dx,dy,dz) = Nachbarblock oder undefined
  function boxes(b, t, at, dir){
    const solid = (x, y, z) => { const n = at(x, y, z); return n && !thin(n) ? n : null; };
    if (/Stairs$/.test(b)) {
      const d = dir ? DIR[dir] : stairDir(at);
      const up = d[0] > 0 ? [.5, .5, 0, 1, 1, 1] : d[0] < 0 ? [0, .5, 0, .5, 1, 1] : d[1] > 0 ? [0, .5, .5, 1, 1, 1] : [0, .5, 0, 1, 1, .5];
      return [[0, 0, 0, 1, .5, 1], up];
    }
    if (/Slab$/.test(b)) return [[0, 0, 0, 1, .5, 1]];
    if (/Fence$|Fence Gate$|Wall$|Iron Bars$|Pane$/.test(b)) {
      const wall = /Wall$/.test(b), bars = /Bars$|Pane$/.test(b), same = n => n && (/Fence|Wall$|Bars$|Pane$/.test(n) || !thin(n));
      const p = wall ? .25 : bars ? .4375 : .375, q = 1 - p, out = [[p, 0, p, q, 1, q]], w0 = wall ? .3125 : .4375, w1 = 1 - w0;
      const hs = wall ? [[0, .8125]] : bars ? [[0, 1]] : [[.375, .5625], [.75, .9375]];
      D4.forEach(([dx, dz]) => { if (!same(at(dx, 0, dz))) return; hs.forEach(([y0, y1]) => out.push(dx > 0 ? [q, y0, w0, 1, y1, w1] : dx < 0 ? [0, y0, w0, p, y1, w1] : dz > 0 ? [w0, y0, q, w1, y1, 1] : [w0, y0, 0, w1, y1, p])); });
      return out;
    }
    if (/Chain$|Lightning Rod/.test(b)) return [[.42, 0, .42, .58, 1, .58]];
    if (/Lantern$/.test(b)) { const h = at(0, 1, 0) && !solid(0, -1, 0) ? .12 : 0; return [[.3125, h, .3125, .6875, h + .4375, .6875], [.375, h + .4375, .375, .625, h + .5625, .625], ...(h ? [[.46, h + .5625, .46, .54, 1, .54]] : [])]; }
    if (/Candle$/.test(b)) return [[.4375, 0, .4375, .5625, .4, .5625]];
    if (/Trapdoor$/.test(b)) return [[0, 0, 0, 1, .1875, 1]];
    if (/Door$/.test(b)) return solid(1, 0, 0) || solid(-1, 0, 0) || /Door$/.test(at(1, 0, 0) || "") || /Door$/.test(at(-1, 0, 0) || "") ? [[0, 0, .4, 1, 1, .59]] : [[.4, 0, 0, .59, 1, 1]];
    if (/Ladder$|Button$/.test(b)) {
      const i = D4.findIndex(([dx, dz]) => solid(dx, 0, dz)), l = /Ladder/.test(b);
      if (i < 0 || (!l && solid(0, -1, 0))) return l ? [[0, 0, .9, 1, 1, 1]] : [[.32, 0, .38, .68, .12, .62]];
      const a = l ? 0 : .32, c = l ? 1 : .68, y0 = l ? 0 : .38, y1 = l ? 1 : .62, k = l ? .1 : .12;
      return [[[a, y0, 0, c, y1, k], [1 - k, y0, a, 1, y1, c], [a, y0, 1 - k, c, y1, 1], [0, y0, a, k, y1, c]][i]];
    }
    if (/Cake$/.test(b)) return [[.0625, 0, .0625, .9375, .5, .9375]];
    if (/Heavy Core/.test(b)) return [[.25, 0, .25, .75, .5, .75]];
    if (/Hopper$/.test(b)) return [[0, .625, 0, 1, 1, 1], [.25, .25, .25, .75, .625, .75], [.375, 0, .375, .625, .25, .625]];
    if (/Lectern/.test(b)) return [[0, 0, 0, 1, .125, 1], [.25, .125, .25, .75, .8, .75], [0, .8, 0, 1, 1, 1]];
    if (/Anvil$/.test(b)) return [[.125, 0, .125, .875, .25, .875], [.3, .25, .3, .7, .625, .7], [.19, .625, 0, .81, 1, 1]];
    if (/Stonecutter/.test(b)) return [[0, 0, 0, 1, .5625, 1]];
    if (t.flat) return [[0, 0, 0, 1, .0625, 1]];
    if (t.h || t.half) return [[0, 0, 0, 1, t.h || .5, 1]];
    if (t.post) return [[.375, 0, .375, .625, 1, .625]];
    return FULL;
  }
  // Stairs haben im Plan keine Richtung: hohe Seite dorthin, wo der Bau weiter nach oben geht
  function stairDir(at){
    let best = D4[0], bs = -1e9;
    D4.forEach(([x, z]) => {
      const f = at(x, 0, z), s = (at(x, 1, z) ? 4 : 0) + (f ? (/Stairs$/.test(f) ? 0 : 2) : 0) + (at(-x, -1, -z) ? 2 : 0) - (at(-x, 1, -z) ? 4 : 0) - (at(-x, 0, -z) ? 2 : 0);
      if (s > bs) { bs = s; best = [x, z]; }
    });
    return best;
  }

  /* ---------- Ansicht ---------- */
  class View {
    constructor(el){
      this.el = el; this.mode = "bis"; this.layer = 0; this.dirty = true; this.sel = null; this.dead = false;
      el.classList.add("v3");
      el.innerHTML = `<div class="v3c"><p class="v3load">3D lädt …</p></div>
        <div class="v3top"><div class="seg" role="group" aria-label="Was zeigen"><button type="button" data-m="bis" aria-pressed="true">Bis Schicht</button><button type="button" data-m="nur" aria-pressed="false">Nur Schicht</button><button type="button" data-m="alles" aria-pressed="false">Alles</button></div>
          <button type="button" class="v3b" data-a="voll" aria-label="Vollbild" title="Vollbild"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg></button></div>
        <div class="v3side"><button type="button" class="v3b" data-a="plus" aria-label="Näher ran" title="Näher ran">+</button><button type="button" class="v3b" data-a="minus" aria-label="Weiter weg" title="Weiter weg">−</button><button type="button" class="v3b" data-a="links" aria-label="Nach links drehen" title="Nach links drehen">↺</button><button type="button" class="v3b" data-a="rechts" aria-label="Nach rechts drehen" title="Nach rechts drehen">↻</button></div>
        <div class="v3views" role="group" aria-label="Blickwinkel"><button type="button" data-v="schraeg">Schräg</button><button type="button" data-v="vorne">Vorne</button><button type="button" data-v="seite">Seite</button><button type="button" data-v="oben">Oben</button></div>
        <div class="v3info" aria-live="polite" hidden></div>
        <button type="button" class="v3tap" hidden>Antippen, dann drehen und zoomen</button>
        <div class="v3bar"><button type="button" class="btn" data-a="runter" aria-label="Schicht runter">▼</button><input type="range" aria-label="Schicht"><button type="button" class="btn" data-a="hoch" aria-label="Schicht hoch">▲</button><span class="v3lay"></span></div>`;
      this.c = el.querySelector(".v3c"); this.info = el.querySelector(".v3info"); this.rng = el.querySelector(".v3bar input"); this.tap = el.querySelector(".v3tap");
      el.addEventListener("click", e => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.m) { this.mode = b.dataset.m; this.modeUi(); this.build(); }
        if (b.dataset.v) this.look(b.dataset.v);
        if (b === this.tap) this.aktiv(true);
        ({ plus: () => this.zoom(.75), minus: () => this.zoom(1.33), links: () => this.dreh(-1), rechts: () => this.dreh(1), voll: () => this.voll(!el.classList.contains("voll")), hoch: () => this.goto(this.layer + 1), runter: () => this.goto(this.layer - 1) })[b.dataset.a]?.();
      });
      this.rng.oninput = () => this.goto(+this.rng.value);
      this.onKey = e => {
        if (!el.classList.contains("voll")) return;
        if (e.key === "Escape") this.voll(false);
        else if (e.key === "ArrowUp" && e.target !== this.rng) { this.goto(this.layer + 1); e.preventDefault(); }
        else if (e.key === "ArrowDown" && e.target !== this.rng) { this.goto(this.layer - 1); e.preventDefault(); }
      };
      this.onDown = e => { if (!el.contains(e.target) && !el.classList.contains("voll")) this.aktiv(false); };
      document.addEventListener("keydown", this.onKey); document.addEventListener("pointerdown", this.onDown);
    }
    modeUi(){ this.el.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === this.mode)); }
    goto(l){ const M = this.M; l = Math.max(M.lo ?? 0, Math.min(l, M.hi ?? M.E.length - 1)); if (this.mode === "alles") { this.mode = "bis"; this.modeUi(); } M.onLayer ? M.onLayer(l) : this.show({ ...M, layer: l }); }
    async init(){
      const T = this.T = await lib(); if (this.dead) return;
      const r = this.r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      r.outputColorSpace = T.SRGBColorSpace; r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      this.c.replaceChildren(r.domElement); r.domElement.setAttribute("role", "img"); r.domElement.setAttribute("aria-label", "3D-Modell, mit der Maus oder dem Finger drehbar");
      this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(32, 1, .1, 4000);
      const o = this.o = new T.OrbitControls(this.cam, r.domElement);
      o.enableDamping = true; o.dampingFactor = .14; o.zoomToCursor = true; o.addEventListener("change", () => this.dirty = true);
      this.touch = matchMedia("(pointer: coarse)").matches; this.aktiv(false);
      // Mausrad zoomt erst nach einem Klick ins Modell, sonst bliebe man beim Scrollen hängen
      let d = null; const cv = r.domElement;
      cv.addEventListener("pointerdown", e => { d = [e.clientX, e.clientY]; if (e.pointerType !== "touch") this.aktiv(true); this.info.hidden = true; });
      cv.addEventListener("pointerup", e => { if (d && Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 6) this.pick(e, true); d = null; });
      let raf = 0; cv.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || e.buttons || raf) return; raf = requestAnimationFrame(() => { raf = 0; this.pick(e, false); }); });
      cv.addEventListener("pointerleave", () => { if (!this.sel) this.info.hidden = true; if (this.box) { this.box.visible = !!this.sel; this.dirty = true; } });
      const size = () => { const w = this.c.clientWidth, h = this.c.clientHeight; if (!w || !h) return; r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.dirty = true; };
      this.ro = new ResizeObserver(size); this.ro.observe(this.c); size();
      const loop = () => { if (this.dead) return; if (!this.el.isConnected) return this.stop(); if (o.update()) this.dirty = true; if (this.dirty) { this.dirty = false; r.render(this.scene, this.cam); } requestAnimationFrame(loop); };
      loop();
    }
    aktiv(on){
      if (!this.o) return; const voll = this.el.classList.contains("voll"); on = on || voll;
      this.o.enableZoom = on; this.o.enabled = on || !this.touch; this.r.domElement.style.touchAction = this.touch && !on ? "auto" : "none"; this.tap.hidden = on || !this.touch;
    }
    voll(on){
      this.el.classList.toggle("voll", on); document.documentElement.classList.toggle("v3voll", on); this.aktiv(on);
      const b = this.el.querySelector("[data-a=voll]"); b.setAttribute("aria-label", on ? "Vollbild schließen" : "Vollbild"); b.title = on ? "Schließen (Esc)" : "Vollbild";
      b.focus({ preventScroll: true });
    }
    show(M){
      const neu = !this.M || M.E !== this.M.E; this.M = M; this.layer = M.layer;
      this.rng.min = M.lo ?? 0; this.rng.max = M.hi ?? M.E.length - 1; this.rng.value = M.layer; this.el.querySelector(".v3lay").textContent = `Schicht ${M.layer + 1} von ${M.E.length}`;
      if (!this.r) return;
      this.sel = null; this.info.hidden = true;
      if (neu) this.model();
      this.build(); if (neu) this.look("schraeg");
    }
    // Raster einlesen, Texturen zu einem Atlas packen
    model(){
      const T = this.T, { E, leg } = this.M, H = E.length, D = E[0].raster.length, W = E[0].raster[0].length;
      this.dim = [W, H, D]; const G = this.G = new Array(W * H * D); let b0 = [1e9, 1e9, 1e9], b1 = [-1, -1, -1];
      E.forEach((e, y) => e.raster.forEach((row, z) => { for (let x = 0; x < W; x++) { const l = leg[row[x]]; if (!l) continue; G[(y * D + z) * W + x] = l; if (!l.umgebung) { b0 = [Math.min(b0[0], x), Math.min(b0[1], y), Math.min(b0[2], z)]; b1 = [Math.max(b1[0], x + 1), Math.max(b1[1], y + 1), Math.max(b1[2], z + 1)]; } } }));
      if (b1[0] < 0) { b0 = [0, 0, 0]; b1 = [W, H, D]; }
      this.b = [b0, b1];
      const tiles = new Map(), add = c => c && !tiles.has(c) && tiles.set(c, tiles.size);
      this.tx = {}; Object.values(leg).forEach(l => { const t = window.HB.tex(l.block); this.tx[l.block] = t; [t.top, t.side, t.front, t.back].forEach(add); });
      const n = Math.ceil(Math.sqrt(tiles.size)), cv = document.createElement("canvas"); cv.width = cv.height = n * 64; const g = cv.getContext("2d"); g.imageSmoothingEnabled = false;
      tiles.forEach((i, c) => { const x = i % n * 64, y = Math.floor(i / n) * 64, s = c.width; g.drawImage(c, x, y, 64, 64); g.clearRect(x + 16, y, 32, 64); g.clearRect(x, y + 16, 64, 32);
        g.drawImage(c, 0, 0, s, 1, x + 16, y, 32, 16); g.drawImage(c, 0, s - 1, s, 1, x + 16, y + 48, 32, 16); g.drawImage(c, 0, 0, 1, s, x, y + 16, 16, 32); g.drawImage(c, s - 1, 0, 1, s, x + 48, y + 16, 16, 32); g.drawImage(c, x + 16, y + 16, 32, 32); });
      this.uv = c => { const i = tiles.get(c); return [(i % n + .25) / n, (Math.floor(i / n) + .25) / n, .5 / n]; };
      this.map?.dispose(); const m = this.map = new T.CanvasTexture(cv); m.flipY = false; m.colorSpace = T.SRGBColorSpace; m.magFilter = T.NearestFilter; m.minFilter = T.LinearMipmapLinearFilter; m.anisotropy = 4;
      this.floor();
    }
    // Raster am Boden mit Himmelsrichtungen
    floor(){
      const T = this.T, [a, b] = this.b, y = a[1] - .01, x0 = a[0] - 2, x1 = b[0] + 2, z0 = a[2] - 2, z1 = b[2] + 2, p = [];
      for (let x = x0; x <= x1; x++) p.push(x, y, z0, x, y, z1); for (let z = z0; z <= z1; z++) p.push(x0, y, z, x1, y, z);
      if (this.fl) { this.scene.remove(this.fl); this.frei(this.fl); }
      const f = this.fl = new T.Group(), g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
      f.add(new T.LineSegments(g, new T.LineBasicMaterial({ color: "#8d8782", transparent: true, opacity: .28 })));
      const s = Math.max(1.6, Math.min(5, Math.max(x1 - x0, z1 - z0) * .07));
      [["N", (x0 + x1) / 2, z0 - s * .7], ["S", (x0 + x1) / 2, z1 + s * .7], ["O", x1 + s * .7, (z0 + z1) / 2], ["W", x0 - s * .7, (z0 + z1) / 2]].forEach(([t, x, z]) => {
        const c = document.createElement("canvas"); c.width = c.height = 64; const q = c.getContext("2d"); q.font = "700 46px 'Noto Sans',sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillStyle = t === "N" ? "#e0a100" : "#97918c"; q.fillText(t, 32, 35);
        const m = new T.CanvasTexture(c); m.colorSpace = T.SRGBColorSpace; const sp = new T.Sprite(new T.SpriteMaterial({ map: m, transparent: true })); sp.position.set(x, y + .3, z); sp.scale.set(s, s, 1); f.add(sp);
      });
      this.scene.add(f);
      if (!this.box) { this.box = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.03, 1.03, 1.03)), new T.LineBasicMaterial({ color: "#ffc42b" })); this.box.visible = false; this.scene.add(this.box); }
    }
    frei(o){ o.traverse(m => { m.geometry?.dispose(); if (m.material) { if (m.material.map && m.material.map !== this.map) m.material.map.dispose(); m.material.dispose(); } }); }
    build(){
      if (!this.r || !this.G) return;
      const T = this.T, [W, H, D] = this.dim, G = this.G, alles = this.mode === "alles", y1 = alles ? H - 1 : this.layer, y0 = this.mode === "nur" ? this.layer : 0;
      const cell = (x, y, z) => x < 0 || z < 0 || x >= W || z >= D || y < y0 || y > y1 ? undefined : G[(y * D + z) * W + x];
      const full = l => l && !thin(l.block) && !(t => t.plant || t.flat || t.half || t.h || t.post || (t.alpha ?? 1) < 1)(this.tx[l.block]) && !l.wachstum && !l.umgebung;
      const mk = () => ({ p: [], u: [], c: [], i: [], o: [] }), S = mk(), A = mk();
      const quad = (B, C, UV, k, al, own) => { const v = B.p.length / 3; for (let j = 0; j < 4; j++) { B.p.push(...C[j]); B.u.push(...UV[j]); const q = Math.pow(Array.isArray(k) ? k[j] : k, 2.2); B.c.push(q, q, q, al); }
        if (Array.isArray(k) && k[0] + k[2] < k[1] + k[3]) B.i.push(v, v + 3, v + 1, v + 1, v + 3, v + 2); else B.i.push(v, v + 3, v + 2, v, v + 2, v + 1); B.o.push(own); };
      for (let y = y0; y <= y1; y++) for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) {
        const l = cell(x, y, z); if (!l) continue;
        const b = l.block, t = this.tx[b], own = (y * D + z) * W + x, al = l.umgebung ? .16 : l.wachstum ? .7 : /Glass$/.test(b) ? .42 : t.alpha ?? 1;
        const durch = l.umgebung || l.wachstum || (al < 1 && !/Bars/.test(b)), Q = durch ? A : S, alpha = durch ? al : 1, dim = this.mode === "bis" && y < y1 && y1 < (this.M.hi ?? H - 1) ? .74 : 1;
        if (t.plant && !/Lantern$|Candle$/.test(b)) {
          const [u, v, s] = this.uv(t.side), UV = [[u, v], [u + s, v], [u + s, v + s], [u, v + s]];
          [[[0, 0], [1, 1]], [[1, 0], [0, 1]]].forEach(([a, c]) => { const C = [[x + a[0], y + 1, z + a[1]], [x + c[0], y + 1, z + c[1]], [x + c[0], y, z + c[1]], [x + a[0], y, z + a[1]]]; quad(Q, C, UV, dim, alpha, own); quad(Q, [C[1], C[0], C[3], C[2]], [UV[1], UV[0], UV[3], UV[2]], dim, alpha, own); });
          continue;
        }
        const at = (dx, dy, dz) => cell(x + dx, y + dy, z + dz)?.block, bx = boxes(b, t, at, l.dir), voll = bx === FULL, d = l.dir ? DIR[l.dir] : null;
        for (const q of bx) for (const f of SIDES) {
          const n = f.n, ax = n[0] ? 0 : n[1] ? 1 : 2, rand = n[ax] > 0 ? q[ax + 3] === 1 : q[ax] === 0;
          if (rand) { const nb = cell(x + n[0], y + n[1], z + n[2]); if (nb && (full(nb) || (voll && nb.block === b && durch))) continue; }
          const dot = d ? n[0] * d[0] + n[2] * d[1] : 0, img = dot === 1 && t.front ? t.front : dot === -1 && t.back ? t.back : n[1] ? t.top : t.side;
          let C = f.c([q[0], q[1], q[2]], [q[3], q[4], q[5]]); let L = C.map(f.uv);
          if (d && t.rotIcon && !dot) { let r = 0, bv = -9; for (let k = 0; k < 4; k++) { const m = [0, 2].map(a => C[k][a] + C[(k + 1) % 4][a]), v = m[0] * d[0] + m[1] * d[1]; if (v > bv) { bv = v; r = k; } } L = L.map((_, k) => [[0, 0], [1, 0], [1, 1], [0, 1]][(k - r + 4) % 4]); }
          const [u, v, s] = this.uv(img), UV = L.map(([a, c]) => [u + a * s, v + c * s]);
          let k = f.sh * dim;
          if (voll && !durch) { // Weiche Schatten in den Ecken, damit man Kanten erkennt
            const [i, j] = [0, 1, 2].filter(a => a !== ax);
            k = C.map(p => { const e1 = [...n], e2 = [...n], e3 = [...n]; const si = p[i] ? 1 : -1, sj = p[j] ? 1 : -1; e1[i] += si; e2[j] += sj; e3[i] += si; e3[j] += sj; const o = e => full(cell(x + e[0], y + e[1], z + e[2])) ? 1 : 0, a = o(e1), c = o(e2), w = a && c ? 3 : a + c + o(e3); return f.sh * dim * (1 - w * .13); });
          }
          quad(Q, C.map(p => [p[0] + x, p[1] + y, p[2] + z]), UV, k, alpha, own);
        }
      }
      if (this.g) { this.scene.remove(this.g); this.frei(this.g); }
      const grp = this.g = new T.Group();
      [S, A].forEach((B, i) => { if (!B.i.length) return; const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(B.p, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(B.u, 2)); g.setAttribute("color", new T.Float32BufferAttribute(B.c, 4)); g.setIndex(B.i);
        const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: this.map, vertexColors: true, transparent: !!i, depthWrite: !i, alphaTest: i ? 0 : .4 })); m.userData.o = B.o; grp.add(m); });
      this.scene.add(grp); this.box.visible = false; this.dirty = true;
    }
    pick(e, klick){
      if (!this.g) return;
      const T = this.T, r = this.r.domElement.getBoundingClientRect(), R = this.ray = this.ray || new T.Raycaster(), [W, , D] = this.dim;
      R.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), this.cam);
      const h = R.intersectObjects(this.g.children, false)[0];
      if (!h) { if (klick) this.sel = null; if (!this.sel) { this.info.hidden = true; this.box.visible = false; this.dirty = true; } return; }
      const o = h.object.userData.o[h.faceIndex >> 1], x = o % W, z = Math.floor(o / W) % D, y = Math.floor(o / W / D), l = this.G[o];
      if (klick) this.sel = o; else if (this.sel != null) return;
      this.box.position.set(x + .5, y + .5, z + .5); this.box.visible = true; this.dirty = true;
      const st = /Stairs$/.test(l.block) && !l.dir ? " · Richtung geschätzt" : "";
      this.info.innerHTML = `<i style="background-image:url(${window.HB.icon(l.block)})"></i><span><strong>${window.HB.esc(l.block)}</strong><small>Schicht ${y + 1} · Spalte ${x + 1} · Reihe ${z + 1}${st}</small></span>`; this.info.hidden = false;
    }
    fit(dir){
      const T = this.T, [a, b] = this.b, c = new T.Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), v = new T.Vector3(...dir).normalize();
      const up = new T.Vector3(0, 1, 0), rx = new T.Vector3().crossVectors(up, v).normalize(), ry = new T.Vector3().crossVectors(v, rx), tv = Math.tan(this.cam.fov * Math.PI / 360), th = tv * this.cam.aspect; let dist = 0;
      for (const x of [a[0], b[0]]) for (const y of [a[1], b[1]]) for (const z of [a[2], b[2]]) { const p = new T.Vector3(x, y, z).sub(c), t = p.dot(v); dist = Math.max(dist, t + Math.abs(p.dot(rx)) / th, t + Math.abs(p.dot(ry)) / tv); }
      dist *= 1.12; this.o.target.copy(c); this.cam.position.copy(c).addScaledVector(v, dist); this.o.minDistance = 2; this.o.maxDistance = dist * 4; this.cam.near = Math.max(.1, dist / 500); this.cam.far = dist * 12; this.cam.updateProjectionMatrix(); this.o.update(); this.dirty = true;
    }
    look(v){ if (this.r && this.b) this.fit({ schraeg: [.75, .62, 1], vorne: [0, .12, 1], seite: [1, .12, 0], oben: [0, 1, .001] }[v]); }
    zoom(f){ if (!this.r) return; const o = this.o, v = this.cam.position.clone().sub(o.target), l = Math.max(o.minDistance, Math.min(o.maxDistance, v.length() * f)); this.cam.position.copy(o.target).add(v.setLength(l)); this.dirty = true; }
    dreh(s){ if (!this.r) return; const o = this.o, v = this.cam.position.clone().sub(o.target), a = s * Math.PI / 4, x = v.x * Math.cos(a) - v.z * Math.sin(a), z = v.x * Math.sin(a) + v.z * Math.cos(a); v.x = x; v.z = z; this.cam.position.copy(o.target).add(v); this.dirty = true; }
    stop(){
      if (this.dead) return; this.dead = true; document.documentElement.classList.remove("v3voll");
      document.removeEventListener("keydown", this.onKey); document.removeEventListener("pointerdown", this.onDown);
      if (this.r) { this.ro.disconnect(); this.o.dispose(); this.frei(this.scene); this.map?.dispose(); this.r.dispose(); this.r.forceContextLoss(); }
    }
  }

  // Ersatz ohne WebGL: feste Schrägansicht mit Dreh-Knopf
  function einfach(el, M){
    if (!el._cv) { el.classList.add("v3", "einfach"); el.innerHTML = `<button type="button" class="btn sm">Drehen ↻</button><canvas role="img" aria-label="3D-Ansicht"></canvas>`; el._cv = el.querySelector("canvas"); el._t = 0; el.querySelector("button").onclick = () => { el._t = (el._t + 1) % 4; einfach(el, el._M); }; }
    el._M = M; window.HB.drawIso(el._cv, { E: M.E, leg: M.leg, layer: M.layer, turn: el._t, cull: true });
  }
  function show(el, M){
    if (typeof el === "string") el = document.getElementById(el); if (!el) return;
    if (el._cv || !webgl()) return einfach(el, M);
    if (!el._v) { const v = el._v = new View(el); v.show(M); v.init().then(() => { if (v.dead) return; const m = v.M; v.M = null; v.show(m); }).catch(e => { console.error(e); const m = v.M || M; v.stop(); el._v = null; einfach(el, m); }); return; }
    el._v.show(M);
  }
  return { show, lib, script, webgl };
})();
