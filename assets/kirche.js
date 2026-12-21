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
  const CX = 6, TZ = 19, MZ = 8;                              // Mittelachse, Mitte des Turms, Mitte des Querhauses
  // Dachhöhe je Reihe von der Traufe (außen) zum First: unten flach auslaufend, dann 2 hoch pro Schritt
  const DACH = [9, 10, 11, 13, 15, 17, 19, 21, 22], QDACH = [9, 10, 12, 14, 16];
  const dachY = x => DACH[8 - Math.abs(x - CX)];
  // Bauteil, zu dem jeder gesetzte Block gehört (für die Auswahl auf der Seite). Der letzte Setzer gewinnt.
  let teil = "rohbau";
  const als = (t, fn) => { const alt = teil; teil = teil === "turm" ? alt : t; fn(); teil = alt; };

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
    [".Y.", "BYB", "LRL", "BYB", "BBB"], [".Y.", "RYR", "OWO", "RYR", "RRR"],
    [".Y.", "GYG", "IRI", "GYG", "GGG"], [".Y.", "PYP", "MLM", "PYP", "PPP"]
  ];
  const CH2 = { B, L, Y, R, O, G, I, P, M, W };
  // Setzt ein Glasbild; f(u, y) liefert die Koordinaten, u = 0 ist die Fenstermitte, y0 = unterste Zeile
  function glasbild(K, zeilen, y0, f){
    zeilen.forEach((z, i) => [...z].forEach((c, j) => { if (CH2[c]) { const [x, yy, zz] = f(j - (z.length - 1) / 2, y0 + zeilen.length - 1 - i); K.set(x, yy, zz, CH2[c]); } }));
  }
  // Nische in 2 dicker Wand: außen offen, innen Glas, unten schräge Fensterbank, außen Bogen aus dunklem Stein.
  // f(u, y, t): t = 0 innere Wandlage, 1 äußere Wandlage, 2 vor der Wand
  const spitzfenster = (...a) => als("fenster", () => spitzfensterBauen(...a));
  function spitzfensterBauen(K, zeilen, y0, f){
    const h = zeilen.length, top = y0 + h - 1;
    for (let u = -1; u <= 1; u++) for (let y = y0; y <= top; y++) if (!(y === top && u)) K.set(...f(u, y, 1), null);
    glasbild(K, zeilen, y0, (u, y) => f(u, y, 0));
    for (let u = -1; u <= 1; u++) { K.set(...f(u, y0 - 1, 1), ST); K.set(...f(u, y0 - 1, 2), ST); }
    for (const u of [-1, 1]) K.set(...f(u, top, 1), ST);
    K.set(...f(-1, top + 0, 2), "Deepslate Brick Stairs"); K.set(...f(1, top, 2), "Deepslate Brick Stairs"); K.set(...f(0, top + 1, 2), CH);
  }

  /* ---------- Langhaus ---------- */
  function langhaus(K){
    box(K, 0, 0, 0, 12, 0, 16, SB);
    for (let z = 1; z <= 15; z++) for (let x = 1; x <= 11; x++) K.set(x, 0, z, x === 4 || x === 8 ? PD : (x + z) % 2 ? PA : "Smooth Stone");
    mauer(K, 0, 1, 0, 12, 10, 16); box(K, 2, 1, 2, 10, 10, 14, null);
    als("dach", () => {                                        // Dach als Schale, Dachkanten aus Stein
      for (let z = -1; z <= 17; z++) for (let i = 0; i <= 8; i++) for (const x of i === 8 ? [CX] : [CX - 8 + i, CX + 8 - i]) {
        const unten = i ? DACH[i - 1] + 1 : DACH[0], kante = z === -1 || z === 17;
        for (let y = unten; y <= DACH[i]; y++) K.set(x, y, z, kante ? (y === DACH[i] ? ST : SB) : dachstein(x, y, z, y === DACH[i]));
      }
    });
    for (const z of [0, 16]) for (let x = 0; x <= 12; x++) for (let y = 11; y < dachY(x) - (x === CX ? 0 : 1); y++) if (!K.get(x, y, z)) K.set(x, y, z, stein(x, y, z));
    als("dach", () => {
      // Schalung innen: verdeckt die Rückseite der Schneeblöcke
      for (let i = 2; i < 8; i++) for (let z = 1; z <= 15; z++) for (const x of [CX - 7 + i, CX + 7 - i]) if (!K.get(x, DACH[i], z)) K.set(x, DACH[i], z, HOLZ);
      for (let z = -1; z <= 15; z++) { K.set(CX, 22, z, "Deepslate Tiles"); K.set(CX, 23, z, z === -1 || z % 4 === 3 ? "Stone Brick Wall" : "Deepslate Tile Slab"); }
      K.set(CX, 24, -1, "Block of Gold");
    });
  }

  // Eine Längsseite. s = 1 Marktseite (Osten) mit Seitenportal, s = -1 Rückseite mit Taufkapelle
  function laengsseite(K, s){
    const X = x => s > 0 ? x : 12 - x, set = (x, y, z, b) => K.set(X(x), y, z, b);
    als("details", () => {
      for (let z = 0; z <= 16; z++) {                          // Sockelleiste und Traufgesims
        set(13, 1, z, stein(X(13), 1, z)); set(13, 2, z, "Stone Brick Slab");
        set(13, 9, z, z % 2 ? HELL : BALKEN);
      }
      [0, 4, 12, 16].forEach(z => {                            // Strebepfeiler, zweimal abgestuft
        for (let y = 1; y <= 8; y++) set(13, y, z, y === 8 ? CH : y % 3 === 0 ? HELL : stein(X(13), y, z));
        for (let y = 1; y <= 4; y++) set(14, y, z, y === 1 ? "Cobblestone" : stein(X(14), y, z));
        set(14, 5, z, ST);
      });
    });
    [2, 14].forEach((z, i) => spitzfenster(K, FENSTER[s > 0 ? i : 3 - i], 4, (u, y, t) => [X(11 + t), y, z + u]));
    // Querhaus: eigener Giebel, Wand 2 dick
    for (let x = 13; x <= 15; x++) for (let z = MZ - 3; z <= MZ + 3; z++) {
      const a = Math.abs(z - MZ), front = x >= 14;
      K.set(X(x), 0, z, a < 3 && !front ? ((x + z) % 2 ? PA : "Smooth Stone") : SB);
      for (let y = 1; y <= QDACH[4 - a] - 1; y++) set(x, y, z, front || a === 3 ? stein(X(x), y, z) : null);
    }
    for (let z = MZ - 2; z <= MZ + 2; z++) for (const x of [11, 12]) for (let y = 1; y <= 9; y++) set(x, y, z, y === 9 && Math.abs(z - MZ) === 2 ? stein(X(x), y, z) : null); // Durchgang ins Langhaus
    als("innen", () => { for (const z of [MZ - 2, MZ + 2]) for (let y = 1; y <= 9; y++) set(11, y, z, y === 1 ? PA : BALKEN); });
    als("dach", () => {
      for (let i = 0; i <= 4; i++) for (const z of i === 4 ? [MZ] : [MZ - 4 + i, MZ + 4 - i]) for (let x = 16; x >= 7; x--) {
        const unten = i ? QDACH[i - 1] + 1 : QDACH[0];
        if (x <= 12 && (QDACH[i] < dachY(x) || i === 0)) break;
        for (let y = unten; y <= QDACH[i]; y++) set(x, y, z, x === 16 ? (y === QDACH[i] ? ST : SB) : dachstein(X(x), y, z, y === QDACH[i]));
        if (i === 4) { set(x, 16, z, "Deepslate Tiles"); if (x === 16 || 17 > dachY(x)) set(x, 17, z, x === 16 ? "Block of Gold" : "Deepslate Tile Slab"); }
      }
      // Unter dem Querdach das Langhausdach öffnen, damit das Querhaus innen hoch wirkt
      for (let z = MZ - 2; z <= MZ + 2; z++) { const a = Math.abs(z - MZ);
        for (const x of [12, 13]) for (let y = x === 13 ? 9 : 10; y <= QDACH[3 - a]; y++) set(x, y, z, null); }
      for (const a of [-2, -1, 1, 2]) for (let x = 10; x <= 13; x++) { const y = QDACH[3 - Math.abs(a)]; if (y > 10 && !K.get(X(x), y, MZ + a)) set(x, y, MZ + a, HOLZ); }
    });
    als("fenster", () => {                                     // Rosenfenster, Durchmesser 5, innen Glas und außen Nische
      for (let u = -2; u <= 2; u++) for (let v = -2; v <= 2; v++) {
        const d = u * u + v * v; if (d > 5) continue;
        set(15, 9 + v, MZ + u, null);
        set(14, 9 + v, MZ + u, d === 0 ? Y : d === 1 ? R : d === 2 ? O : d === 4 ? L : (u + v) % 2 ? (Math.abs(u) === 2 ? B : P) : B);
      }
      for (let u = -2; u <= 2; u++) set(16, 6, MZ + u, Math.abs(u) === 2 ? "Deepslate Brick Stairs" : ST);
      set(16, 12, MZ, CH); set(16, 11, MZ - 1, "Deepslate Brick Stairs"); set(16, 11, MZ + 1, "Deepslate Brick Stairs"); set(15, 14, MZ, Y); set(14, 14, MZ, "Glowstone");
      if (s > 0) {                                             // Seitenportal zum Marktplatz: Nische mit Tür
        for (let u = -1; u <= 1; u++) { for (let y = 1; y <= 3; y++) { set(15, y, MZ + u, null); set(14, y, MZ + u, !u ? (y < 3 ? "Dark Oak Door" : Y) : y < 3 ? BALKEN : R); } set(15, 4, MZ + u, u ? ST : null); }
        set(14, 4, MZ, O); set(15, 5, MZ, CH);
      } else for (const u of [-1, 1]) for (let y = 2; y <= 4; y++) { set(15, y, MZ + u, null); set(14, y, MZ + u, y === 4 ? Y : y === 3 ? L : B); }  // Taufkapelle
    });
    als("details", () => {
      for (const z of [MZ - 3, MZ + 3]) { for (let y = 1; y <= 7; y++) set(16, y, z, y === 1 ? PD : y === 7 ? CH : y % 2 ? HELL : SB); set(16, 8, z, ST); }
      if (s < 0) return;
      for (const z of [MZ - 2, MZ + 2]) { for (let y = 1; y <= 3; y++) set(16, y, z, y === 1 ? PD : "Stone Brick Wall"); set(16, 4, z, CH); set(16, 5, z, "Red Wool"); K.set(17, 5, z, ZAUN); K.set(17, 4, z, "Lantern"); }
      set(16, 5, MZ - 1, ST); set(16, 5, MZ + 1, ST); set(16, 5, MZ, "Spruce Leaves");
    });
  }

  function chorfenster(K){                                      // Nordgiebel: großes Fenster mit Stern über der Krippe
    const bild = ["..Y..", ".BYB.", "BYWYB", "LBYBL", "BLBLB", "PBLBP", "PRBOP", "BRYOB", "GIYIG", "GGGGG"];
    const h = bild.length, y0 = 4;
    for (let y = 11; y <= 14; y++) for (let x = 3; x <= 9; x++) if (!K.get(x, y, 1) && !(y === 14 && Math.abs(x - CX) > 1)) K.set(x, y, 1, stein(x, y, 1)); // innere Lage bis über die Fensterspitze
    als("fenster", () => {
      bild.forEach((r, i) => [...r].forEach((c, j) => { if (c !== ".") K.set(CX - 2 + j, y0 + h - 1 - i, 0, null); }));
      glasbild(K, bild, y0, (u, y) => [CX + u, y, 1]);
      for (let x = CX - 3; x <= CX + 3; x++) K.set(x, 3, -1, ST);
      for (const [u, y] of [[3, 11], [2, 12], [1, 13]]) for (const e of [-1, 1]) K.set(CX + e * u, y, -1, "Deepslate Brick Stairs");
      K.set(CX, 14, -1, CH);
      for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) K.set(CX + u, 17 + v, 0, u && v ? CH : u || v ? L : Y);        // kleine Rosette im Giebel
    });
    als("details", () => {
      for (const x of [0, 2, 10, 12]) { for (let y = 1; y <= 7; y++) K.set(x, y, -1, y % 3 === 0 ? HELL : stein(x, y, -1)); K.set(x, 8, -1, ST); }
      for (let x = 0; x <= 12; x++) if (K.get(x, 15, 0) && !K.get(x, 15, -1)) K.set(x, 15, -1, "Stone Brick Slab");
    });
  }

  /* ---------- Turm ---------- */
  // Punkt auf einer Turmseite: Seite 0 Süden, 1 Westen, 2 Norden, 3 Osten; u nach rechts (von außen gesehen), t = Abstand vor der Wand
  const turm = (k, u, y, t) => { const d = 3 + t; return k === 0 ? [CX + u, y, TZ + d] : k === 1 ? [CX - d, y, TZ + u] : k === 2 ? [CX - u, y, TZ - d] : [CX + d, y, TZ - u]; };
  function gesims(K, y, seiten = [0, 1, 3]){
    seiten.forEach(k => { for (let u = -4; u <= 4; u++) { const [x, , z] = turm(k, u, y, 1); if (z >= 17 || seiten.includes(2)) K.set(x, y, z, HELL); } });
  }
  function uhr(K, k){                                          // Zifferblatt 5 × 5 aus Wolle, quadratischer Holzrahmen steht 1 Block vor
    for (let u = -3; u <= 3; u++) for (let v = -3; v <= 3; v++) {
      if (Math.abs(u) === 3 || Math.abs(v) === 3) K.set(...turm(k, u, 17 + v, 1), BALKEN);
      else K.set(...turm(k, u, 17 + v, 0), "White Wool");
    }
    [[0, 0, "Block of Gold"], [0, 1], [0, 2], [1, 0]].forEach(([u, v, b]) => K.set(...turm(k, u, 17 + v, 0), b || "Black Wool")); // Zeiger auf 3 Uhr
  }
  // Bewusst schlicht: glatte Wände, drei Gesimse, Pyramidendach nach einer festen Regel
  function kirchturm(K){
    mauer(K, 3, 0, 16, 9, 27, 22); box(K, 5, 1, 18, 7, 21, 20, null); box(K, 4, 23, 17, 8, 27, 21, null);
    for (const [x, z] of [[3, 16], [9, 16], [3, 22], [9, 22]]) box(K, x, 1, z, x, 27, z, PA);                        // glatte Ecken
    for (const y of [6, 13]) box(K, 5, y, 18, 7, y, 20, HOLZ);
    box(K, 5, 0, 18, 7, 0, 22, PA); box(K, 4, 22, 17, 8, 22, 21, HOLZ);
    gesims(K, 13); gesims(K, 21);
    for (const k of [1, 3]) {                                  // schmales Seitenfenster
      for (let y = 4; y <= 8; y++) { K.set(...turm(k, 0, y, 0), null); K.set(...turm(k, 0, y, -1), y === 8 ? Y : y % 2 ? B : L); }
      K.set(...turm(k, 0, 3, 0), ST); K.set(...turm(k, 0, 9, 1), CH);
    }
    spitzfenster(K, FENSTER[0], 7, (u, y, t) => turm(0, u, y, t - 1));
    for (const x of [2, 10]) for (let y = 14; y <= 16; y++) K.set(x, y, 17, null);                                     // Dachkante vor der Uhr weglassen
    for (const k of [0, 1, 3]) uhr(K, k);
    // Glockenstube: eine offene Bogenöffnung je Seite, eine Glocke
    for (const k of [0, 1, 2, 3]) {
      for (let u = -1; u <= 1; u++) for (let y = 23; y <= 26; y++) K.set(...turm(k, u, y, 0), y === 23 ? ZAUN : null);
      K.set(...turm(k, -1, 26, 0), ST); K.set(...turm(k, 1, 26, 0), ST);
    }
    box(K, 4, 27, TZ, 8, 27, TZ, BALKEN); K.set(CX, 26, TZ, "Bell");
    gesims(K, 28, [0, 1, 2, 3]); box(K, 3, 28, 16, 9, 28, 22, HOLZ);
    // Dach: quadratische Ringe 9, 7, 5, 3 breit, jeder 3 hoch, danach die Spitze. Innen greift jeder Ring 1 Block tiefer.
    for (let r = 4; r >= 1; r--) for (let h = r === 4 ? 0 : -1; h < 3; h++) for (let a = -r; a <= r; a++) for (let c = -r; c <= r; c++)
      if (Math.max(Math.abs(a), Math.abs(c)) === r) K.set(CX + a, 29 + (4 - r) * 3 + h, TZ + c, h === 2 ? DST : HOLZ);
    box(K, CX, 40, TZ, CX, 42, TZ, HOLZ); box(K, CX, 43, TZ, CX, 44, TZ, "Block of Gold"); K.set(CX, 45, TZ, "Lightning Rod");
    // Portal: Nische mit Tür, zwei Laternen
    for (let u = -1; u <= 1; u++) for (let y = 1; y <= 4; y++) { K.set(CX + u, y, 22, null); K.set(CX + u, y, 21, u === 0 ? (y < 3 ? "Dark Oak Door" : y === 3 ? Y : O) : y < 3 ? BALKEN : R); }
    K.set(CX - 1, 4, 22, ST); K.set(CX + 1, 4, 22, ST);
    for (const u of [-3, 3]) { K.set(CX + u, 4, 23, ZAUN); K.set(CX + u, 3, 23, "Lantern"); }
    // Durchgang vom Turm ins Langhaus, darüber der Zugang zur Orgelempore, Leiter bis zur Glocke
    for (let z = 15; z <= 17; z++) { for (let u = -1; u <= 1; u++) for (let y = 1; y <= 4; y++) K.set(CX + u, y, z, y === 4 && u ? ST : null); for (let y = 7; y <= 8; y++) K.set(CX, y, z, null); }
    for (let y = 1; y <= 22; y++) K.set(5, y, 18, "Ladder");
    K.set(CX, 5, TZ, "Lantern"); K.set(CX, 12, TZ, "Lantern"); K.set(7, 23, 20, "Lantern");
  }

  /* ---------- Innenraum ---------- */
  function innen(K){
    for (const z of [4, 12]) {                                 // Holzpfeiler und offener Dachstuhl
      for (const x of [2, 10]) { for (let y = 1; y <= 9; y++) K.set(x, y, z, y === 1 ? PA : BALKEN); const i = x === 2 ? 3 : 9; K.set(i, 9, z, DST); K.set(i, 6, z, ZAUN); K.set(i, 5, z, "Lantern"); }
      box(K, 2, 10, z, 10, 10, z, BALKEN); box(K, CX, 11, z, CX, 20, z, "Stripped Dark Oak Log");
      for (let i = 0; i < 3; i++) for (const y of [11 + i, 12 + i]) { K.set(3 + i, y, z, y === 11 + i ? HOLZ : DST); K.set(9 - i, y, z, y === 11 + i ? HOLZ : DST); }
      box(K, 4, 14, z, 8, 14, z, BALKEN);
    }
    // Chor: 1 Block erhöht, Stufe davor
    for (let z = 2; z <= 4; z++) for (let x = 2; x <= 10; x++) if (!K.get(x, 1, z)) K.set(x, 1, z, (x + z) % 2 ? PA : "Smooth Stone");
    for (let x = 3; x <= 9; x++) K.set(x, 1, 5, ST);
    box(K, 5, 2, 3, 7, 2, 3, "Block of Quartz"); K.set(4, 2, 3, "Chiseled Quartz Block"); K.set(8, 2, 3, "Chiseled Quartz Block"); K.set(CX, 2, 3, "Block of Gold");
    [4, 8].forEach(x => K.set(x, 3, 3, "Candle")); [5, 6, 7].forEach(x => K.set(x, 3, 3, x === 6 ? "Red Carpet" : "White Carpet"));
    box(K, 3, 2, 2, 9, 2, 2, BALKEN); box(K, 3, 3, 2, 9, 3, 2, HOLZ); [3, 6, 9].forEach(x => K.set(x, 3, 2, "Block of Gold")); [4, 5, 7, 8].forEach(x => K.set(x, 4, 2, "Candle"));
    for (const x of [2, 10]) { K.set(x, 2, 3, ZAUN); K.set(x, 3, 3, ZAUN); K.set(x, 4, 3, "Candle"); }
    K.set(3, 2, 4, "Lectern"); K.set(9, 2, 4, "Spruce Leaves"); K.set(9, 3, 4, "Spruce Leaves"); K.set(9, 4, 4, "Ochre Froglight"); K.set(CX, 2, 4, "Red Carpet");
    // Teppich und 4 Bankreihen, dazwischen der Quergang vom Seitenportal zur Taufkapelle
    for (let z = 6; z <= 20; z++) for (let x = 5; x <= 7; x++) if (!K.get(x, 1, z)) K.set(x, 1, z, x === CX ? "Red Carpet" : "Yellow Carpet");
    for (const z of [7, 9, 11, 13]) for (const x of [3, 4, 8, 9]) K.set(x, 1, z, DST);
    for (let x = -1; x <= 13; x++) if (!K.get(x, 1, MZ)) K.set(x, 1, MZ, "Red Carpet");
    // Leuchter in der Mitte: Kette vom First, Kreuz aus Fences, Kerzen oben, Laternen unten
    box(K, CX, 9, MZ, CX, 20, MZ, "Iron Chain"); K.set(CX, 8, MZ, ZAUN);
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { K.set(CX + dx, 8, MZ + dz, ZAUN); K.set(CX + dx, 7, MZ + dz, "Lantern"); K.set(CX + 2 * dx, 8, MZ + 2 * dz, ZAUN); K.set(CX + 2 * dx, 9, MZ + 2 * dz, "Candle"); }
    // Orgelempore über dem Eingang, Zugang vom ersten Turmgeschoss
    box(K, 2, 6, 13, 10, 6, 14, HOLZ); for (let x = 2; x <= 10; x++) { K.set(x, 7, 13, x % 4 === 2 ? BALKEN : ZAUN); if (x !== CX) K.set(x, 5, 13, x === 3 || x === 9 ? "Red Wool" : "Spruce Leaves"); }
    [[3, 9], [4, 10], [5, 11], [7, 11], [8, 10], [9, 9]].forEach(([x, y]) => { K.set(x, 7, 14, BALKEN); box(K, x, 8, 14, x, y, 14, "Block of Iron"); });
    // Taufkapelle im Westen, Blumen am Seitenportal
    K.set(0, 1, MZ, CH); K.set(0, 2, MZ, "Cauldron"); for (const z of [MZ - 2, MZ + 2]) { K.set(-1, 1, z, HOLZ); K.set(-1, 2, z, "Candle"); K.set(0, 1, z, "Dark Oak Slab"); K.set(12, 1, z, "Barrel"); K.set(12, 2, z, "Poppy"); }
  }

  function kirche(){
    const K = Model(), von = new Map(), setzen = K.set.bind(K);
    K.set = (x, y, z, b) => { setzen(x, y, z, b); if (b) von.set(K.key(x, y, z), teil); else von.delete(K.key(x, y, z)); };
    const baue = (t, fn) => { teil = t; fn(); teil = "rohbau"; };
    baue("rohbau", () => { langhaus(K); laengsseite(K, 1); laengsseite(K, -1); chorfenster(K); });
    baue("turm", () => kirchturm(K)); baue("innen", () => innen(K));
    // Sockel: 1 Block breiter als alles, was unten steht. In der Länge bleibt es bei 25 (z = -1 bis 23).
    const G = Model(); G.teil = new Map();
    const setG = (x, y, z, b, t) => { G.set(x, y, z, b); G.teil.set(G.key(x, y, z), t); };
    const fuss = []; K.each((x, y, z, b) => { setG(x, y + 1, z, b, y ? von.get(K.key(x, y, z)) : "rohbau"); if (y <= 1) fuss.push([x, z]); });
    fuss.forEach(([x, z]) => { for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) { const a = x + dx, c = z + dz;
      if (c >= -1 && c <= 23 && !G.get(a, 1, c)) setG(a, 1, c, hash(a, 1, c) < 0.5 ? "Cobblestone" : hash(c, a, 1) < 0.3 ? "Mossy Stone Bricks" : SB, "rohbau"); } });
    for (let x = 4; x <= 8; x++) setG(x, 1, 23, ST, "rohbau"); for (let z = MZ - 2; z <= MZ + 2; z++) setG(17, 1, z, ST, "rohbau");   // Stufen vor den Portalen
    return G;
  }

  const IT = window.HAUS.items, krippe = IT.findIndex(i => i.id === "krippe");
  IT.splice(krippe < 0 ? IT.length : krippe, 0, { id: "kirche", kat: "kirche", kind: "haus", gross: true, name: "Kirche", m: kirche,
    insp: "Gotische Dorfkirchen allgemein, Aufbau nach Öllöps Wunsch vom 21.12.",
    kurz: "Medieval-Kirche aus Stein und Dark Oak, 25 Blöcke lang inklusive Turm. Hohes Spitzdach, Buntglasfenster, schlichter 7 × 7 Turm mit drei Uhren und Glocke, Seitenportal zum Marktplatz. Innen Bänke, Altar, Orgelempore, Taufkapelle und Leuchter.",
    fakten: [["Größe", "Gesamtlänge 25 inklusive Turm, Dachkante und Stufe. Langhaus 13 breit, mit Querhaus und Sockel 23. Turm 7 × 7."],
      ["Höhe", "First auf Schicht 23, Spitze des Lightning Rod auf Schicht 46."],
      ["Lage", "Im Schichtplan ist der Turm unten und die Marktseite rechts. Im Dorf ist die Kirche um 90° gedreht: Turm im Westen, Längsseite mit Seitenportal zum Marktplatz."],
      ["Reihenfolge", "Rohbau, Dach, Turm, Fenster und Türen, Außendetails, Innenraum. Jeder Schritt hat oben einen eigenen Knopf."]],
    teile: [
      { id: "alle", name: "Ganze Kirche", info: "Alles zusammen, zum Anschauen und Vergleichen." },
      { id: "huelle", name: "Nur Außenhaut", tags: ["rohbau", "dach", "turm", "fenster", "details"], info: "Die komplette Kirche ohne Einrichtung." },
      { id: "rohbau", name: "1 · Rohbau", tags: ["rohbau"], info: "Hier anfangen: Sockel, Boden, Mauern und Giebel. Die Löcher für Fenster und Türen sind schon frei. Die Steinmischung ist egal, nur Stone Bricks geht auch. Einzelne Steine oben in den Giebeln hängen ohne Fenster in der Luft: Hilfsblock drunter und später wegnehmen." },
      { id: "dach", name: "2 · Dach", tags: ["dach"], info: "Spitzdach über Langhaus und Querhaus, sitzt auf dem Rohbau." },
      { id: "turm", name: "3 · Turm", tags: ["turm"], info: "Der ganze Turm mit Portal, Fenstern, Uhren, Glocke, Turmdach und Leiter. Er steht auf dem Sockel und schließt die Lücke in der Südwand." },
      { id: "fenster", name: "4 · Fenster und Türen", tags: ["fenster"], info: "Buntglas, Fensterbänke, Bögen und das Seitenportal, passend in die Löcher im Rohbau." },
      { id: "details", name: "5 · Außendetails", tags: ["details"], info: "Strebepfeiler, Gesimse und Sockelleiste. Bringt die Tiefe, geht auch später." },
      { id: "innen", name: "6 · Innenraum", tags: ["innen"], info: "Holzpfeiler, Dachstuhl, Bänke, Altar, Orgelempore, Leuchter und Taufkapelle." }
    ],
    schritte: [
      "Rohbau: Sockel nach Schicht 1 auslegen, dann die Mauern 2 dick hochziehen. Vor allem Stone Bricks, dazwischen Andesite, Cobblestone und Cracked Stone Bricks. Fenster- und Türlöcher frei lassen.",
      "Rohbau Querhaus: in der Mitte beider Längsseiten 7 breit, 3 Blöcke vorstehend, mit eigenem Giebel.",
      "Dach: außen anfangen. Erst zweimal 1 hoch und 1 nach innen, dann immer 2 hoch und 1 nach innen, bis sich beide Seiten treffen. Unten Planks, oben Stairs mit der hohen Seite zur Mitte. Die weißen Stairs sind Schnee und können weg.",
      "Turm: glatter Kasten 7 × 7, Wände 2 dick, Ecken aus Polished Andesite. Helle Ringe aus Polished Diorite auf Schicht 14, 22 und 29. Innen eine Ladder bis zur Glocke.",
      "Uhr auf drei Seiten: 5 × 5 White Wool, Zeiger aus Black Wool, Mitte Block of Gold, Rahmen aus Dark Oak Log 1 Block vorstehend.",
      "Turmdach, eine Regel: quadratischer Ring 9 breit, 3 hoch. Dann 7, 5 und 3 breit, jeder wieder 3 hoch. Obere Reihe immer Dark Oak Stairs. Oben in der Mitte 2 Planks, 2 Blocks of Gold und der Lightning Rod.",
      "Fenster: Buntglas in die innere Mauerlage setzen, die äußere bleibt offen. Farben aus dem Plan oder frei wählen.",
      "Außendetails: Strebepfeiler unten 2 vorstehend, ab Schicht 7 nur noch 1. Dazu Sockelleiste und Gesims unter der Dachkante.",
      "Innenraum: erst Pfeiler und Dachstuhl, dann Teppich, Bänke und Altar, zum Schluss Empore und Leuchter."
    ],
    tipp: "Bau ein Gerüst aus Scaffolding oder Dirt um den Turm, bevor du über Schicht 12 gehst. Lass die 2 Blocks of Gold unter dem Lightning Rod nicht weg: Ein Einschlag kann Holz direkt daneben anzünden. In der Materialliste zählt eine Tür als 2 Blöcke (4 = 2 Türen).",
    quelle: { text: "Minecraft Wiki: Lightning Rod", url: "https://minecraft.wiki/w/Lightning_Rod" } });
})();
