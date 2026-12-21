/* Kirche im Medieval-Stil (21.12., nach Öllöps Wunsch): Mauerwerk aus gemischtem Stein, Dark Oak, Turm mit Uhr, Buntglas.
   Eigener Entwurf, nicht im Spiel getestet. Vorderseite (Turmportal) = Süden, Marktseite = Osten (x groß).
   Im Rechner K ist y = 0 der Kirchenboden; im fertigen Modell liegt er 1 höher, weil die Kirche auf einem Sockel steht. */
(function () {
  if (!window.HAUS || !window.SANTA) return;
  const { box, hash } = window.HAUS.h, Model = () => new window.SANTA.Model();
  const SB = "Stone Bricks", ST = "Stone Brick Stairs", PA = "Polished Andesite", HELL = "Polished Diorite", PD = "Polished Deepslate", CH = "Chiseled Stone Bricks";
  const HOLZ = "Dark Oak Planks", BALKEN = "Dark Oak Log", DST = "Dark Oak Stairs", ZAUN = "Dark Oak Fence";
  const B = "Blue Stained Glass", L = "Light Blue Stained Glass", Y = "Yellow Stained Glass", R = "Red Stained Glass", O = "Orange Stained Glass",
    G = "Green Stained Glass", I = "Lime Stained Glass", P = "Purple Stained Glass", M = "Magenta Stained Glass", W = "White Stained Glass";
  const CX = 7, TZ = 28;                                      // Mittelachse der Kirche, Mitte des Turms
  // Dachhöhe je Reihe von der Traufe (außen) zum First: unten flach auslaufend, dann 2 hoch pro Schritt
  const DACH = [10, 11, 12, 14, 16, 18, 20, 22, 24, 25], QDACH = [9, 10, 12, 14, 16];
  const dachY = x => DACH[9 - Math.abs(x - CX)];

  // Mauerwerk: unten grob und bemoost, nach oben ruhiger
  function stein(x, y, z){
    const r = hash(x, y + 3, z);
    if (y <= 2) return r < 0.34 ? "Cobblestone" : r < 0.52 ? "Mossy Stone Bricks" : r < 0.7 ? "Andesite" : r < 0.8 ? "Tuff Bricks" : SB;
    return r < 0.13 ? "Cracked Stone Bricks" : r < 0.25 ? "Andesite" : r < 0.33 ? "Tuff Bricks" : r < 0.38 ? "Cobblestone" : SB;
  }
  const mauer = (K, x0, y0, z0, x1, y1, z1) => { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) K.set(x, y, z, stein(x, y, z)); };
  function dachstein(x, y, z, oben){
    const r = hash(x + 5, y, z);
    if (!oben) return r < 0.2 ? "Spruce Planks" : HOLZ;
    return r < 0.24 ? "Polished Diorite Stairs" : r < 0.36 ? "Spruce Stairs" : DST;
  }

  /* Fenster: 3 breit mit Spitzbogen. Zeilen von oben nach unten, "." = Stein. */
  const FENSTER = [
    [".Y.", "BYB", "LRL", "BYB", "LRL", "BBB"], [".Y.", "RYR", "OWO", "RYR", "OWO", "RRR"],
    [".Y.", "GYG", "IRI", "GYG", "IRI", "GGG"], [".Y.", "PYP", "MLM", "PYP", "MLM", "PPP"]
  ];
  const CH2 = { B, L, Y, R, O, G, I, P, M, W };
  // Setzt ein Glasbild; f(u, y) liefert die Koordinaten, u = 0 ist die Fenstermitte, y0 = unterste Zeile
  function glasbild(K, zeilen, y0, f){
    zeilen.forEach((z, i) => [...z].forEach((c, j) => { if (CH2[c]) { const [x, yy, zz] = f(j - (z.length - 1) / 2, y0 + zeilen.length - 1 - i); K.set(x, yy, zz, CH2[c]); } }));
  }
  // Nische in 2 dicker Wand: außen offen, innen Glas, unten schräge Fensterbank, außen Bogen aus dunklem Stein.
  // f(u, y, t): t = 0 innere Wandlage, 1 äußere Wandlage, 2 vor der Wand
  function spitzfenster(K, zeilen, y0, f){
    const h = zeilen.length, top = y0 + h - 1;
    for (let u = -1; u <= 1; u++) for (let y = y0; y <= top; y++) if (!(y === top && u)) K.set(...f(u, y, 1), null);
    glasbild(K, zeilen, y0, (u, y) => f(u, y, 0));
    for (let u = -1; u <= 1; u++) { K.set(...f(u, y0 - 1, 1), ST); K.set(...f(u, y0 - 1, 2), ST); }
    for (const u of [-1, 1]) K.set(...f(u, top, 1), ST);
    K.set(...f(-1, top + 0, 2), "Deepslate Brick Stairs"); K.set(...f(1, top, 2), "Deepslate Brick Stairs"); K.set(...f(0, top + 1, 2), CH);
  }

  /* ---------- Langhaus ---------- */
  function langhaus(K){
    box(K, 0, 0, 0, 14, 0, 24, SB);
    for (let z = 1; z <= 23; z++) for (let x = 1; x <= 13; x++) K.set(x, 0, z, x === 5 || x === 9 ? PD : (x + z) % 2 ? PA : "Smooth Stone");
    mauer(K, 0, 1, 0, 14, 11, 24); box(K, 2, 1, 2, 12, 11, 22, null);
    // Dach als Schale, Giebel aus Stein, Ortgang (Dachkante) hell abgesetzt
    for (let z = -1; z <= 25; z++) for (let i = 0; i <= 9; i++) for (const x of i === 9 ? [CX] : [CX - 9 + i, CX + 9 - i]) {
      const unten = i ? DACH[i - 1] + 1 : DACH[0], kante = z === -1 || z === 25;
      for (let y = unten; y <= DACH[i]; y++) K.set(x, y, z, kante ? (y === DACH[i] ? ST : SB) : dachstein(x, y, z, y === DACH[i]));
    }
    for (const z of [0, 24]) for (let x = 0; x <= 14; x++) for (let y = 12; y < DACH[9 - Math.abs(x - CX)] - 1; y++) if (!K.get(x, y, z)) K.set(x, y, z, stein(x, y, z));
    // Schalung innen: verdeckt die Rückseite der Schneeblöcke
    for (let i = 2; i < 9; i++) for (let z = 1; z <= 23; z++) for (const x of [CX - 8 + i, CX + 8 - i]) if (!K.get(x, DACH[i], z)) K.set(x, DACH[i], z, HOLZ);
    // First: Kamm aus Deepslate mit kleinen Spitzen
    for (let z = -1; z <= 23; z++) { K.set(CX, 25, z, "Deepslate Tiles"); K.set(CX, 26, z, z === -1 || z % 4 === 3 ? "Stone Brick Wall" : "Deepslate Tile Slab"); }
    K.set(CX, 27, -1, "Block of Gold");
  }

  // Eine Längsseite. s = 1 Marktseite (Osten) mit Seitenportal, s = -1 Rückseite mit Taufkapelle
  function laengsseite(K, s){
    const X = x => s > 0 ? x : 14 - x, set = (x, y, z, b) => K.set(X(x), y, z, b);
    for (let z = 0; z <= 24; z++) {                            // Sockelleiste und Traufgesims
      set(15, 1, z, stein(X(15), 1, z)); set(15, 2, z, "Stone Brick Slab");
      set(15, 10, z, z % 2 ? HELL : BALKEN);
    }
    [0, 4, 8, 16, 20, 24].forEach(z => {                       // Strebepfeiler, zweimal abgestuft
      for (let y = 1; y <= 9; y++) set(15, y, z, y === 9 ? CH : y % 3 === 0 ? HELL : stein(X(15), y, z));
      for (let y = 1; y <= 5; y++) set(16, y, z, y === 1 ? "Cobblestone" : stein(X(16), y, z));
      set(16, 6, z, ST);
    });
    [2, 6, 18, 22].forEach((z, i) => spitzfenster(K, FENSTER[s > 0 ? i : 3 - i], 4, (u, y, t) => [X(13 + t), y, z + u]));
    // Querhaus: eigener Giebel, Wand 2 dick
    for (let x = 15; x <= 17; x++) for (let z = 9; z <= 15; z++) {
      K.set(X(x), 0, z, z > 9 && z < 15 && x < 16 ? ((x + z) % 2 ? PA : "Smooth Stone") : SB);
      const seite = z === 9 || z === 15, front = x >= 16;
      for (let y = 1; y <= QDACH[4 - Math.abs(z - 12)] - 1; y++) set(x, y, z, seite && y <= 10 || front ? stein(X(x), y, z) : null);
    }
    for (let z = 10; z <= 14; z++) for (const x of [13, 14]) for (let y = 1; y <= 9; y++) set(x, y, z, y === 9 && (z === 10 || z === 14) ? stein(X(x), y, z) : null); // Durchgang ins Langhaus
    for (const z of [10, 14]) for (const x of [13, 14]) for (let y = 1; y <= 9; y++) if (x === 13) set(x, y, z, y === 1 ? PA : BALKEN);
    for (let i = 0; i <= 4; i++) for (const z of i === 4 ? [12] : [8 + i, 16 - i]) for (let x = 18; x >= 8; x--) {
      const unten = i ? QDACH[i - 1] + 1 : QDACH[0];
      if (x <= 14 && QDACH[i] < dachY(x)) break;
      if (x === 14 && i === 0) break;
      for (let y = unten; y <= QDACH[i]; y++) set(x, y, z, x === 18 ? (y === QDACH[i] ? ST : SB) : dachstein(X(x), y, z, y === QDACH[i]));
      if (i === 4) { set(x, 16, z, "Deepslate Tiles"); if (x > 11) set(x, 17, z, x === 18 ? "Block of Gold" : "Deepslate Tile Slab"); }
    }
    // Unter dem Querdach das Langhausdach öffnen, damit das Querhaus innen hoch wirkt
    for (let z = 10; z <= 14; z++) for (const x of [14, 15, 16]) for (let y = 10; y < QDACH[4 - Math.abs(z - 12)] - (Math.abs(z - 12) < 2 ? 1 : 0) - (x === 16 ? 99 : 0); y++) if (y > 10 || x === 15) set(x, y, z, null);
    for (const z of [10, 11, 13, 14]) for (let x = 12; x <= 15; x++) { const y = z === 10 || z === 14 ? QDACH[1] : QDACH[z === 11 || z === 13 ? 2 : 3]; if (!K.get(X(x), y, z) && y > 10) set(x, y, z, HOLZ); }
    // Rosenfenster, Durchmesser 5, innen Glas und außen Nische
    for (let u = -2; u <= 2; u++) for (let v = -2; v <= 2; v++) {
      const d = u * u + v * v; if (d > 5) continue;
      set(17, 9 + v, 12 + u, null);
      set(16, 9 + v, 12 + u, d === 0 ? Y : d === 1 ? R : d === 2 ? O : d === 4 ? L : (u + v) % 2 ? (Math.abs(u) === 2 ? B : P) : B);
    }
    for (let u = -2; u <= 2; u++) set(18, 6, 12 + u, Math.abs(u) === 2 ? "Deepslate Brick Stairs" : ST);
    set(18, 12, 12, CH); set(18, 11, 11, "Deepslate Brick Stairs"); set(18, 11, 13, "Deepslate Brick Stairs"); set(17, 14, 12, Y); set(16, 14, 12, "Glowstone");
    for (const z of [9, 15]) { for (let y = 1; y <= 7; y++) set(18, y, z, y === 1 ? PD : y === 7 ? CH : y % 2 ? HELL : SB); set(18, 8, z, ST); }
    if (s > 0) {                                               // Seitenportal zum Marktplatz
      for (let z = 11; z <= 13; z++) { for (let y = 1; y <= 3; y++) { set(17, y, z, null); set(16, y, z, z === 12 ? (y < 3 ? "Dark Oak Door" : Y) : y < 3 ? BALKEN : R); } set(17, 4, z, z === 12 ? null : ST); }
      set(16, 4, 12, O); set(17, 5, 12, CH);
      for (const z of [10, 14]) { for (let y = 1; y <= 3; y++) set(18, y, z, y === 1 ? PD : "Stone Brick Wall"); set(18, 4, z, CH); }
      set(18, 5, 11, ST); set(18, 5, 13, ST); set(18, 5, 12, "Spruce Leaves"); set(18, 5, 10, "Red Wool"); set(18, 5, 14, "Red Wool");
      K.set(19, 4, 10, "Lantern"); K.set(19, 4, 14, "Lantern"); K.set(19, 5, 10, ZAUN); K.set(19, 5, 14, ZAUN);
    } else {                                                   // Taufkapelle: schmales Doppelfenster statt Tür
      for (const z of [11, 13]) for (let y = 2; y <= 4; y++) { set(17, y, z, null); set(16, y, z, y === 4 ? Y : y === 3 ? L : B); }
    }
    // Zwei Gauben je Seite mit buntem Licht
    [4, 20].forEach(z => {
      for (let k = -1; k <= 1; k++) for (let x = 13; x >= 10; x--) for (let y = 13; y <= 15; y++) if (y > dachY(x)) set(x, y, z + k, k || x < 13 ? (k ? BALKEN : HOLZ) : y === 15 ? HOLZ : y === 14 ? Y : R);
      for (let x = 14; x >= 9; x--) { if (15 > dachY(x)) { set(x, 15, z - 2, DST); set(x, 15, z + 2, DST); } if (16 > dachY(x)) { set(x, 16, z - 1, DST); set(x, 16, z + 1, DST); } if (17 > dachY(x)) set(x, 17, z, "Deepslate Tiles"); }
    });
  }

  function chorfenster(K){                                      // Nordgiebel: großes Fenster mit Stern über der Krippe
    const bild = ["..Y..", ".BYB.", "BYWYB", "LBYBL", "BLBLB", "PBLBP", "PRBOP", "BRYOB", "GIYIG", "GGGGG"];
    const h = bild.length, y0 = 4;
    bild.forEach((r, i) => [...r].forEach((c, j) => { if (c !== ".") K.set(5 + j, y0 + h - 1 - i, 0, null); }));
    glasbild(K, bild, y0, (u, y) => [CX + u, y, 1]);
    for (let y = y0; y < y0 + h; y++) for (let x = 5; x <= 9; x++) if (y > 11 && !K.get(x, y, 1)) K.set(x, y, 1, stein(x, y, 1)); // innere Lage bis zur Fensterspitze
    for (const x of [4, 10]) for (let y = 12; y <= 13; y++) K.set(x, y, 1, stein(x, y, 1));
    for (let x = 4; x <= 10; x++) { K.set(x, 3, -1, ST); K.set(x, 14, 1, x > 5 && x < 9 ? SB : K.get(x, 14, 1)); }
    for (const [x, y] of [[4, 11], [5, 12], [6, 13], [8, 13], [9, 12], [10, 11]]) K.set(x, y, -1, "Deepslate Brick Stairs");
    K.set(CX, 14, -1, CH);
    for (const x of [0, 3, 11, 14]) { for (let y = 1; y <= 8; y++) K.set(x, y, -1, y % 3 === 0 ? HELL : stein(x, y, -1)); K.set(x, 9, -1, ST); }
    for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) K.set(CX + u, 18 + v, 0, u && v ? CH : u || v ? L : Y);          // kleine Rosette im Giebel
    for (let x = 0; x <= 14; x++) if (K.get(x, 16, 0) && K.get(x, 16, -1) == null) K.set(x, 16, -1, "Stone Brick Slab");
  }

  /* ---------- Turm ---------- */
  // Punkt auf einer Turmseite: Seite 0 Süden, 1 Westen, 2 Norden, 3 Osten; u nach rechts (von außen gesehen), t = Abstand vor der Wand
  const turm = (k, u, y, t) => { const d = 4 + t; return k === 0 ? [CX + u, y, TZ + d] : k === 1 ? [CX - d, y, TZ + u] : k === 2 ? [CX - u, y, TZ - d] : [CX + d, y, TZ - u]; };
  function gesims(K, y, seiten = [0, 1, 3]){
    seiten.forEach(k => { for (let u = -5; u <= 5; u++) { const [x, , z] = turm(k, u, y, 1); if (z >= 25 || seiten.includes(2)) K.set(x, y, z, Math.abs(u) === 5 ? CH : u % 2 ? ST : HELL); } });
  }
  function uhr(K, k){                                          // Zifferblatt 5 × 5 hinterleuchtet, Ring steht 1 Block vor
    for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
      const d = Math.hypot(u, v), y = 19 + v;
      if (d <= 2.9) { K.set(...turm(k, u, y, 0), W); K.set(...turm(k, u, y, -1), "Glowstone"); }
      else if (d < 3.7) K.set(...turm(k, u, y, 1), !u || !v ? "Block of Gold" : BALKEN);
      else K.set(...turm(k, u, y, 1), CH);
    }
    [[0, 0, "Block of Gold"], [0, 1], [0, 2], [1, 0]].forEach(([u, v, b]) => K.set(...turm(k, u, 19 + v, 0), b || "Black Concrete")); // Zeiger auf 3 Uhr
  }
  function kirchturm(K){
    mauer(K, 3, 0, 24, 11, 29, 32); box(K, 5, 1, 26, 9, 23, 30, null); box(K, 4, 25, 25, 10, 29, 31, null);
    for (let y = 1; y <= 29; y++) for (const [x, z] of [[3, 24], [11, 24], [3, 32], [11, 32]]) K.set(x, y, z, y % 2 ? HELL : SB);    // Eckquader
    for (const y of [6, 15, 24]) box(K, 5, y, 26, 9, y, 30, HOLZ);
    box(K, 5, 0, 26, 9, 0, 32, PA); box(K, 4, 24, 25, 10, 24, 31, HOLZ);
    // Strebepfeiler an den vorderen Ecken, in drei Stufen
    for (const e of [-1, 1]) {
      const X = CX + e * 5, Xi = CX + e * 4;
      for (const [x, z] of [[X, 32], [X, 31], [Xi, 33], [Xi - e, 33]]) { for (let y = 1; y <= 13; y++) K.set(x, y, z, y % 5 === 0 ? HELL : stein(x, y, z)); K.set(x, 14, z, ST); }
      for (const [x, z] of [[X + e, 32], [Xi, 34]]) { for (let y = 1; y <= 7; y++) K.set(x, y, z, y === 1 ? "Cobblestone" : stein(x, y, z)); K.set(x, 8, z, ST); }
    }
    gesims(K, 10); gesims(K, 15); gesims(K, 23);
    // Schallfenster und Fenster unten
    for (const k of [1, 3]) spitzfenster(K, FENSTER[k === 3 ? 3 : 0], 4, (u, y, t) => turm(k, u, y, t - 1));
    for (const k of [1, 3]) for (const u of [-2, 0, 2]) for (let y = 12; y <= 13; y++) { K.set(...turm(k, u, y, 0), null); K.set(...turm(k, u, y, -1), u ? (y === 12 ? B : L) : y === 12 ? R : Y); }
    for (const k of [0, 1, 3]) uhr(K, k);
    // Große Fensterrose über dem Hauptportal, heller Steinring davor
    for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
      const d = u * u + v * v, y = 11 + v;
      if (d <= 5) { K.set(...turm(0, u, y, 0), null); K.set(...turm(0, u, y, 1), null); K.set(...turm(0, u, y, -1), d === 0 ? Y : d === 1 ? R : d === 2 ? O : d === 4 ? L : (u + v) % 2 && Math.abs(u) === 2 ? B : P); }
      else if (d <= 10 && Math.abs(u) < 3) K.set(...turm(0, u, y, 1), !u ? CH : HELL);
    }
    // Glockenstube: offene Bögen, Glocken am Balken
    for (const k of [0, 1, 2, 3]) {
      for (let u = -1; u <= 1; u++) for (let y = 25; y <= 28; y++) K.set(...turm(k, u, y, 0), y === 25 ? ZAUN : null);
      K.set(...turm(k, -1, 28, 0), ST); K.set(...turm(k, 1, 28, 0), ST);
      if (k !== 2) for (const u of [-2, 2]) { for (let y = 24; y <= 27; y++) K.set(...turm(k, u, y, 1), y === 24 ? CH : "Stone Brick Wall"); K.set(...turm(k, u, 28, 1), ST); }
      if (k !== 2) { for (const u of [-1, 1]) K.set(...turm(k, u, 29, 1), "Deepslate Brick Stairs"); K.set(...turm(k, 0, 29, 1), CH); }
    }
    box(K, 4, 29, TZ, 10, 29, TZ, BALKEN); for (const x of [5, 7, 9]) K.set(x, 28, TZ, "Bell");
    gesims(K, 30, [0, 1, 2, 3]); box(K, 3, 30, 24, 11, 30, 32, HOLZ);
    // Helm: achteckig, unten ausgestellt, mit dunklen Bändern
    const H = 16, r = i => i === 0 ? 5.4 : i === 1 ? 4.7 : 4.3 * (1 - (i - 1) / (H - 0.5)) + 0.35;
    const drin = (dx, dz, i) => i <= H && Math.max(Math.abs(dx), Math.abs(dz), (Math.abs(dx) + Math.abs(dz)) * 0.72) <= r(i);
    for (let i = 0; i <= H; i++) for (let dx = -5; dx <= 5; dx++) for (let dz = -5; dz <= 5; dz++) {
      if (!drin(dx, dz, i)) continue;
      const frei = !drin(dx + 1, dz, i) || !drin(dx - 1, dz, i) || !drin(dx, dz + 1, i) || !drin(dx, dz - 1, i) || !drin(dx, dz, i + 1) || !drin(dx + 1, dz, i + 1) || !drin(dx - 1, dz, i + 1) || !drin(dx, dz + 1, i + 1) || !drin(dx, dz - 1, i + 1); if (!frei) continue;
      K.set(CX + dx, 31 + i, TZ + dz, i % 5 === 4 ? "Deepslate Tiles" : dachstein(dx, i, dz, !drin(dx, dz, i + 1)));
    }
    // Ziergiebel mit Buntglas auf jeder Seite, Ecktürmchen mit Laterne
    for (const k of [0, 1, 2, 3]) {
      for (let v = 0; v <= 4; v++) { const b = v < 2 ? 2 : v < 3 ? 1 : 0; for (let u = -b; u <= b; u++) K.set(...turm(k, u, 31 + v, 1), Math.abs(u) === b ? (v === 4 ? "Block of Gold" : ST) : SB); }
      K.set(...turm(k, 0, 32, 1), R); K.set(...turm(k, 0, 33, 1), Y); K.set(...turm(k, 0, 32, 0), "Glowstone"); K.set(...turm(k, 0, 33, 0), "Glowstone");
    }
    for (const dx of [-5, 5]) for (const dz of [-5, 5]) [CH, SB, PA, "Stone Brick Wall", "Lantern"].forEach((b, i) => K.set(CX + dx, 31 + i, TZ + dz, b));
    K.set(CX, 48, TZ, "Block of Gold"); K.set(CX, 49, TZ, "Block of Gold"); K.set(CX, 50, TZ, "Lightning Rod");
    // Hauptportal: gestufter Rahmen mit Giebel
    for (let u = -1; u <= 1; u++) { for (let y = 1; y <= 4; y++) { K.set(CX + u, y, 32, null); K.set(CX + u, y, 31, u === 0 ? (y < 3 ? "Dark Oak Door" : y === 3 ? Y : O) : y < 3 ? BALKEN : R); } }
    K.set(CX - 1, 4, 32, ST); K.set(CX + 1, 4, 32, ST);
    for (const u of [-2, 2]) { for (let y = 1; y <= 4; y++) { K.set(CX + u, y, 33, y === 1 ? PD : y === 4 ? CH : HELL); } K.set(CX + u, 1, 34, PD); K.set(CX + u, 2, 34, "Stone Brick Wall"); K.set(CX + u, 3, 34, "Stone Brick Wall"); K.set(CX + u, 4, 34, CH); }
    for (const z of [33, 34]) { for (const u of [-2, 2]) K.set(CX + u, 5, z, ST); for (const u of [-1, 0, 1]) K.set(CX + u, 5, z, z === 34 ? (u ? "Spruce Leaves" : "Red Wool") : SB); for (const u of [-1, 0, 1]) K.set(CX + u, 6, z, u ? ST : CH); K.set(CX, 7, z, ST); }
    K.set(CX, 4, 34, "Lantern");
    // Durchgang vom Turm ins Langhaus, Leiter bis zu den Glocken
    for (let z = 23; z <= 25; z++) for (let u = -1; u <= 1; u++) for (let y = 1; y <= 4; y++) K.set(CX + u, y, z, y === 4 && u ? ST : null);
    for (let z = 23; z <= 25; z++) for (let y = 7; y <= 8; y++) K.set(CX, y, z, null);
    for (let y = 1; y <= 24; y++) K.set(5, y, 30, "Ladder");
    K.set(CX, 5, TZ, "Lantern"); K.set(CX, 14, TZ, "Lantern"); K.set(8, 25, 30, "Lantern");
  }

  /* ---------- Innenraum ---------- */
  function innen(K){
    for (const z of [4, 8, 16, 20]) {                          // Holzpfeiler und offener Dachstuhl
      for (const x of [2, 12]) { for (let y = 1; y <= 10; y++) K.set(x, y, z, y === 1 ? PA : BALKEN); K.set(x === 2 ? 3 : 11, 10, z, DST); K.set(x === 2 ? 3 : 11, 5, z, "Lantern"); K.set(x === 2 ? 3 : 11, 6, z, ZAUN); }
      box(K, 2, 11, z, 12, 11, z, BALKEN); box(K, CX, 12, z, CX, 23, z, "Stripped Dark Oak Log");
      for (let i = 0; i < 4; i++) for (const y of [12 + i, 13 + i]) { K.set(3 + i, y, z, y === 12 + i ? HOLZ : DST); K.set(11 - i, y, z, y === 12 + i ? HOLZ : DST); }
      box(K, 5, 16, z, 9, 16, z, BALKEN);
    }
    // Chor: 1 Block erhöht, Stufe davor
    for (let z = 2; z <= 5; z++) for (let x = 2; x <= 12; x++) if (!K.get(x, 1, z) || z < 4) K.set(x, 1, z, (x + z) % 2 ? PA : "Smooth Stone");
    for (let x = 3; x <= 11; x++) K.set(x, 1, 6, ST);
    box(K, 5, 2, 4, 9, 2, 4, "Block of Quartz"); K.set(5, 2, 4, "Chiseled Quartz Block"); K.set(9, 2, 4, "Chiseled Quartz Block"); K.set(7, 2, 4, "Block of Gold");
    [5, 9].forEach(x => K.set(x, 3, 4, "Candle")); [6, 7, 8].forEach(x => K.set(x, 3, 4, x === 7 ? "Red Carpet" : "White Carpet"));
    box(K, 4, 2, 2, 10, 2, 2, BALKEN); box(K, 4, 3, 2, 10, 3, 2, HOLZ); [4, 7, 10].forEach(x => K.set(x, 3, 2, "Block of Gold")); [5, 6, 8, 9].forEach(x => K.set(x, 4, 2, "Candle"));
    for (const x of [3, 11]) { K.set(x, 2, 3, ZAUN); K.set(x, 3, 3, ZAUN); K.set(x, 4, 3, "Candle"); }
    K.set(4, 2, 5, "Lectern");
    K.set(10, 2, 5, "Spruce Leaves"); K.set(10, 3, 5, "Spruce Leaves"); K.set(10, 4, 5, "Ochre Froglight");
    K.set(7, 2, 5, "Red Carpet");
    // Teppich und 6 Bankreihen mit Wangen
    for (let z = 7; z <= 30; z++) for (let x = 6; x <= 8; x++) if (!K.get(x, 1, z)) K.set(x, 1, z, x === 7 ? "Red Carpet" : "Yellow Carpet");
    for (const z of [8, 10, 14, 16, 18, 20]) for (const x of [3, 4, 5, 9, 10, 11]) if (!K.get(x, 1, z)) K.set(x, 1, z, DST);
    // Mittelgang quer zum Seitenportal und zur Taufkapelle
    for (let x = -1; x <= 15; x++) if (!K.get(x, 1, 12)) K.set(x, 1, 12, "Red Carpet");
    // Leuchter: Kette vom Balken, Kreuz aus Fences, Kerzen oben, Laternen unten
    for (const z of [8, 16]) {
      K.set(CX, 10, z, "Iron Chain"); K.set(CX, 9, z, "Iron Chain");
      for (const [dx, dz] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) { K.set(CX + dx, 8, z + dz, ZAUN); if (dx || dz) K.set(CX + dx, Math.abs(dx + dz) === 2 ? 9 : 7, z + dz, Math.abs(dx + dz) === 2 ? "Candle" : "Lantern"); }
    }
    // Orgelempore über dem Eingang, Zugang vom ersten Turmgeschoss
    box(K, 2, 6, 21, 12, 6, 22, HOLZ); for (let x = 2; x <= 12; x++) { K.set(x, 7, 21, x % 3 === 1 ? BALKEN : ZAUN); K.set(x, 5, 21, x % 4 === 3 ? "Red Wool" : "Spruce Leaves"); }
    for (const x of [6, 8]) K.set(x, 5, 21, "Spruce Leaves"); K.set(7, 5, 21, null);
    [[3, 10], [4, 11], [5, 12], [9, 12], [10, 11], [11, 10]].forEach(([x, y]) => { K.set(x, 7, 22, BALKEN); box(K, x, 8, 22, x, y, 22, "Block of Iron"); });
    // Taufkapelle im Westen
    K.set(0, 1, 12, CH); K.set(0, 2, 12, "Cauldron"); for (const z of [10, 14]) { K.set(-1, 1, z, HOLZ); K.set(-1, 2, z, "Candle"); K.set(0, 1, z, "Dark Oak Slab"); }
    K.set(14, 1, 10, "Barrel"); K.set(14, 2, 10, "Poppy"); K.set(14, 1, 14, "Barrel"); K.set(14, 2, 14, "Poppy");
    K.set(CX, 11, 12, "Lantern"); box(K, CX, 12, 12, CX, 23, 12, "Iron Chain");
  }

  function kirche(){
    const K = Model();
    langhaus(K); laengsseite(K, 1); laengsseite(K, -1); chorfenster(K); kirchturm(K); innen(K);
    const G = Model(); G.put(K, 0, 1, 0);
    // Sockel: alles, was unten steht, 1 Block breiter
    const fuss = []; K.each((x, y, z) => { if (y <= 1) fuss.push([x, z]); });
    fuss.forEach(([x, z]) => { for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) if (!G.get(x + dx, 1, z + dz)) G.set(x + dx, 1, z + dz, hash(x + dx, 1, z + dz) < 0.5 ? "Cobblestone" : hash(z, x + dx, dz) < 0.3 ? "Mossy Stone Bricks" : SB); });
    // Stufen und Wege: Seitenportal zum Markt, Turmportal nach vorn
    for (let z = 10; z <= 14; z++) G.set(21, 1, z, ST); for (let x = 4; x <= 10; x++) G.set(x, 1, 36, ST);
    const weg = (x, z) => G.set(x, 0, z, hash(x, 1, z) < 0.45 ? "Cobblestone" : hash(x, 2, z) < 0.5 ? "Andesite" : "Gravel");
    for (let z = 10; z <= 14; z++) for (let x = 21; x <= 27; x++) weg(x, z);
    for (let x = 5; x <= 9; x++) for (let z = 36; z <= 41; z++) weg(x, z);
    // Niedrige Kirchhofmauer auf der Marktseite, Pfosten mit Laternen am Durchgang
    for (let z = -4; z <= 38; z++) if (z < 10 || z > 14) { const pf = z === 9 || z === 15 || (z + 4) % 7 === 0; G.set(25, 1, z, pf ? SB : "Cobblestone Wall"); if (pf) { G.set(25, 2, z, "Stone Brick Slab"); if (z === 9 || z === 15) { G.set(25, 2, z, "Stone Brick Wall"); G.set(25, 3, z, "Lantern"); } } }
    // Rückseite: Friedhof und Tannen, damit die Längsseite zum Markt frei bleibt
    [[-7, 2], [-7, 5], [-9, 3], [-9, 6]].forEach(([x, z], i) => { G.set(x, 1, z, i % 2 ? "Mossy Stone Bricks" : CH); if (i % 2) G.set(x, 2, z, "Stone Brick Slab"); G.set(x + 1, 0, z, "Coarse Dirt"); G.set(x + 1, 1, z, i === 1 ? "Candle" : "Poppy"); });
    G.put(window.SANTA.tanne(12, false), -8, 0, 20); G.put(window.SANTA.tanne(9, false), -7, 0, 29); G.put(window.SANTA.tanne(8, false), 20, 0, -3);
    window.HAUS.h.schneeBoden(G, -12, -7, 27, 41);
    return G;
  }

  const IT = window.HAUS.items, krippe = IT.findIndex(i => i.id === "krippe");
  IT.splice(krippe < 0 ? IT.length : krippe, 0, { id: "kirche", kat: "kirche", kind: "haus", gross: true, name: "Kirche", m: kirche,
    insp: "Gotische Dorfkirchen allgemein, Aufbau nach Öllöps Wunsch vom 21.12.",
    kurz: "Medieval-Kirche aus gemischtem Stein und Dark Oak: hohes Spitzdach, 9 × 9 Turm mit drei beleuchteten Uhren, Glockenstube und Helm, Fensterrosen und Spitzbogenfenster aus Buntglas, Seitenportal zum Marktplatz. Innen Bänke, Altar, Orgelempore, Taufkapelle und Kronleuchter.",
    fakten: [["Größe", "Langhaus 15 × 25 (vorher 11 × 21), Turm 9 × 9 (vorher 5 × 5). Mit Turm 33 lang, dazu Strebepfeiler, Portale und Querhaus."], ["Höhe", "First 26, Turmspitze 51 Blöcke über dem Schnee (vorher 32). Das kommt vom steilen Dach und vom Helm."],
      ["Lage", "Im Schichtplan ist der Turm unten und die Marktseite rechts. Im Dorf ist die Kirche um 90° gedreht: Turm im Westen, Altar im Osten, Längsseite mit Seitenportal zum Marktplatz."], ["Schichten", "Schicht 1 = Schnee und Wege, 2 = Sockel, ab 3 Mauern, 12 bis 27 Dach, 18 bis 24 Uhren, ab 33 Turmhelm."]],
    schritte: [
      "Abstecken: Langhaus 15 × 25, Turm 9 × 9 direkt davor, in der Mitte beider Längsseiten ein 7 breites Querhaus, das 3 Blöcke vorsteht. Sockel 1 hoch und überall 1 Block breiter als die Mauern.",
      "Mauern 2 dick, 11 hoch. Unten Cobblestone, Mossy Stone Bricks und Andesite mischen, oben vor allem Stone Bricks mit Cracked Stone Bricks, Andesite und Tuff Bricks.",
      "Tiefe: Strebepfeiler alle 4 Blöcke, unten 2 vorstehend, ab Höhe 6 nur noch 1. Sockelleiste aus Stone Brick Slabs, unter der Traufe ein Gesims aus Polished Diorite und Dark Oak Log im Wechsel.",
      "Fenster 3 breit mit Spitzbogen: die äußere Mauerlage offen lassen, das Buntglas in die innere Lage setzen. So liegt es 1 Block tief. Unten Stone Brick Stairs als Fensterbank, oben Deepslate Brick Stairs als Bogen.",
      "Querhaus zum Markt: Portal mit Dark Oak Door, darüber die Fensterrose (5 × 5) in der inneren Lage, Giebel mit Block of Gold. Gegenüber die Taufkapelle mit Fenstern statt Tür.",
      "Spitzdach: die ersten zwei Schritte flach (1 hoch), dann 2 hoch pro Schritt. Unten Planks, oben Stairs mit der hohen Seite zum First. Giebelkanten aus Stone Brick Stairs, First aus Deepslate Tiles. Polished Diorite Stairs sind der Schnee. Zwei kleine Gauben je Seite.",
      "Turm in vier Geschossen mit Gesims dazwischen: Portal mit großer Fensterrose, kleine Fenster an den Seiten, Uhr, Glockenstube. Ecken abwechselnd Polished Diorite und Stone Bricks.",
      "Uhr auf drei Seiten: Zifferblatt 5 × 5 aus White Stained Glass, dahinter eine Lage Glowstone, dann leuchtet sie nachts. Zeiger Black Concrete, Ring aus Dark Oak Log 1 Block vorstehend, Block of Gold bei 12, 3, 6 und 9.",
      "Glockenstube mit offenen Bögen, drei Bells unter einem Balken. Leiter im Turm bis ganz nach oben, vom ersten Geschoss geht es auf die Orgelempore.",
      "Turmhelm achteckig, 17 Schichten, mit Bändern aus Deepslate Tiles, vier Ziergiebeln und Ecktürmchen mit Laternen.",
      "Innen: Boden im Schachbrett, sechs Bankreihen aus Dark Oak Stairs, roter Teppich, Dachstuhl aus Dark Oak, zwei Kronleuchter an Iron Chains.",
      "Chor 1 Block erhöht: Altar aus Quartz mit Candles und Gold, dahinter das große Fenster mit dem Stern. Orgel aus Blocks of Iron auf der Empore.",
      "Außen: Weg zum Markt, niedrige Mauer aus Cobblestone Walls, Friedhof und hohe Tannen auf der Rückseite, damit die Längsseite frei bleibt."
    ],
    tipp: "Der Lightning Rod oben zieht Blitze im Umkreis von 128 Blöcken an, kann aber Brennbares direkt daneben anzünden. Deshalb sitzt er auf 2 Blocks of Gold und nicht direkt auf dem Holz. In der Materialliste zählt eine Tür als 2 Blöcke (4 = 2 Türen). Eine Bell läutet beim Anklicken oder per Redstone-Signal.",
    quelle: { text: "Minecraft Wiki: Lightning Rod", url: "https://minecraft.wiki/w/Lightning_Rod" } });
})();
