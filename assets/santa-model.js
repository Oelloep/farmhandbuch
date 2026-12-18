/* Weihnachtsmann-Kuppel: rechnet das ganze Bauprojekt als Blockmodell.
   Nachempfunden der Serie "Weihnachtsmann & Co. KG" nach Screenshots, keine Originalmaße bekannt.
   Koordinaten: x nach Osten, z nach Süden, y nach oben. y = 0 ist der Boden (Orange Concrete).
   Jedes Teil wird erst für sich gebaut (Vorderseite = Süden) und dann in die Kuppel gesetzt. */
(function (root) {
  class Model {
    constructor(){ this.m = new Map(); }
    key(x, y, z){ return x + "," + y + "," + z; }
    set(x, y, z, b){ if (b) this.m.set(this.key(x, y, z), b); else this.m.delete(this.key(x, y, z)); }
    get(x, y, z){ return this.m.get(this.key(x, y, z)); }
    each(fn){ for (const [k, b] of this.m) { const [x, y, z] = k.split(",").map(Number); fn(x, y, z, b); } }
    bounds(){
      let a = [1e9, 1e9, 1e9], c = [-1e9, -1e9, -1e9];
      this.each((x, y, z) => { a = [Math.min(a[0], x), Math.min(a[1], y), Math.min(a[2], z)]; c = [Math.max(c[0], x), Math.max(c[1], y), Math.max(c[2], z)]; });
      return { x0: a[0], y0: a[1], z0: a[2], x1: c[0], y1: c[1], z1: c[2] };
    }
    // Teil einsetzen: um k×90° im Uhrzeigersinn drehen (von oben), dann verschieben
    put(part, dx, dy, dz, k = 0){
      part.each((x, y, z, b) => { let X = x, Z = z; for (let i = 0; i < k; i++) [X, Z] = [-Z, X]; this.set(X + dx, y + dy, Z + dz, b); });
      return this;
    }
    count(){ const c = {}; this.each((x, y, z, b) => c[b] = (c[b] || 0) + 1); return c; }
    // Ebenen als Raster [y][z][x] (Blockname oder null), dazu Ursprung
    layers(){
      const B = this.bounds(), W = B.x1 - B.x0 + 1, D = B.z1 - B.z0 + 1, L = [];
      for (let y = B.y0; y <= B.y1; y++) L.push(Array.from({ length: D }, () => Array(W).fill(null)));
      this.each((x, y, z, b) => L[y - B.y0][z - B.z0][x - B.x0] = b);
      return { L, B, W, D };
    }
  }

  // ---------- Hilfen ----------
  const norm = v => { const l = Math.hypot(...v); return v.map(a => a / l); };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // Einheitsvektor aus Azimut (0 = Osten, π/2 = Süden) und Höhenwinkel
  const sph = (az, el) => [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)];
  // Winkelabstand eines Punkts (Einheitsvektor) zum Großkreisbogen A–B
  function arcDist(p, A, B){
    const n = norm(cross(A, B)), s = dot(p, n), q = norm(p.map((v, i) => v - s * n[i]));
    const ab = Math.acos(Math.min(1, dot(A, B))), aq = Math.acos(Math.min(1, dot(A, q))), qb = Math.acos(Math.min(1, dot(q, B)));
    if (Math.abs(aq + qb - ab) < 1e-6) return Math.abs(Math.asin(Math.max(-1, Math.min(1, s))));
    return Math.min(Math.acos(Math.min(1, dot(p, A))), Math.acos(Math.min(1, dot(p, B))));
  }
  let seed = 1;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  // ---------- Kuppelhülle mit Rahmenmuster ----------
  // Rahmen außen blaugrau (Light Blue Terracotta), innen lila (Purpur Block) wie in der Serie
  function dome(o){
    const d = o.d, R = d / 2, c = (d - 1) / 2, M = new Model(), n = o.felder;
    const In = (x, y, z) => { const px = x - c, pz = z - c, py = y - 0.5; return py >= 0 && (px * px + pz * pz + py * py) <= R * R; };
    // Kappe: ab Schicht kappeAb läuft die Kuppel nicht als Kugel aus (wäre oben eine flache Scheibe),
    // sondern schrumpft Schicht für Schicht nach o.kappe (Radius je Schicht). Darunter bleibt alles Kugel.
    const K = o.kappe || [], ya = o.kappeAb, yTop = K.length ? ya + K.length - 1 : Math.ceil(R) + 1;
    const InK = (x, y, z) => { const px = x - c, pz = z - c, r = K[y - ya]; return r !== undefined && px * px + pz * pz <= r * r; };
    const shell = [];
    for (let y = 1; y <= yTop; y++) for (let z = 0; z < d; z++) for (let x = 0; x < d; x++) {
      const kap = K.length && y >= ya, inside = kap ? InK : In;
      if (!inside(x, y, z)) continue;
      const out = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]].some(([a, b, e]) => !inside(x + a, y + b, z + e));
      if (out) shell.push([x, y, z]);
    }
    // Muster in Winkeln. Süden (az = π/2) ist die Eingangsseite, dort steht ein Sechseck-Fenster.
    const step = 2 * Math.PI / n, elBand = o.band, elTop = o.zackenOben, w = o.linie / R;
    const rad = Math.PI / 180;
    const lines = [];
    for (let i = 0; i < n; i++) {
      const a0 = Math.PI / 2 + i * step;
      // Zacken (V): oben an den Feldgrenzen, Spitze unten auf dem Band in der Feldmitte
      lines.push([sph(a0 - step / 2, elTop), sph(a0, elBand)], [sph(a0, elBand), sph(a0 + step / 2, elTop)]);
      // Sechseck-Fenster unter dem Band, in der Feldmitte, hochkant
      const hw = step * 0.26, e0 = 3 * rad, e1 = elBand - 5 * rad, em1 = e0 + (e1 - e0) * 0.3, em2 = e0 + (e1 - e0) * 0.7;
      const P = [sph(a0, e0), sph(a0 + hw, em1), sph(a0 + hw, em2), sph(a0, e1), sph(a0 - hw, em2), sph(a0 - hw, em1)];
      P.forEach((p, k) => lines.push([p, P[(k + 1) % 6]]));
    }
    const dots = [];
    for (let i = 0; i < n; i++) dots.push(sph(Math.PI / 2 + i * step + step / 2, (elBand + elTop) / 2 - 3 * rad));
    const frame = new Set();
    const rippen = [];
    for (let i = 0; i < n; i++) rippen.push(Math.PI / 2 + i * step + step / 2); // Feldgrenzen, dort enden unten die Zacken
    let kRip = null;
    for (const [x, y, z] of shell) {
      if (K.length && y >= ya) {
        // Kappe: 8 Rippen (Rahmen) laufen von den Zackenspitzen zur Mitte, oben ein Schlussstein aus Rahmen
        const px = x - c, pz = z - c, rh = Math.hypot(px, pz), az = Math.atan2(pz, px);
        // Rippen laufen genau auf der Linie von den dunklen Blöcken der letzten Kugelschicht zur Mitte, damit sie ohne Versatz anschließen
        if (!kRip) { kRip = []; for (const k of frame) { const [fx, fy, fz] = k.split(",").map(Number); if (fy === ya - 1) kRip.push(norm([fx - c, 0, fz - c])); } }
        const rip = rh > 3 && kRip.some(v => px * v[0] + pz * v[2] > 0 && Math.abs(px * v[2] - pz * v[0]) < o.linie);
        const f = rh <= o.schluss || rip;
        M.set(x, y, z, f ? "Light Blue Terracotta" : "White Stained Glass");
        if (f) frame.add(M.key(x, y, z));
        continue;
      }
      const p = norm([x - c, y - 0.5, z - c]), el = Math.asin(p[1]);
      let f = Math.abs(el - elBand) * R < o.linie * 1.0;
      if (!f && el < elTop + 2 * rad) f = lines.some(([A, B]) => arcDist(p, A, B) < w);
      if (!f) f = dots.some(q => Math.acos(Math.min(1, dot(p, q))) * R < o.punkt);
      M.set(x, y, z, f ? "Light Blue Terracotta" : "White Stained Glass");
      if (f) frame.add(M.key(x, y, z));
    }
    // Übergang: in der letzten Kugelschicht die Glasblöcke auf der Rippenlinie dunkel machen, sonst klafft zwischen Zacke und Rippe eine Lücke
    if (K.length && kRip) M.each((x, y, z, b) => {
      if (y !== ya - 1 || b !== "White Stained Glass") return;
      const px = x - c, pz = z - c;
      if (kRip.some(v => px * v[0] + pz * v[2] > 0 && Math.abs(px * v[2] - pz * v[0]) < 0.5)) M.set(x, y, z, "Light Blue Terracotta"); // 8 Blöcke, ohne Purpur dahinter
    });
    // Innenrahmen: direkt innen hinter jedem Rahmenblock ein Purpur Block
    if (o.innenLila) for (const k of frame) {
      const [x, y, z] = k.split(",").map(Number);
      if (K.length && y >= ya) {
        // in der Kappe waagerecht nach innen, damit die fertigen Schichten darunter unverändert bleiben
        const px = x - c, pz = z - c, rh = Math.hypot(px, pz); if (rh < 1) continue;
        const X = Math.round(x - px / rh), Z = Math.round(z - pz / rh);
        if (InK(X, y, Z) && !M.get(X, y, Z)) M.set(X, y, Z, "Purpur Block");
        continue;
      }
      const p = norm([x - c, y - 0.5, z - c]);
      const X = Math.round(x - p[0]), Y = Math.round(y - p[1]), Z = Math.round(z - p[2]);
      if (Y >= 1 && !M.get(X, Y, Z)) M.set(X, Y, Z, "Purpur Block");
    }
    // Schneehaube: eine Lage Snow Block außen auf der Hülle, Rand wellig
    if (o.schnee) {
      const R2 = R + 1;
      for (let y = 1; y <= Math.ceil(R2) + 1; y++) for (let z = -1; z <= d; z++) for (let x = -1; x <= d; x++) {
        const px = x - c, pz = z - c, py = y - 0.5;
        if (py < 0 || px * px + pz * pz + py * py > R2 * R2 || In(x, y, z) || M.get(x, y, z)) continue;
        const p = norm([px, py, pz]), el = Math.asin(p[1]), az = Math.atan2(p[2], p[0]);
        const edge = o.schneeAb + 4 * rad * Math.sin(az * n * 0.5 + 1) + 2 * rad * Math.sin(az * 7);
        if (el >= edge) M.set(x, y, z, "Snow Block");
      }
    }
    // Eingang im Süden: 3 breit, 4 hoch freilassen
    for (let y = 1; y <= 4; y++) for (let x = c - 1; x <= c + 1; x++) for (let z = Math.floor(c); z <= d; z++) {
      const b = M.get(x, y, z); if (b && b !== "Orange Concrete") M.set(x, y, z, null);
    }
    return { M, c };
  }

  // ---------- Boden mit Sternwaage ----------
  function floor(o){
    const d = o.d, R = d / 2, c = (d - 1) / 2, M = new Model();
    for (let z = 0; z < d; z++) for (let x = 0; x < d; x++) {
      const px = x - c, pz = z - c; if (px * px + pz * pz > R * R) continue;
      const r = Math.hypot(px, pz), a = Math.atan2(pz, px);
      const spike = 1 - Math.abs(((a / (2 * Math.PI / 12)) % 1 + 1) % 1 * 2 - 1); // 0..1 Zacken, 12 Strahlen
      let b = "Orange Concrete";
      if (r <= 2.6) b = "Ochre Froglight";
      else if (r <= 3.4 + spike * 2.4) b = "Red Concrete";
      // Bodenlichter in zwei Ringen gegen Monster-Spawns, Farben wie Lichterkette
      if (b === "Orange Concrete") for (const [rr, n] of [[0.5, 8], [0.8, 14]]) {
        const k = Math.round(((a + Math.PI) / (2 * Math.PI)) * n) % n, ak = k / n * 2 * Math.PI - Math.PI;
        if (Math.abs(r - rr * R) < 0.5 && Math.abs(Math.atan2(Math.sin(a - ak), Math.cos(a - ak))) * r < 0.5) b = ["Ochre Froglight", "Pearlescent Froglight", "Verdant Froglight"][k % 3];
      }
      M.set(x, 0, z, b);
    }
    M.set(c, 1, c, "Heavy Core");
    return M;
  }

  // ---------- Spielzeugmaschine (gelbes Haus mit Tannen-Muster) ----------
  function maschine(turmTop = 21){
    const M = new Model(), W = 9, D = 7, Y = "Yellow Concrete", O = "Orange Concrete", G = "Green Terracotta";
    for (let y = 1; y <= 8; y++) for (let z = 0; z < D; z++) for (let x = 0; x < W; x++)
      if (x === 0 || x === W - 1 || z === 0 || z === D - 1) M.set(x, y, z, Y);
    for (let z = 1; z < D - 1; z++) for (let x = 1; x < W - 1; x++) M.set(x, 0, z, Y); // Innenboden (ersetzt Orange)
    // Tür mit Rundbogen, oranger Rahmen
    for (let y = 1; y <= 3; y++) for (let x = 3; x <= 5; x++) M.set(x, y, D - 1, null);
    M.set(4, 4, D - 1, null);
    [[2, 1], [2, 2], [2, 3], [2, 4], [6, 1], [6, 2], [6, 3], [6, 4], [3, 4], [5, 4], [3, 5], [4, 5], [5, 5]].forEach(([x, y]) => M.set(x, y, D - 1, O));
    for (let x = 3; x <= 5; x++) M.set(x, 1, D, "Yellow Concrete Slab"); // Stufe
    M.set(1, 2, D, "Lever");
    // Zwei ovale Fenster oben
    [2, 6].forEach(x => { M.set(x, 6, D - 1, "Light Gray Stained Glass"); M.set(x, 7, D - 1, "Light Gray Stained Glass"); });
    // Tannen-Muster: Seiten 5 breit, 6 hoch; Rückwand eine Tanne
    const tree = ["..#..", ".###.", "..#..", ".###.", "#####", "..#.."]; // von oben nach unten
    const stamp = (fixed, along, at, side) => tree.forEach((row, i) => [...row].forEach((ch, k) => {
      if (ch !== "#") return; const y = 7 - i, p = at + k;
      if (along === "z") M.set(fixed, y, p, G); else M.set(p, y, fixed, G);
    }));
    stamp(0, "z", 1); stamp(W - 1, "z", 1); stamp(0, "x", 2);
    // Gesims
    for (let z = -1; z <= D; z++) for (let x = -1; x <= W; x++) if (x < 0 || x >= W || z < 0 || z >= D) M.set(x, 8, z, O);
    for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) M.set(x, 9, z, O);
    // Satteldach, First von Nord nach Süd, Giebel vorne und hinten
    for (let i = 0; i < 4; i++) for (let z = 0; z < D; z++) {
      const y = 10 + i;
      M.set(i, y, z, "Orange Concrete Stairs"); M.set(W - 1 - i, y, z, "Orange Concrete Stairs");
      for (let x = i + 1; x < W - 1 - i; x++) if (z === 0 || z === D - 1) M.set(x, y, z, Y);
    }
    for (let z = 0; z < D; z++) M.set(4, 14, z, O);
    // Aufsatz (Turm) 3×3 mit Tanne vorne
    for (let y = 14; y <= turmTop; y++) for (let z = 2; z <= 4; z++) for (let x = 3; x <= 5; x++) M.set(x, y, z, y === turmTop ? O : Y);
    if (turmTop >= 20) [[4, 19], [4, 18], [3, 17], [4, 17], [5, 17], [4, 16]].forEach(([x, y]) => M.set(x, y, 4, G));
    // Seitenkasten mit drei Löchern (Hopper) im Westen
    for (let z = 3; z <= 5; z++) for (let x = -3; x <= -1; x++) M.set(x, 1, z, O);
    for (let x = -3; x <= -1; x++) { M.set(x, 2, 3, O); M.set(x, 2, 4, "Hopper"); M.set(x, 2, 5, O); }
    return M;
  }

  // ---------- Computer-Platz (rosa Rundbildschirm) ----------
  function computer(){
    const M = new Model(), P = "Pink Concrete";
    [[0, 0], [4, 0], [0, 1], [4, 1]].forEach(([x, z]) => M.set(x, 1, z, "Birch Fence"));
    for (let z = 0; z <= 1; z++) for (let x = 0; x <= 4; x++) M.set(x, 2, z, "Birch Planks");
    for (let x = 1; x <= 3; x++) M.set(x, 3, 1, "Pink Concrete Slab"); // Tastatur
    M.set(2, 3, 0, P); // Fuß
    const ring = [".###.", "#ggg#", "#ggg#", "#ggg#", ".###."];
    ring.forEach((row, i) => [...row].forEach((ch, k) => { if (ch !== ".") M.set(k, 8 - i, 0, ch === "#" ? P : "Light Blue Stained Glass"); }));
    M.set(2, 1, 3, "Light Gray Concrete Slab"); // Hocker, Cushion obendrauf
    return M;
  }

  // ---------- Werkbank (hellblau, mit Bauplan) ----------
  function werkbank(){
    const M = new Model(), B = "Light Blue Concrete";
    for (let x = 0; x <= 3; x++) for (let z = 0; z <= 1; z++) { M.set(x, 1, z, B); M.set(x, 2, z, B); }
    for (let x = 1; x <= 3; x++) for (let z = 0; z <= 1; z++) M.set(x, 3, z, "White Carpet");
    M.set(-1, 1, 0, "Light Blue Concrete Stairs"); M.set(-1, 1, 1, "Light Blue Concrete Stairs"); // Zackenkante
    M.set(2, 1, 3, "Light Gray Concrete Slab");
    return M;
  }

  // ---------- Packstation: Regal mit Spielzeug + Papierrolle ----------
  function packstation(){
    const M = new Model();
    for (let y = 1; y <= 4; y++) for (let x = 0; x <= 2; x++) M.set(x, y, 0, "Spruce Shelf");
    [[4, 1, 0], [5, 1, 0], [6, 1, 0], [5, 2, 0]].forEach(([x, y, z]) => M.set(x, y, z, "Red Concrete")); // roter Tannen-Ständer
    for (let x = 4; x <= 6; x++) M.set(x, 3, 0, "White Wool"); // Papierrolle
    return M;
  }

  // ---------- Geschmückte Tanne ----------
  function tanne(H, deko = true){
    const M = new Model(), Rm = Math.max(3, Math.round(H * 0.3));
    for (let y = 1; y <= H - 1; y++) M.set(0, y, 0, "Spruce Log");
    const surf = [];
    for (let y = 3; y <= H; y++) {
      const t = (y - 3) / (H - 3), tier = ((y - 3) % 4) / 4;
      const r = Math.max(0.6, (1 - t) * Rm * (0.75 + 0.35 * (1 - tier)));
      for (let z = -Rm - 1; z <= Rm + 1; z++) for (let x = -Rm - 1; x <= Rm + 1; x++) {
        const q = Math.hypot(x, z); if (q > r) continue;
        if (!(x === 0 && z === 0 && y < H)) M.set(x, y, z, "Spruce Leaves");
        if (q > r - 1) surf.push([x, y, z, Math.atan2(z, x)]);
      }
    }
    // Zwei Girlanden als Spirale (gelb und rot), Kugeln verteilt
    const pitch = 5;
    seed = H * 97 + 13;
    if (deko) for (const [x, y, z, a] of surf) {
      const s = ((y - (a / (2 * Math.PI)) * pitch) % pitch + pitch) % pitch;
      if (s < 0.9) M.set(x, y, z, "Yellow Wool");
      else if (Math.abs(s - pitch / 2) < 0.45) M.set(x, y, z, "Red Wool");
      else if (rnd() < 0.08) M.set(x, y, z, ["Red Concrete", "Purple Concrete", "Light Blue Concrete"][Math.floor(rnd() * 3)]);
    }
    if (deko) M.set(0, H + 1, 0, "Block of Gold");
    return M;
  }

  // ---------- Geschenk 3×3, Schleife als Kreuz ----------
  function geschenk(body, band, h = 2){
    const M = new Model();
    for (let y = 1; y <= h; y++) for (let z = 0; z < 3; z++) for (let x = 0; x < 3; x++) M.set(x, y, z, x === 1 || z === 1 ? band : body);
    M.set(1, h + 1, 1, band.replace("Wool", "Carpet").replace("Concrete", "Carpet"));
    return M;
  }


  // ---------- Sessel des Weihnachtsmanns ----------
  function sessel(){
    const M = new Model(), R = "Red Wool", G = "Yellow Wool";
    for (let x = 0; x <= 2; x++) { M.set(x, 1, 0, R); M.set(x, 2, 0, R); M.set(x, 3, 0, G); }
    M.set(0, 1, 1, R); M.set(2, 1, 1, R); M.set(1, 1, 1, "Red Wool Slab");
    M.set(0, 2, 1, "Red Wool Slab"); M.set(2, 2, 1, "Red Wool Slab");
    return M;
  }
  // ---------- Wunschzettel-Pult ----------
  function wunschzettel(){
    const M = new Model();
    ["Barrel", "Lectern", "Chiseled Bookshelf", "Barrel"].forEach((b, x) => M.set(x, 1, 0, b));
    M.set(0, 2, 0, "Lantern"); M.set(3, 2, 0, "Lantern"); M.set(2, 2, 0, "Chiseled Bookshelf");
    return M;
  }

  // ---------- Außenanlagen (stehen neben der Kuppel, nicht drin) ----------
  function landebahn(L = 41){
    const M = new Model();
    for (let z = 0; z < L; z++) for (let x = 0; x < 7; x++) {
      let b = x === 0 || x === 6 ? null : "Light Gray Concrete";
      if (x === 3 && z % 6 < 3) b = "White Concrete";
      if (z < 3 && x >= 1 && x <= 5 && Math.abs(x - 3) === 2 - z) b = "Red Concrete"; // Pfeil am Start
      if (b) M.set(x, 0, z, b);
      if ((x === 0 || x === 6) && z % 4 === 0) { M.set(x, 1, z, "Spruce Fence"); M.set(x, 2, z, "Soul Lantern"); }
    }
    return M;
  }
  // Achterbahn-Rutsche: Minecart-Strecke in gelber Glasröhre. Start per Hebel (Powered Rail), Ende stoppt an Glas.
  function rutsche(){
    const M = new Model(), O = "Orange Concrete", Y = "Yellow Concrete", G = "Yellow Stained Glass", H = 8;
    for (let y = 1; y <= H; y++) for (let z = 0; z < 5; z++) for (let x = 1; x <= 5; x++) M.set(x, y, z, (x + y + z) % 4 === 0 ? "Orange Terracotta" : O);
    for (let y = 1; y <= H; y++) M.set(6, y, 2, "Ladder");                       // Leiter an der Ostseite
    for (let z = 0; z < 5; z++) for (let x = 1; x <= 5; x++) {                     // Geländer oben, Lücken für Start und Leiter
      const edge = x === 1 || x === 5 || z === 0 || z === 4;
      if (edge && !(z === 2 && (x === 1 || x === 5))) M.set(x, H + 1, z, "Spruce Fence");
    }
    M.set(1, H + 1, 2, "Powered Rail"); M.set(2, H + 1, 2, O); M.set(1, H + 1, 3, "Lever"); // Start: Block dahinter, Hebel daneben
    const track = [];
    for (let i = 0; i < H; i++) track.push([-i, H - i, "Rail"]);                    // Gefälle nach Westen
    for (let i = 1; i <= 12; i++) track.push([-H + 1 - i, 1, "Rail"]);             // Auslauf
    track.forEach(([x, y, b], k) => {
      M.set(x, y, 2, b); M.set(x, y - 1, 2, Y);
      if (k < track.length - 3) { for (let h = 0; h <= 2; h++) { M.set(x, y + h, 1, G); M.set(x, y + h, 3, G); } M.set(x, y + 3, 2, G); } // Röhre 3 hoch, Kopf stößt nirgends an
    });
    const end = track[track.length - 1][0] - 1;
    M.set(end, 1, 2, "Glass"); M.set(end, 0, 2, Y);                                // Glas stoppt den Wagen
    return M;
  }
  /* Achterbahn (Minecart), geschlossene Runde mit Station. Strecke als Befehlsfolge:
     F flach, U hoch, D runter, R/L Kurve (immer auf flachem Stück), P = Lift mit Powered Rails, B = Station (Powered Rail, per Knopf).
     Regeln nach Minecraft Wiki (Java): Powered Rails können nicht in Kurven liegen, bergauf etwa jede 2. Schiene powered,
     eine inaktive Powered Rail hält den Wagen auch am Hang fest, ein Knopf daneben startet ihn. */
  const COASTER = "BD2 D7 F3 R F2 PU12 F R F2 D3 F U2 D2 F6 R F2 D3 F2 PU3 F5 R F3";
  function coasterPath(prog = COASTER){
    let x = 0, y = 10, z = 0, d = 0; const DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    const P = [{ x, y, z, t: "Rail" }];
    for (const tok of prog.trim().split(/\s+/)) {
      let [, c, n] = tok.match(/^([A-Z]+?)(\d*)$/); n = +(n || 1);
      if (c === "R") { d = (d + 1) % 4; continue; } if (c === "L") { d = (d + 3) % 4; continue; }
      let pw = null; if (c[0] === "P" || c[0] === "B") { pw = c[0]; c = c.slice(1); }
      for (let i = 0; i < n; i++) { x += DIR[d][0]; z += DIR[d][1]; y += c === "U" ? 1 : c === "D" ? -1 : 0;
        P.push({ x, y, z, t: pw === "B" ? "Powered Rail" : pw === "P" && i % 2 === 0 ? "Powered Rail" : "Rail", lift: pw === "P", station: pw === "B" }); }
    }
    return P;
  }
  function achterbahn(){
    const M = new Model(), P = coasterPath(), track = new Set(P.map(p => p.x + "," + p.z));
    const frei = (x, y, z) => !P.some(p => p.x === x && p.z === z && y >= p.y - 1 && y <= p.y + 2);
    P.forEach((p, i) => {
      M.set(p.x, p.y, p.z, p.t);
      M.set(p.x, p.y - 1, p.z, p.lift ? "Block of Redstone" : p.station || i === 0 ? "Stone Bricks" : i % 2 ? "Red Concrete" : "White Concrete");
    });
    // Stützen alle 3 Schienen aus Spruce Fence bis zum Boden, Fuß aus Stone Bricks
    P.forEach((p, i) => { if (i % 3 || p.y < 3) return; for (let y = p.y - 2; y >= 1; y--) { if (!frei(p.x, y, p.z) || M.get(p.x, y, p.z)) break; M.set(p.x, y, p.z, "Spruce Fence"); } if (!M.get(p.x, 0, p.z)) M.set(p.x, 0, p.z, "Stone Bricks"); });
    // Station nördlich der Strecke: Bahnsteig auf Höhe 9, Dach, Knopf neben der Start-Schiene
    for (let z = -3; z <= -1; z++) for (let x = -4; x <= 1; x++) M.set(x, 9, z, "Spruce Planks");
    M.set(1, 9, -1, "Stone Bricks"); M.set(1, 10, -1, "Stone Button");
    for (const [x, z] of [[-4, -3], [1, -3], [-4, 0], [1, -1]]) for (let y = 0; y <= 13; y++) if (y !== 9 && !M.get(x, y, z) && frei(x, y, z)) M.set(x, y, z, y < 9 ? "Spruce Log" : "Spruce Fence");
    for (let z = -4; z <= 1; z++) for (let x = -5; x <= 2; x++) M.set(x, 14, z, (x + z) % 2 ? "Red Wool" : "White Wool");
    for (let x = -3; x <= 0; x++) M.set(x, 10, -3, "Spruce Fence"); M.set(-2, 13, -3, "Lantern"); M.set(0, 13, -1, "Lantern");
    for (let k = 0; k <= 9; k++) M.set(-5 - k, 9 - k, -2, "Spruce Stairs");                    // Treppe runter nach Westen
    for (let k = 0; k <= 8; k++) for (let y = 0; y < 9 - k; y++) if (k % 3 === 0) M.set(-5 - k, y, -2, "Spruce Fence");
    // Geschenk-Tunnel im Tal nach dem ersten Gefälle
    for (let x = 9; x <= 11; x++) { for (let y = 1; y <= 4; y++) { M.set(x, y, -1, y === 3 || x === 10 ? "Yellow Concrete" : "Red Concrete"); M.set(x, y, 1, y === 3 || x === 10 ? "Yellow Concrete" : "Red Concrete"); } M.set(x, 4, 0, x === 10 ? "Yellow Concrete" : "Red Concrete"); }
    M.set(10, 5, 0, "Yellow Wool"); M.set(10, 5, -1, "Yellow Wool"); M.set(10, 5, 1, "Yellow Wool");
    // Großer Baum in der Mitte der Runde und Laternen
    M.put(tanne(14, true), 3, 0, 4);
    [[5, 0, 3], [16, 0, 12], [4, 0, 14]].forEach(([x, y, z]) => { if (frei(x, 1, z) && frei(x, 3, z)) { M.set(x, 1, z, "Spruce Fence"); M.set(x, 2, z, "Spruce Fence"); M.set(x, 3, z, "Soul Lantern"); } });
    return M;
  }
  function geschenkwuerfel(){
    const M = new Model(), N = 7;
    for (let y = 1; y <= N; y++) for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) {
      if (!(x === 0 || x === N - 1 || z === 0 || z === N - 1 || y === N)) continue;
      const band = x === 3 || z === 3 || y === 4;
      M.set(x, y, z, band ? "Yellow Concrete" : ((x >> 1) + (y >> 1) + (z >> 1)) % 2 ? "Red Concrete" : "Orange Concrete");
    }
    for (let y = 1; y <= 2; y++) M.set(3, y, N - 1, null); // Tür
    for (let z = -1; z <= N; z++) for (let x = -1; x <= N; x++) if (x < 0 || x >= N || z < 0 || z >= N ? (x * 7 + z * 3) % 4 !== 0 : true) M.set(x, N + 1, z, "Snow Block");
    for (let z = 1; z < N - 1; z++) for (let x = 1; x < N - 1; x++) if ((x + z) % 3) M.set(x, N + 2, z, "Snow Block");
    return M;
  }
  // Ebenen als Textzeilen: von unten nach oben, Zeilen von Nord nach Süd
  const fromRows = (leg, layers) => { const M = new Model(); layers.forEach((rows, y) => rows.forEach((r, z) => [...r].forEach((ch, x) => { if (leg[ch]) M.set(x, y + 1, z, leg[ch]); }))); return M; };
  function rentier(){
    const L = { B: "Brown Terracotta", F: "Spruce Fence", W: "White Wool", R: "Red Concrete", K: "Block of Coal" };
    return fromRows(L, [
      [".F.F.", ".....", ".....", ".F.F.", ".....", "....."],
      [".F.F.", ".....", ".....", ".F.F.", ".....", "....."],
      [".BBB.", ".BBB.", ".BBB.", ".BBB.", ".....", "....."],
      [".WBB.", ".BBB.", ".BBB.", ".BBB.", ".....", "....."],
      [".....", ".....", ".....", ".BBB.", ".....", "....."],
      [".....", ".....", ".....", ".BBB.", ".KBK.", "..R.."],
      [".....", ".....", ".....", "F...F", ".....", "....."],
      [".....", ".....", "F...F", ".F.F.", ".....", "....."]
    ]);
  }
  function schlitten(){
    const L = { G: "Block of Gold", R: "Red Concrete", W: "White Wool", Y: "Yellow Concrete", S: "Brown Wool" };
    return fromRows(L, [
      ["G.G", "G.G", "G.G", "G.G", "G.G", "G.G", "..."],
      ["RRR", "RRR", "RRR", "RRR", "RRR", "RRR", "G.G"],
      ["RRR", "RWR", "R.R", "RSR", "RSR", "RRR", "..."],
      ["YYY", "Y.Y", "...", ".S.", "...", "...", "..."]
    ]);
  }
  // Landebahn mit Schlitten und drei Rentieren davor (Blick nach Süden)
  function startbahn(){
    const M = landebahn();
    M.put(schlitten(), 2, 0, 4);
    [12, 19, 26].forEach(z => M.put(rentier(), 1, 0, z));
    return M;
  }
  // Satellitenschüssel für die Spitze der Kuppel, schaut nach Süden in den Himmel
  function schuessel(){
    const M = new Model(), L = "Light Gray Concrete", W = "White Concrete", R = 3.6, cy = 7;
    for (let u = -4; u <= 4; u++) for (let v = -4; v <= 4; v++) {
      const r = Math.hypot(u, v); if (r > R) continue;
      const rim = r > R - 1.2;
      const z = -Math.floor((v + 4) / 2) - (rim ? 0 : 1);          // nach hinten gekippt, Mitte tiefer = Schüssel
      M.set(u, cy + v, z, rim ? L : W);
    }
    const zc = -Math.floor(4 / 2) - 1;                              // Rückseite der Mitte
    for (let y = 1; y <= cy - 1; y++) M.set(0, y, zc - 1, L);       // Mast hinter der Schüssel
    M.set(0, cy, zc - 1, L);
    for (let k = 1; k <= 3; k++) M.set(0, cy, zc + k, k === 3 ? "Red Concrete" : L); // Arm nach vorn mit Empfänger
    return M;
  }

  // ---------- Alles zusammen ----------
  const SIZES = {
    41: { felder: 8, turm: 17, maschine: [-6, -9], computer: [4, -4], werkbank: [8, 6], pack: [-13, 4], sessel: [-14, -3], pult: [10, -8], baeume: [[8, -11, 11], [14, -2, 10], [-8, 10, 8]], geschenke: [[3, -12], [-4, 7], [3, 10]] },
    51: { felder: 10, turm: 20, maschine: [-8, -11], computer: [3, -6], werkbank: [11, 4], pack: [-16, 5], sessel: [-18, -4], pult: [12, -10], baeume: [[9, -15, 14], [17, -4, 12], [-10, 13, 10]], geschenke: [[4, -14], [-5, 8], [5, 12]] },
    61: { felder: 12, turm: 21, maschine: [-9, -14], computer: [3, -10], werkbank: [15, 2], pack: [-19, 6], sessel: [-22, -5], pult: [14, -14], baeume: [[3, -18, 17], [17, -7, 15], [-12, 15, 12]], geschenke: [[6, -15], [-5, 8], [14, 7], [-15, -3]] },

  };
  // Radius je Schicht ab Schicht 20 (Ø41). sanft: 8 Schichten bis zur Spitze, kompakt: 5.
  const KAPPE = { rund: [6.9, 4.6, 1.6] };
  function build(dIn = 41, opt = {}){
    const d = SIZES[dIn] ? dIn : 41, S = SIZES[d], c = (d - 1) / 2;
    // Kappe nur für Ø41 entworfen (Öllöp, 18.12.): Schichten 1–19 wie gehabt, ab 20 sanft zulaufend statt flach.
    // Snow Blocks erstmal weg (nur Schneeschicht drauf), schnee: true schaltet die alte Schneehaube wieder ein.
    const kappe = d === 41 ? { kappeAb: 20, kappe: KAPPE.rund } : {};
    const o = { d, felder: S.felder, band: 34 * Math.PI / 180, zackenOben: 64 * Math.PI / 180, schneeAb: 57 * Math.PI / 180, linie: 0.72, punkt: 0.9, schluss: 1, innenLila: true, schnee: false, ...kappe, ...opt };
    const teile = [];
    const add = (id, name, M, dx, dz, k, info) => teile.push({ id, name, M, dx, dz, k, info });
    const DOME = dome(o);
    add("huelle", "Kuppelhülle mit Rahmen", DOME.M, 0, 0, 0, "Glas, Rahmen außen blaugrau, innen lila. Schicht 20 bis 22 setzen die Rundung bis zur Mitte fort. Eingang im Süden 3 × 4.");
    add("boden", "Boden mit Sternwaage", floor(o), 0, 0, 0, "Orange Boden, in der Mitte roter Stern mit leuchtender Mitte und Gewicht.");
    add("maschine", "Spielzeugmaschine", maschine(S.turm), c + S.maschine[0], c + S.maschine[1], 0, "Gelbes Haus mit Tannen-Muster, Rundbogentür nach Süden, Hebel links, Kasten mit 3 Löchern im Westen.");
    add("computer", "Computer-Platz", computer(), c + S.computer[0], c + S.computer[1], 0, "Rosa Rundbildschirm auf Birkentisch, Hocker davor.");
    add("werkbank", "Werkbank", werkbank(), c + S.werkbank[0], c + S.werkbank[1], 0, "Hellblauer Tisch mit Bauplan (White Carpet), Hocker davor.");
    add("pack", "Packstation mit Regal", packstation(), c + S.pack[0], c + S.pack[1], 0, "Regal (Spruce Shelf) für Spielzeug, roter Ständer mit Papierrolle.");
    add("sessel", "Sessel des Weihnachtsmanns", sessel(), c + S.sessel[0], c + S.sessel[1], 0, "Roter Wollsessel mit goldener Kante. Wool Stairs/Slabs sind neu in 26.3, roter Cushion als Sitzkissen.");
    add("pult", "Wunschzettel-Pult", wunschzettel(), c + S.pult[0], c + S.pult[1], 0, "Lectern für den Wunschzettel, Barrels und Chiseled Bookshelf als Postablage, Lanterns als Licht.");
    S.baeume.forEach(([x, z, h], i) => add("baum" + (i + 1), `Tanne ${i + 1} (${h + 1} hoch)`, tanne(h), c + x, c + z, 0, "Spruce Leaves mit gelber und roter Girlande, bunte Kugeln, Block of Gold als Spitze."));
    const farben = [["Light Blue Concrete", "Red Wool"], ["Red Concrete", "Yellow Wool"], ["Light Blue Concrete", "Red Wool"], ["Red Concrete", "Yellow Wool"]];
    S.geschenke.forEach(([x, z], i) => add("geschenk" + (i + 1), `Geschenk ${i + 1}`, geschenk(...farben[i % 4]), c + x, c + z, 0, "3 × 3 Geschenk mit Schleife."));
    const ALL = new Model();
    teile.forEach(t => ALL.put(t.M, t.dx, 0, t.dz, t.k));
    // Außenanlagen mit Vorschlag zur Lage (nicht Teil der Kuppel)
    const R = d / 2, top = Math.ceil(R) + 1;
    // Satellitenschüssel oben auf die Schneehaube
    let topY = 0; ALL.each((x, y, z) => { if (x === c && z === c) topY = Math.max(topY, y); });
    const sch = new Model().put(schuessel(), c, topY, c + 4);           // Mast steht genau auf der Mitte
    for (let y = topY; y > 0 && !ALL.get(c, y, c); y--) sch.set(c, y, c, "Light Gray Concrete");
    add("schuessel", "Satellitenschüssel auf dem Dach", sch, 0, 0, 0, "Mast aus Light Gray Concrete, weiße Schüssel schräg nach Süden, roter Empfänger am Arm. Gerüst nötig.");
    ALL.put(sch, 0, 0, 0);
    const aussen = [
      { id: "a-landebahn", name: "Startbahn mit Schlitten und Rentieren", M: startbahn(), dx: c - 3, dy: 0, dz: d + 8, info: "7 breit, 41 lang, Richtung Süden. Vorne der Schlitten, davor drei Rentiere in einer Reihe. Soul Lanterns am Rand (schmelzen keinen Schnee)." },
      { id: "a-achterbahn", name: "Achterbahn „Rentier-Express“ (Minecart)", M: achterbahn(), dx: -30, dy: 0, dz: c - 8, info: "Geschlossene Runde, 62 Schienen: Station auf Höhe 10, Knopf drücken, 9 Blöcke Gefälle durch den Geschenk-Tunnel, Lift auf 13 mit Powered Rails, Kamelbuckel, Senke und zurück in die Station. Der Wagen bleibt dort von selbst stehen." },
      { id: "a-geschenk", name: "Geschenkwürfel-Haus", M: geschenkwuerfel(), dx: c + 6, dy: 0, dz: d + 2, info: "7 × 7 × 7, rot-orange kariert mit gelber Schleife und Schneehaube, Tür nach Süden. Innen Platz als Geschenke-Lager." }
    ];
    const SITE = new Model().put(ALL, 0, 0, 0);
    aussen.forEach(a => SITE.put(a.M, a.dx, a.dy, a.dz));
    return { d, c, o, teile, ALL, aussen, SITE };
  }

  const api = { build, KAPPE, Model, tanne, geschenk, rentier, schlitten, schuessel, achterbahn, startbahn, geschenkwuerfel, coasterPath, COASTER, SIZES: Object.keys(SIZES).map(Number) };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.SANTA = api;
})(typeof window !== "undefined" ? window : globalThis);
