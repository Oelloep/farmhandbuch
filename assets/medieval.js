/* Weihnachtsdorf im Medieval-Stil (16.12., nach Öllöps Vorlagen): Stein-Sockel, Fachwerk, dicke Schneedächer, rote Akzente, Girlanden.
   Eigene Entwürfe, Inspiration: CloseeDBr (Snowly Market), Graysun (Frosted Bakery), Louisdepoui (Blueman's Fish, Market Stalls), zackmc (Market Stall Ideas).
   Nichts davon ist 1:1 nachgebaut und nichts ist im Spiel getestet. Koordinaten: x Osten, z Süden, y oben, Vorderseite Süden. */
(function () {
  if (!window.HAUS || !window.SANTA) return;
  const { box, ring, fachwerk, schneeBoden, hash, nussknacker } = window.HAUS.h;
  const Model = () => new window.SANTA.Model();
  const SB = "Stone Bricks";

  /* ---------- Bausteine ---------- */
  const stein = (x, y, z) => { const r = hash(x, y, z); return r < 0.45 ? "Cobblestone" : r < 0.72 ? SB : r < 0.88 ? "Andesite" : "Cracked Stone Bricks"; };
  function sockel(M, x0, z0, x1, z1, y0, y1){ for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (x === x0 || x === x1 || z === z0 || z === z1) M.set(x, y, z, stein(x, y, z)); }
  // Fachwerkwand: Dark Oak Log als Balken, Gefache aus Calcite mit etwas White Terracotta
  function fw(M, x0, z0, x1, z1, y0, y1){
    ring(M, x0, z0, x1, z1, y0, y1, "Spruce Planks"); fachwerk(M, x0, z0, x1, z1, y0, y1);
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (M.get(x, y, z) === "Calcite" && hash(x, y + 7, z) < 0.22) M.set(x, y, z, "White Terracotta");
  }
  // Satteldach mit Schnee. axis "z": First läuft Nord-Süd (Giebel vorne/hinten), "x": First Ost-West (Traufe vorne).
  // r = Steigung (1 oder 2 Blöcke pro Schritt), schnee = Anteil Schnee auf der Dachfläche
  function dach(M, x0, x1, z0, z1, y, o = {}){
    const axis = o.axis || "z", r = o.r || 1, st = o.mat || "Dark Oak Stairs", voll = o.voll || "Dark Oak Planks", schnee = o.schnee ?? 0.6, gieb = o.giebel || "fw";
    const P = (a, b, yy, blk) => axis === "z" ? M.set(a, yy, b, blk) : M.set(b, yy, a, blk);
    const [a0, a1, b0, b1] = axis === "z" ? [x0, x1, z0, z1] : [z0, z1, x0, x1];
    const half = Math.ceil((a1 - a0 + 3) / 2); let top = y;
    for (let i = 0; i < half; i++) {
      const al = a0 - 1 + i, ar = a1 + 1 - i;
      for (let k = 0; k < r; k++) {
        const yy = y + i * r + k, oben = k === r - 1; top = yy;
        for (let b = b0 - 1; b <= b1 + 1; b++) for (const a of al === ar ? [al] : [al, ar]) {
          const hs = hash(a * 3 + (axis === "z" ? 1 : 2), yy, b);
          const blk = !oben ? voll : al === ar ? (hs < schnee + 0.25 ? "Snow Block" : voll) : hs < schnee ? "Polished Diorite Stairs" : hs > 0.96 ? "Mangrove Stairs" : st;
          P(a, b, yy, blk);
        }
        for (let a = al + 1; a < ar; a++) for (const b of [b0, b1]) P(a, b, yy, gieb === "fw" ? (a === Math.round((a0 + a1) / 2) || k === 0 && (i % 2 === 0) ? "Dark Oak Log" : "Calcite") : gieb);
      }
    }
    // kleines Giebelfenster vorne und hinten
    const mid = Math.round((a0 + a1) / 2), gy = y + Math.max(1, Math.floor(half * r / 2) - 1);
    if (half > 3) for (const b of [b0, b1]) { P(mid - 1, b, gy, "Glass"); P(mid + 1, b, gy, "Glass"); }
    return top + 1;
  }
  // Girlande entlang einer Linie: Spruce Leaves, rote Kugeln, ab und zu ein Licht
  function girlande(M, pts){ pts.forEach(([x, y, z], i) => M.set(x, y, z, i % 6 === 3 ? "Glowstone" : i % 3 === 0 ? "Red Wool" : "Spruce Leaves")); }
  const linie = (x0, x1, y, z) => { const p = []; for (let x = x0; x <= x1; x++) p.push([x, y, z]); return p; };
  const linieZ = (z0, z1, y, x) => { const p = []; for (let z = z0; z <= z1; z++) p.push([x, y, z]); return p; };
  // Fenster 1 breit, 2 hoch, mit Fensterbank (Trapdoor) außen
  function fenster(M, x, y, z, aussen){ M.set(x, y, z, "Glass"); M.set(x, y + 1, z, "Glass"); if (aussen) M.set(x + aussen[0], y - 1, z + aussen[1], "Spruce Trapdoor"); }
  function laterne(M, x, z, y0 = 1){ box(M, x, y0, z, x, y0 + 2, z, "Dark Oak Fence"); M.set(x, y0 + 3, z, "Lantern"); }
  function kamin(M, x, z, y0, y1){ for (let y = y0; y <= y1; y++) M.set(x, y, z, hash(x, y, z) < 0.5 ? "Cobblestone" : SB); M.set(x, y1 + 1, z, "Campfire"); }
  function zuckerstange(M, x, z, y0, y1){ for (let y = y0; y <= y1; y++) M.set(x, y, z, (y - y0) % 2 ? "White Concrete" : "Red Concrete"); }
  function tanne(M, x, z, h = 9, y = 0){ M.put(window.SANTA.tanne(h, true), x, y, z); }

  /* ---------- Taverne: großes Haus rechts, Turm links, Durchgang dazwischen ---------- */
  function taverne(){
    const M = Model();
    // Durchgang x7..9: unten frei, oben überbaut
    box(M, 7, 0, 4, 9, 0, 10, "Cobblestone");
    box(M, 7, 5, 4, 9, 5, 10, "Dark Oak Planks"); fw(M, 7, 4, 9, 10, 6, 9); box(M, 8, 6, 5, 8, 9, 9, null);
    M.set(7, 4, 10, "Dark Oak Stairs"); M.set(9, 4, 10, "Dark Oak Stairs"); M.set(7, 4, 4, "Dark Oak Stairs"); M.set(9, 4, 4, "Dark Oak Stairs");
    dach(M, 6, 10, 4, 10, 10, { axis: "x", schnee: 0.7 });
    M.set(8, 4, 11, "Lantern");
    // Turm (Westen) x0..6, z3..10
    box(M, 0, 0, 3, 6, 0, 10, SB); sockel(M, 0, 3, 6, 10, 1, 4); fw(M, 0, 3, 6, 10, 5, 13);
    for (const y of [5, 9]) box(M, 1, y, 4, 5, y, 9, "Spruce Planks");
    for (let y = 1; y <= 3; y++) M.set(3, y, 10, null);                                         // Tür
    fenster(M, 3, 6, 10, [0, 1]); fenster(M, 3, 10, 10); fenster(M, 0, 10, 6); fenster(M, 6, 6, 6); fenster(M, 6, 10, 6);
    box(M, 1, 8, 11, 5, 8, 12, "Spruce Planks"); for (let x = 1; x <= 5; x++) { M.set(x, 9, 12, "Red Wool"); } M.set(1, 9, 11, "Red Wool"); M.set(5, 9, 11, "Red Wool"); // roter Balkon
    for (let y = 10; y <= 11; y++) M.set(3, y, 10, "Glass");
    // Turmhelm: steile Pyramide mit Schnee, oben Fence mit Gold
    for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) { const y = 14 + i * 2 + k; for (let z = 2 + i; z <= 11 - i; z++) for (let x = -1 + i; x <= 7 - i; x++) { const rand = x === -1 + i || x === 7 - i || z === 2 + i || z === 11 - i; if (rand) M.set(x, y, z, k === 1 && hash(x, y, z) < 0.55 ? "Polished Diorite Stairs" : "Dark Oak Stairs"); else if (k === 1 && i === 3) M.set(x, y, z, "Snow Block"); } }
    box(M, 3, 22, 6, 3, 24, 6, "Dark Oak Fence"); M.set(3, 25, 6, "Block of Gold");
    // Großes Haus Osten x10..24, z0..12
    box(M, 10, 0, 0, 24, 0, 12, SB); box(M, 11, 0, 1, 23, 0, 11, "Spruce Planks");
    sockel(M, 10, 0, 24, 12, 1, 2); fw(M, 10, 0, 24, 12, 3, 5); 
    box(M, 9, 6, -1, 25, 6, 13, "Dark Oak Planks"); box(M, 10, 7, 0, 24, 10, 12, null); fw(M, 9, -1, 25, 13, 7, 10);   // Obergeschoss kragt 1 Block vor
    for (let y = 1; y <= 3; y++) for (const x of [16, 17, 18]) M.set(x, y, 12, null);                // breite Tür
    box(M, 15, 4, 13, 19, 4, 13, "Dark Oak Slab");                                                // Vordach
    for (const x of [12, 13, 21, 22]) fenster(M, x, 3, 12, [0, 1]);
    for (const x of [11, 14, 20, 23]) fenster(M, x, 8, 13);
    for (const z of [3, 6, 9]) { fenster(M, 24, 3, z); fenster(M, 25, 8, z); }
    const top = dach(M, 9, 25, -1, 13, 11, { axis: "z", schnee: 0.65 });
    girlande(M, linie(10, 24, 6, 14)); girlande(M, linie(10, 24, 10, 14).filter((_, i) => i % 2 === 0));
    kamin(M, 22, 2, 1, top + 1); kamin(M, 12, 2, 7, top - 1);
    // Außentreppe zur Galerie an der Ostseite
    for (let k = 0; k < 7; k++) { M.set(26, 1 + k, 11 - k, "Spruce Stairs"); M.set(26, k, 11 - k, k ? "Dark Oak Fence" : "Spruce Planks"); }
    box(M, 26, 7, 2, 27, 7, 4, "Spruce Planks"); for (let y = 8; y <= 9; y++) M.set(25, y, 3, null);
    // Innen: Schanktheke, Fässer, Tische, Kamin, oben Gästezimmer
    box(M, 12, 1, 4, 15, 1, 4, "Spruce Planks"); box(M, 12, 2, 4, 15, 2, 4, "Spruce Slab"); [[11, 1], [12, 1], [13, 1], [11, 2]].forEach(([x, z]) => { M.set(x, 1, z, "Barrel"); M.set(x, 2, z, "Barrel"); });
    [[19, 5], [19, 9], [22, 7]].forEach(([x, z]) => { M.set(x, 1, z, "Dark Oak Fence"); M.set(x, 2, z, "Spruce Trapdoor"); M.set(x - 1, 1, z, "Spruce Stairs"); M.set(x + 1, 1, z, "Spruce Stairs"); M.set(x, 2, z, "Candle"); });
    box(M, 22, 1, 1, 23, 4, 1, "Bricks"); M.set(22, 1, 2, "Campfire");
    for (const [x, z] of [[14, 7], [20, 3]]) M.set(x, 5, z, "Lantern");
    [[11, 2], [11, 10], [23, 10]].forEach(([x, z]) => M.set(x, 8, z, "Red Bed"));
    // Hof mit Zaun, Kisten, kleinem Stand
    for (let x = 9; x <= 27; x++) M.set(x, 1, 18, x === 17 || x === 18 ? null : "Dark Oak Fence");
    [[11, 16], [12, 16], [11, 15]].forEach(([x, z]) => M.set(x, 1, z, "Barrel")); M.set(23, 1, 16, "Hay Bale"); M.set(24, 1, 16, "Hay Bale"); M.set(23, 2, 16, "Hay Bale");
    laterne(M, 16, 15); laterne(M, 19, 15);
    tanne(M, -6, 0, 12); tanne(M, 28, -4, 10);
    schneeBoden(M, -8, -6, 31, 20);
    return M;
  }

  /* ---------- Bäckerei: Medieval mit Zuckerstangen-Schornstein, Kuchen-Zierleiste, Lichterfenster, Küche ---------- */
  function baeckerei(){
    const M = Model(), W = 12, D = 10;
    box(M, 0, 0, 0, W, 0, D, SB); box(M, 1, 0, 1, W - 1, 0, D - 1, "Spruce Planks");
    sockel(M, 0, 0, W, D, 1, 4); box(M, 0, 5, 0, W, 5, D, "Dark Oak Planks"); fw(M, 0, -1, W, D + 1, 6, 9); box(M, 1, 6, 0, W - 1, 6, D, "Spruce Planks");
    // großes Lichterfenster vorne, eingerahmt von Zuckerstangen
    for (let x = 3; x <= 7; x++) for (let y = 1; y <= 3; y++) M.set(x, y, D, "Glass");
    for (let x = 3; x <= 7; x++) M.set(x, 1, D - 1, x % 2 ? "Hay Bale" : "Cake");
    zuckerstange(M, 2, D + 1, 1, 4); zuckerstange(M, 8, D + 1, 1, 4); box(M, 2, 5, D + 1, 8, 5, D + 1, "White Concrete");
    for (let x = 2; x <= 8; x++) M.set(x, 6, D + 1, x % 2 ? "Cake" : "Spruce Slab");                   // Kuchen-Zierleiste über dem Fenster
    for (let y = 1; y <= 3; y++) M.set(10, y, D, null);                                                // Tür rechts
    M.set(10, 4, D + 1, "Lantern"); box(M, 9, 4, D + 1, 11, 4, D + 1, "Dark Oak Slab");
    for (const x of [2, 5, 8, 10]) fenster(M, x, 7, D + 1, [0, 1]);
    for (const z of [3, 7]) { fenster(M, 0, 2, z); fenster(M, W, 2, z); fenster(M, W, 7, z); }
    const top = dach(M, 0, W, -1, D + 1, 10, { axis: "x", schnee: 0.65 });
    // Gaube mit Fenster vorne
    fw(M, 4, D - 1, 8, D + 1, 10, 12); box(M, 5, 10, D, 7, 12, D, null); fenster(M, 6, 11, D + 1); dach(M, 4, 8, D - 1, D + 2, 13, { axis: "z", schnee: 0.7, giebel: "Calcite" });
    // Ofen-Anbau im Westen mit "Torten"-Dach: Slab-Kante, Cakes, Hay Bales gestuft
    sockel(M, -5, 2, -1, 7, 1, 3); box(M, -4, 0, 3, -1, 0, 6, "Bricks");
    for (const z of [3, 4, 5, 6]) { M.set(-2, 1, z, z % 2 ? "Furnace" : "Smoker"); }
    box(M, -6, 4, 1, -1, 4, 8, "Spruce Slab"); for (let z = 1; z <= 8; z++) { M.set(-6, 5, z, "Cake"); } for (let x = -6; x <= -1; x++) { M.set(x, 5, 1, "Cake"); M.set(x, 5, 8, "Cake"); }
    box(M, -5, 5, 2, -1, 5, 7, "Hay Bale"); box(M, -4, 6, 3, -1, 6, 6, "Hay Bale"); box(M, -3, 7, 4, -1, 7, 5, "Hay Bale");
    // Zuckerstangen-Schornstein über dem Ofen, oben Hay Bale + Campfire für hohen Rauch
    for (let y = 8; y <= top + 3; y++) M.set(-2, y, 4, (y >> 1) % 2 ? "Red Concrete" : "White Concrete");
    M.set(-2, top + 4, 4, "Hay Bale"); M.set(-2, top + 5, 4, "Campfire");
    M.set(-3, top + 3, 4, "Red Concrete"); M.set(-4, top + 3, 4, "White Concrete"); M.set(-4, top + 2, 4, "Red Concrete");   // Haken der Zuckerstange
    // Küche innen: Ofenreihe, Esstisch, Hocker, Laternen unter grüner Decke mit roten Beeren
    for (let x = 1; x <= 4; x++) M.set(x, 1, 1, x % 2 ? "Smoker" : "Furnace"); M.set(5, 1, 1, "Chest"); M.set(6, 1, 1, "Barrel"); M.set(1, 2, 1, "Barrel");
    box(M, 4, 1, 5, 7, 1, 6, "Stripped Dark Oak Log"); box(M, 4, 2, 5, 7, 2, 6, "White Carpet"); M.set(5, 2, 5, "Cake"); M.set(6, 2, 6, "Candle");
    for (const [x, z] of [[3, 5], [3, 6], [8, 5], [8, 6]]) M.set(x, 1, z, "Red Wool");
    for (let x = 2; x <= 9; x++) for (let z = 2; z <= 8; z++) if (hash(x, 4, z) < 0.35) M.set(x, 4, z, hash(x, 9, z) < 0.25 ? "Red Wool" : "Spruce Leaves");
    M.set(5, 3, 5, "Lantern"); M.set(9, 3, 3, "Lantern");
    girlande(M, linie(0, W, 5, D + 2));
    // Vorplatz: Bank, Brotkisten, Zuckerstangen-Laterne
    M.set(0, 1, D + 3, "Spruce Stairs"); M.set(1, 1, D + 3, "Spruce Stairs"); M.set(12, 1, D + 3, "Barrel"); M.set(12, 2, D + 3, "Hay Bale");
    zuckerstange(M, 14, D + 2, 1, 4); M.set(14, 5, D + 2, "Red Concrete"); M.set(15, 5, D + 2, "White Concrete"); M.set(15, 4, D + 2, "Lantern");
    tanne(M, 15, -4, 8);
    schneeBoden(M, -8, -4, 18, D + 6);
    return M;
  }

  /* ---------- Fischer: Stelzenhaus mit rotem Dach, Fisch-Schild, Ruderboot ---------- */
  function fischer(){
    const M = Model();
    box(M, -6, -4, -4, 18, -1, 20, "Water");
    for (let x = 0; x <= 12; x += 3) for (let z = 0; z <= 12; z += 4) box(M, x, -4, z, x, 0, z, "Spruce Log");
    box(M, 0, 0, 0, 12, 0, 12, "Spruce Planks"); for (let x = 0; x <= 12; x++) for (const z of [0, 12]) M.set(x, 0, z, "Stripped Spruce Log");
    for (let x = 0; x <= 12; x += 3) for (const z of [0, 12]) M.set(x, 1, z, "Spruce Log");             // Poller am Rand
    // Haus 7 × 7 mit steilem A-Dach
    const x0 = 3, x1 = 9, z0 = 2, z1 = 8;
    box(M, x0, 1, z0, x1, 1, z1, "Spruce Planks"); ring(M, x0, z0, x1, z1, 1, 4, "Spruce Planks");
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) box(M, x, 1, z, x, 5, z, "Stripped Dark Oak Log");
    for (let y = 1; y <= 3; y++) M.set(6, y, z1, null); fenster(M, 4, 2, z1, [0, 1]); fenster(M, 8, 2, z1, [0, 1]); fenster(M, x1, 2, 5); fenster(M, x0, 2, 5);
    M.set(6, 4, z1 + 1, "Cyan Terracotta"); M.set(5, 4, z1 + 1, "Spruce Slab"); M.set(7, 4, z1 + 1, "Spruce Slab");   // Schild über der Tür
    const top = dach(M, x0, x1, z0, z1, 5, { axis: "z", r: 2, mat: "Mangrove Stairs", voll: "Mangrove Planks", schnee: 0.45, giebel: "fw" });
    // gekreuzte Giebelbalken wie Hörner
    for (const z of [z0 - 2, z1 + 2]) { M.set(5, top, z, "Dark Oak Fence"); M.set(7, top, z, "Dark Oak Fence"); M.set(4, top + 1, z, "Dark Oak Fence"); M.set(8, top + 1, z, "Dark Oak Fence"); }
    kamin(M, 8, 3, 2, top);
    // Fisch-Schild am Ausleger im Westen
    for (let x = -3; x <= x0; x++) M.set(x, 9, 5, "Stripped Dark Oak Log");
    M.set(-3, 8, 5, "Iron Bars");
    [[-4, 7], [-3, 7], [-2, 7], [-3, 6], [-4, 5], [-3, 5], [-2, 5], [-3, 4], [-4, 3], [-2, 3]].forEach(([x, y], i) => M.set(x, y, 5, i === 2 ? "Light Blue Terracotta" : "Light Blue Concrete"));
    M.set(-2, 6, 5, "White Concrete");
    // Deck: Fässer, Netze, Kisten, Weihnachtsdeko
    [[1, 2], [1, 3], [2, 2]].forEach(([x, z]) => M.set(x, 1, z, "Barrel")); M.set(1, 2, 2, "Barrel"); M.set(11, 1, 10, "Chest"); M.set(10, 1, 10, "Packed Ice"); M.set(10, 2, 10, "Cyan Terracotta");
    girlande(M, linie(x0, x1, 4, z1 + 1).filter((_, i) => i !== 3));
    laterne(M, 0, 12); laterne(M, 12, 12); M.set(11, 1, 2, "Red Wool"); M.set(11, 1, 3, "Green Wool"); M.set(11, 2, 2, "Yellow Wool");
    // Steg nach Süden und kleiner Anleger unten mit Ruderboot
    box(M, 5, 0, 13, 7, 0, 19, "Spruce Planks"); for (let z = 14; z <= 19; z += 3) for (const x of [5, 7]) box(M, x, -4, z, x, -1, z, "Spruce Log");
    for (let z = 16; z <= 19; z++) M.set(8, -1, z, "Spruce Slab");
    const boot = [[10, 15], [10, 16], [10, 17], [10, 18], [11, 15], [11, 18], [12, 15], [12, 16], [12, 17], [12, 18], [11, 14], [11, 19]];
    boot.forEach(([x, z]) => M.set(x, -1, z, "Spruce Planks")); M.set(11, -1, 16, "Spruce Slab"); M.set(11, -1, 17, "Spruce Slab"); M.set(11, -2, 16, "Spruce Planks"); M.set(11, -2, 17, "Spruce Planks");
    return M;
  }

  /* ---------- Marktstände in Weihnachtsfarben ---------- */
  const DACH = { rw: ["Red Wool", "White Wool"], gw: ["Green Wool", "White Wool"], rg: ["Red Wool", "Green Wool"], ry: ["Red Wool", "Yellow Wool"] };
  function stand(farben, waren){
    const M = Model(), [a, b] = DACH[farben];
    for (let z = -1; z <= 5; z++) for (let x = -1; x <= 5; x++) M.set(x, 0, z, hash(x, 0, z) < 0.6 ? "Spruce Planks" : "Coarse Dirt");
    for (const [x, z] of [[0, 0], [4, 0], [0, 3], [4, 3]]) box(M, x, 1, z, x, 3, z, "Spruce Log");
    box(M, 1, 1, 3, 3, 1, 3, "Spruce Planks"); box(M, 1, 1, 0, 3, 1, 0, "Barrel");                    // Theke vorn, Regal hinten
    box(M, 1, 2, 0, 3, 2, 0, "Spruce Slab");
    // Streifendach in zwei Stufen, Schnee obendrauf
    for (let x = -1; x <= 5; x++) { for (let z = -1; z <= 1; z++) M.set(x, 5, z, x % 2 ? a : b); for (let z = 2; z <= 4; z++) M.set(x, 4, z, x % 2 ? a : b); }
    for (let x = -1; x <= 5; x++) for (let z = -1; z <= 4; z++) { const y = z <= 1 ? 6 : 5; if (hash(x, y, z) < 0.3) M.set(x, y, z, "Snow Block"); }
    box(M, 0, 4, 0, 4, 4, 1, "Spruce Planks"); box(M, 1, 4, 0, 3, 4, 1, null);
    girlande(M, linie(-1, 5, 3, 5).map(([x, y, z]) => [x, y, z]));
    M.set(-1, 3, 5, "Lantern"); M.set(5, 3, 5, "Lantern");
    waren(M);
    return M;
  }
  const geschenk = (M, x, y, z, c) => M.set(x, y, z, c);
  const STAENDE = [
    { id: "stand-geschenke", name: "Stand: Geschenke", f: "rw", kurz: "Rot-weißer Stand voller Geschenke, gestapelt auf Theke, Regal und davor.",
      w: M => { [[1, "Red Wool"], [2, "Green Wool"], [3, "Yellow Wool"]].forEach(([x, c]) => { geschenk(M, x, 2, 3, c); }); M.set(2, 3, 0, "Red Wool"); M.set(1, 3, 0, "Green Wool"); [[5, 3, "Red Wool"], [5, 4, "Green Wool"], [6, 4, "Yellow Wool"]].forEach(([x, z, c]) => M.set(x, 1, z, c)); M.set(5, 2, 4, "Red Wool"); } },
    { id: "stand-suesses", name: "Stand: Lebkuchen und Süßes", f: "rg", kurz: "Lebkuchen, Kuchen und Zuckerstangen. Rot-grünes Dach, Zuckerstangen an den Ecken.",
      w: M => { M.set(1, 2, 3, "Cake"); M.set(2, 2, 3, "Brown Terracotta"); M.set(3, 2, 3, "Cake"); M.set(1, 3, 0, "Brown Terracotta"); M.set(3, 3, 0, "Brown Terracotta"); zuckerstange(M, -1, 4, 1, 3); zuckerstange(M, 5, 4, 1, 3); } },
    { id: "marktstand", name: "Stand: Glühwein", f: "ry", kurz: "Glühweinstand mit Kessel über dem Feuer, Fässern und Stehtischen davor. Rot-goldenes Dach.",
      w: M => { M.set(2, 1, 1, "Campfire"); M.set(2, 2, 1, "Cauldron"); M.set(1, 1, 1, "Barrel"); M.set(3, 1, 1, "Barrel"); M.set(1, 2, 3, "Candle"); for (const x of [0, 4]) { M.set(x, 1, 7, "Dark Oak Fence"); M.set(x, 2, 7, "Spruce Slab"); } } },
    { id: "stand-gold", name: "Stand: Goldschmied", f: "ry", kurz: "Goldschmied mit Gold auf der Theke, Amboss, Glocke und verschlossener Truhe.",
      w: M => { M.set(1, 2, 3, "Block of Gold"); M.set(3, 2, 3, "Bell"); M.set(2, 1, 1, "Anvil"); M.set(3, 1, 1, "Chest"); M.set(1, 3, 0, "Block of Gold"); M.set(2, 2, 3, "Candle"); } },
    { id: "stand-florist", name: "Stand: Florist", f: "gw", kurz: "Weihnachtssterne (Poppy), Mistelzweige und Kränze. Grün-weißes Dach, Pflanzkästen vorne.",
      w: M => { for (let x = 1; x <= 3; x++) { M.set(x, 1, 4, "Moss Block"); M.set(x, 2, 4, "Poppy"); } M.set(1, 2, 3, "Spruce Leaves"); M.set(3, 2, 3, "Spruce Leaves"); M.set(2, 3, 0, "Spruce Leaves"); M.set(2, 3, 1, "Red Wool"); } },
    { id: "stand-fischer", name: "Stand: Fischer", f: "gw", kurz: "Fisch auf Eis, Wasserbottich aus Fässern, Netze. Grün-weißes Dach.",
      w: M => { for (let x = 1; x <= 3; x++) M.set(x, 2, 3, x === 2 ? "Cyan Terracotta" : "Packed Ice"); for (const [x, z] of [[5, 2], [6, 2], [5, 3], [6, 3]]) M.set(x, 1, z, "Barrel"); M.set(6, 1, 4, "Water"); M.set(2, 3, 0, "Cyan Terracotta"); } },
    { id: "stand-metzger", name: "Stand: Metzger", f: "rw", kurz: "Würstchen vom Grill, Schinken unter dem Dach, Hackklotz. Rot-weißes Dach.",
      w: M => { M.set(2, 1, 1, "Smoker"); M.set(1, 2, 3, "Brown Terracotta"); M.set(3, 2, 3, "Red Terracotta"); M.set(2, 2, 3, "Stripped Spruce Log"); for (const x of [1, 3]) { M.set(x, 3, 2, "Iron Bars"); } M.set(1, 3, 1, "Red Terracotta"); M.set(3, 3, 1, "Red Terracotta"); } },
    { id: "stand-kerzen", name: "Stand: Kerzen und Laternen", f: "rg", kurz: "Kerzen in allen Größen, Laternen unter dem Dach, Lichterbogen im Regal.",
      w: M => { for (let x = 1; x <= 3; x++) M.set(x, 2, 3, "Candle"); M.set(1, 3, 0, "Candle"); M.set(3, 3, 0, "Candle"); M.set(2, 3, 0, "Soul Lantern"); M.set(1, 3, 2, "Lantern"); M.set(3, 3, 2, "Lantern"); } }
  ];

  /* ---------- Wohnhäuser ---------- */
  function wohnKlein(){
    const M = Model(), W = 7, D = 8;
    box(M, 0, 0, 0, W, 0, D, SB); box(M, 1, 0, 1, W - 1, 0, D - 1, "Spruce Planks");
    sockel(M, 0, 0, W, D, 1, 1); fw(M, 0, 0, W, D, 2, 4);
    for (let y = 1; y <= 3; y++) M.set(3, y, D, null); fenster(M, 5, 2, D, [0, 1]); fenster(M, 1, 2, D, [0, 1]); fenster(M, W, 2, 4); fenster(M, 0, 2, 4);
    const top = dach(M, 0, W, 0, D, 5, { axis: "z", schnee: 0.7 });
    kamin(M, 6, 2, 1, top); M.set(3, 4, D + 1, "Spruce Leaves"); M.set(3, 5, D + 1, "Red Wool");           // Türkranz
    girlande(M, linie(0, W, 4, D + 1).filter(([x]) => x !== 3)); laterne(M, 5, D + 3);
    box(M, 1, 1, 2, 2, 1, 2, "Red Bed"); M.set(5, 1, 2, "Furnace"); M.set(6, 1, 2, "Chest"); M.set(4, 3, 4, "Lantern"); tanne(M, 1, 3, 4, 1);
    tanne(M, -6, D - 2, 8); schneeBoden(M, -7, -3, W + 4, D + 5);
    return M;
  }
  function wohnMittel(){
    const M = Model(), W = 9, D = 10;
    box(M, 0, 0, 0, W, 0, D, SB); box(M, 1, 0, 1, W - 1, 0, D - 1, "Spruce Planks");
    sockel(M, 0, 0, W, D, 1, 4); box(M, 0, 5, 0, W, 5, D, "Dark Oak Planks"); fw(M, 0, -1, W, D + 1, 6, 9); box(M, 1, 6, 0, W - 1, 6, D, "Spruce Planks");
    for (let y = 1; y <= 3; y++) M.set(4, y, D, null); fenster(M, 2, 2, D, [0, 1]); fenster(M, 7, 2, D, [0, 1]);
    for (const x of [1, 4, 7]) fenster(M, x, 7, D + 1, [0, 1]); for (const z of [3, 7]) { fenster(M, 0, 2, z); fenster(M, W, 2, z); }
    const top = dach(M, 0, W, -1, D + 1, 10, { axis: "x", schnee: 0.7 });
    fw(M, 3, D - 1, 6, D + 1, 10, 11); box(M, 4, 10, D, 5, 11, D, null); M.set(4, 10, D + 1, "Glass"); M.set(5, 10, D + 1, "Glass"); dach(M, 3, 6, D - 1, D + 2, 12, { axis: "z", schnee: 0.8, giebel: "Calcite" });
    kamin(M, 1, 2, 1, top + 1); girlande(M, linie(0, W, 5, D + 1)); M.set(4, 4, D + 1, "Lantern");
    M.set(2, 1, 2, "Crafting Table"); M.set(3, 1, 2, "Furnace"); box(M, 6, 1, 2, 8, 1, 2, "Chest"); box(M, 6, 1, 6, 7, 1, 6, "Dark Oak Planks"); M.set(6, 2, 6, "Candle");
    box(M, 1, 7, 2, 2, 7, 2, "Red Bed"); box(M, 7, 7, 2, 8, 7, 2, "Red Bed"); M.set(5, 7, 5, "Red Carpet"); M.set(4, 9, 5, "Lantern");
    for (let x = -2; x <= W + 2; x++) M.set(x, 1, D + 5, x === 4 ? null : "Spruce Fence"); laterne(M, 3, D + 6); laterne(M, 5, D + 6);
    tanne(M, W + 4, 1, 9); schneeBoden(M, -3, -3, W + 9, D + 8);
    return M;
  }
  function wohnGross(){
    const M = Model();
    // Haupthaus 13 × 9, zwei Geschosse, dazu Flügel 7 × 7 nach Süden (L-Form)
    box(M, 0, 0, 0, 12, 0, 8, SB); sockel(M, 0, 0, 12, 8, 1, 4); box(M, 0, 5, 0, 12, 5, 8, "Dark Oak Planks"); fw(M, -1, 0, 13, 8, 6, 9);
    box(M, 0, 6, 1, 12, 6, 7, "Spruce Planks");
    box(M, 6, 0, 8, 12, 0, 15, SB); sockel(M, 6, 8, 12, 15, 1, 4); box(M, 6, 5, 8, 12, 5, 15, "Dark Oak Planks"); fw(M, 6, 8, 12, 16, 6, 9); box(M, 7, 6, 9, 11, 6, 15, "Spruce Planks");
    box(M, 7, 1, 8, 11, 4, 8, null); box(M, 7, 6, 8, 11, 9, 8, null);
    for (let y = 1; y <= 3; y++) M.set(3, y, 8, null); fenster(M, 1, 2, 8, [0, 1]); fenster(M, 5, 2, 8, [0, 1]);
    for (const x of [7, 9, 11]) fenster(M, x, 2, 15, [0, 1]); fenster(M, 9, 7, 16, [0, 1]); fenster(M, 7, 7, 16); fenster(M, 11, 7, 16);
    for (const x of [1, 3, 5]) fenster(M, x, 7, 8); for (const z of [2, 5]) { fenster(M, -1, 7, z); fenster(M, 0, 2, z); }
    box(M, 7, 6, 17, 11, 6, 18, "Spruce Planks"); for (let x = 7; x <= 11; x++) M.set(x, 7, 18, "Red Wool"); M.set(7, 7, 17, "Red Wool"); M.set(11, 7, 17, "Red Wool");   // Balkon mit rotem Tuch
    for (let y = 7; y <= 8; y++) M.set(9, y, 16, null);
    const t1 = dach(M, -1, 13, 0, 8, 10, { axis: "x", schnee: 0.7 }); dach(M, 6, 12, 7, 16, 10, { axis: "z", schnee: 0.7 });
    kamin(M, 1, 1, 1, t1 + 1); kamin(M, 11, 1, 1, t1 + 1);
    girlande(M, linie(-1, 5, 5, 9)); girlande(M, linieZ(9, 16, 5, 13)); girlande(M, linie(6, 12, 5, 17).filter(([x]) => x < 7 || x > 11));
    // innen: Wohnstube mit Kamin, Baum, Tafel
    box(M, 1, 1, 1, 2, 4, 1, "Bricks"); M.set(1, 1, 2, "Campfire"); for (let x = 3; x <= 6; x++) M.set(x, 1, 4, "Red Wool"); tanne(M, 9, 9, 5, 1);
    box(M, 8, 1, 3, 10, 1, 3, "Dark Oak Planks"); M.set(9, 2, 3, "Cake"); M.set(5, 4, 4, "Lantern");
    [[1, 2], [4, 2], [10, 2]].forEach(([x, z]) => M.set(x, 7, z, "Red Bed"));
    for (let x = -3; x <= 16; x++) { M.set(x, 1, 21, x === 3 ? null : "Spruce Fence"); } for (let z = 10; z <= 21; z++) { M.set(-3, 1, z, "Spruce Fence"); M.set(16, 1, z, "Spruce Fence"); }
    laterne(M, 2, 19); laterne(M, 4, 19); tanne(M, -1, 12, 8); tanne(M, 14, -6, 10);
    schneeBoden(M, -5, -8, 19, 23);
    return M;
  }
  function lebkuchenHaus(){
    const M = Model(), W = 9, D = 10, T = "Terracotta", BT = "Brown Terracotta";
    box(M, 0, 0, 0, W, 0, D, "White Concrete");
    for (let y = 1; y <= 5; y++) for (let z = 0; z <= D; z++) for (let x = 0; x <= W; x++) if (x === 0 || x === W || z === 0 || z === D) M.set(x, y, z, y === 3 ? "White Concrete" : (x + y + z) % 5 === 0 ? BT : T);
    for (const [x, z] of [[0, D], [W, D], [0, 0], [W, 0]]) zuckerstange(M, x, z, 1, 6);                    // Zuckerstangen-Ecken
    for (let y = 1; y <= 3; y++) M.set(4, y, D, null); M.set(5, 1, D, null); M.set(5, 2, D, null); M.set(5, 3, D, null);
    for (const x of [2, 7]) { M.set(x, 2, D, "Glass"); M.set(x, 4, D, "Glass"); M.set(x, 5, D, "Glass"); }
    for (const z of [3, 7]) { M.set(0, 4, z, "Glass"); M.set(W, 4, z, "Glass"); }
    // Dach: dunkler Keks mit weißem Zuckerguss an Kanten und First
    const half = Math.ceil((W + 3) / 2);
    for (let i = 0; i < half; i++) { const xl = -1 + i, xr = W + 1 - i, y = 6 + i;
      for (let z = -1; z <= D + 1; z++) for (const x of xl === xr ? [xl] : [xl, xr]) M.set(x, y, z, z === -1 || z === D + 1 || xl === xr ? "White Concrete" : (z % 3 === 0 ? "Brown Terracotta" : "Dark Oak Stairs"));
      for (let x = xl + 1; x < xr; x++) for (const z of [0, D]) M.set(x, y, z, x === 4 || x === 5 ? (y === 8 ? "Glass" : T) : T); }
    for (const [x, y] of [[2, 6], [7, 6], [4, 9], [5, 9]]) M.set(x, y, D + 1, "Red Concrete");          // Bonbons am Giebel
    for (let x = 0; x <= W; x++) M.set(x, 6, D + 2, x % 2 ? "White Concrete" : null);                    // Zuckerguss-Tropfen
    M.set(4, 4, D + 1, "Spruce Leaves"); M.set(5, 4, D + 1, "Spruce Leaves"); M.set(4, 5, D + 1, "Red Wool");
    for (let x = 3; x <= 6; x++) M.set(x, 0, D + 1, "White Concrete"); for (let x = 3; x <= 6; x++) M.set(x, 0, D + 2, "White Concrete");
    zuckerstange(M, 2, D + 3, 1, 3); zuckerstange(M, 7, D + 3, 1, 3); M.set(2, 4, D + 3, "Red Concrete"); M.set(7, 4, D + 3, "Red Concrete");
    M.set(2, 1, 2, "Red Bed"); M.set(7, 1, 2, "Furnace"); M.set(6, 1, 2, "Chest"); M.set(4, 4, 5, "Lantern"); tanne(M, 6, 5, 4, 1);
    tanne(M, -6, 3, 8); schneeBoden(M, -7, -3, W + 4, D + 6);
    return M;
  }

  window.MEDIEVAL = { stein, sockel, fw, dach, girlande, linie, linieZ, fenster, laterne, kamin, zuckerstange, tanne, wohnGross };
  /* ---------- Bestehende Einträge ersetzen und neue anhängen ---------- */
  const IT = window.HAUS.items, byId = id => IT.find(i => i.id === id);
  const set = (id, patch) => { const i = byId(id); if (i) Object.assign(i, patch); };
  set("taverne", { m: taverne, name: "Taverne mit Turm und Durchgang", gross: true,
    insp: "CloseeDBr, „Snowly Market“ (großes Haus und Turm getauscht, größer)",
    kurz: "Große Fachwerk-Taverne (28 × 14): rechts das Haupthaus mit Schanktheke, Tischen, Kamin und Gästezimmern, links ein Turm mit rotem Balkon und spitzem Schneehelm, dazwischen ein überbauter Durchgang. Außentreppe, Hof mit Zaun und Laternen.",
    schritte: ["Fläche etwa 40 × 27. Turm 7 × 8 links, 3 breiter Durchgang, Haupthaus 15 × 13 rechts.", "Sockel aus gemischtem Stein (Cobblestone, Stone Bricks, Andesite, ein paar Cracked Stone Bricks), beim Turm 4 hoch, beim Haus 2 hoch.", "Darüber Fachwerk: Dark Oak Log als Balken, Calcite als Gefache, ab und zu White Terracotta. Alle 4 Blöcke ein Pfosten, jedes zweite Feld mit Strebe.", "Obergeschoss des Hauses kragt rundum 1 Block vor. Darunter Girlanden aus Spruce Leaves mit roter Wolle und Glowstone.", "Dach: Dark Oak Stairs, gut die Hälfte als Polished Diorite Stairs (Schnee), First aus Snow Block. Giebel in Fachwerk mit kleinen Fenstern.", "Turm: roter Balkon aus Red Wool, steiler Helm in 4 Stufen, oben Fence und Block of Gold.", "Durchgang 4 hoch frei, darüber ein Fachwerk-Zimmer mit eigenem Schneedach.", "Innen Schanktheke mit Fässern, Tische aus Fence und Trapdoor mit Candles, Kamin, oben Betten. Außentreppe an der Ostseite.", "Hof: Zaun, Fässer, Hay Bales, zwei Laternen am Eingang, Tannen."],
    tipp: "Das Vorkragen des Obergeschosses macht viel aus: die Wand oben 1 Block weiter außen setzen als unten. Polished Diorite Stairs sehen auf dunklen Dächern wie liegender Schnee aus." });
  set("baeckerei", { m: baeckerei, name: "Bäckerei",
    insp: "Graysun, „Frosted Bakery“ (nur Schornstein-, Fenster- und Kuchen-Idee, Medieval statt Lebkuchen)",
    kurz: "Medieval-Bäckerei mit Steinsockel und Fachwerk, großem Lichterfenster zwischen Zuckerstangen, Kuchen-Zierleiste, Ofen-Anbau mit Torten-Dach, Zuckerstangen-Schornstein und gemütlicher Küche innen.",
    schritte: ["Grundfläche 13 × 11, Sockel 4 hoch aus gemischtem Stein, darüber Fachwerk, das Obergeschoss kragt vorne und hinten 1 Block vor.", "Vorne ein 5 × 3 großes Fenster, links und rechts Zuckerstangen-Säulen (Red und White Concrete im Wechsel), darüber eine Leiste aus Cakes und Spruce Slabs.", "Dach mit Traufe nach vorne, Schnee wie bei allen Häusern, vorne eine kleine Gaube mit Fenster.", "Ofen-Anbau im Westen: Furnaces und Smoker, Dach als Torte: Spruce-Slab-Kante, rundum Cakes, darüber Hay Bales gestuft.", "Schornstein über dem Ofen-Anbau in Rot-Weiß gestreift mit Haken oben. Ganz oben Hay Bale und Campfire, dann steigt der Rauch etwa 24 Blöcke.", "Küche innen: Ofenreihe, Esstisch aus Stripped Dark Oak Log mit White Carpet, Hocker aus Red Wool, Decke mit Spruce Leaves und roten Beeren, Laternen.", "Vorplatz mit Bank, Brotkiste, Zuckerstangen-Laterne."],
    tipp: "Cakes auf einer Slab-Kante wirken wie eine Zierleiste aus Zuckerguss. Wer Kuchen sparen will, nimmt White Carpet auf Slabs." });
  set("fischerei", { m: fischer, name: "Fischerhaus auf Stelzen",
    insp: "Louisdepoui, „Blueman's Fish“ (Dach in Dunkelrot statt Türkis)",
    kurz: "Fischerhaus auf einer Stelzen-Plattform im Wasser: steiles A-Dach in Dunkelrot mit Schnee, gekreuzte Giebelbalken, Fisch-Schild am Ausleger, Steg mit Anleger und Ruderboot.",
    schritte: ["Spruce Logs als Stelzen alle 3 bis 4 Blöcke bis zum Grund, Plattform 13 × 13 aus Spruce Planks mit Stripped-Log-Rand.", "Haus 7 × 7 aus Planks mit dunklen Eckpfosten, Fenster mit Fensterbank, Schild aus Cyan Terracotta über der Tür.", "Steiles Dach (2 hoch pro Schritt) aus Mangrove Stairs und Mangrove Planks, etwa die Hälfte Schnee. An den Giebeln gekreuzte Dark Oak Fences.", "Ausleger im Westen aus Stripped Dark Oak Log, daran ein Fisch aus Cyan und Light Blue Terracotta an Iron Bars.", "Deck mit Fässern, Fisch auf Eis, Geschenken, Girlande unter der Traufe, Laternen an den Ecken.", "Steg nach Süden, unten ein kleiner Anleger und ein Ruderboot aus Planks und Slabs."],
    tipp: "Ein echtes Boot (Oak Boat) kann man an den Anleger setzen, es treibt aber weg. Das gebaute Ruderboot bleibt liegen." });
  const fab = byId("toyshop");
  if (fab) { const alt = fab.m; fab.m = () => { const M = alt(); girlande(M, linie(9, 23, 5, 31)); zuckerstange(M, 8, 31, 1, 6); zuckerstange(M, 24, 31, 1, 6); M.set(8, 7, 31, "Lantern"); M.set(24, 7, 31, "Lantern"); return M; };
    fab.insp = "Toy Shop im Stil der übrigen Dorfhäuser, Ideen aus Öllöps Vorlagen (Girlanden, Zuckerstangen)"; }
  STAENDE.forEach(s => {
    const item = { id: s.id, kat: "marktplatz", kind: "deko", quelle: null, name: s.name, kurz: s.kurz + " Grundfläche 5 × 4 mit Dachüberstand.", m: () => stand(s.f, s.w),
      insp: "zackmc „Market Stall Ideas“ und Louisdepoui „Market Stalls“ (nur Ideen, Farben auf Weihnachten umgestellt)",
      schritte: ["Boden aus Spruce Planks und Coarse Dirt gemischt, 4 Pfosten aus Spruce Log, 3 hoch.", "Vorne Theke aus Planks, hinten Regal aus Barrels mit Slab obendrauf.", "Dach in zwei Stufen aus Wolle im Streifen, vorne tiefer als hinten. Gut die Hälfte mit Snow Block bedecken.", "Unter der vorderen Dachkante eine Girlande, Laternen an beiden Ecken.", "Waren nach Art des Stands aufstellen."],
      tipp: "Wolle brennt: Laternen nicht direkt unter die Wolle hängen, sondern an die Pfosten. Mehrere Stände im Halbkreis um die große Tanne wirken wie ein echter Markt." };
    const alt = byId(s.id); if (alt) Object.assign(alt, item); else IT.push(item);
  });
  [["wohn-klein", "Wohnhaus klein", wohnKlein, "Kleines Fachwerkhaus 8 × 9 mit Steinsockel, Schneedach, Kamin, Türkranz und Girlande. Innen Bett, Ofen, Kiste und ein kleiner Baum."],
   ["wohn-mittel", "Wohnhaus mittel", wohnMittel, "Zweistöckiges Fachwerkhaus 10 × 11, Obergeschoss kragt vor, Gaube mit Fenster, Kamin, Garten mit Zaun und Laternen."],
   ["wohn-gross", "Wohnhaus groß", wohnGross, "Großes Haus in L-Form mit zwei Kaminen, rotem Balkon, Wohnstube mit Kamin und Baum, Schlafzimmern oben und eingezäuntem Garten."],
   ["lebkuchen-haus", "Lebkuchen-Wohnhaus", lebkuchenHaus, "Wohnhaus als Lebkuchenhaus: Terracotta-Wände, Zuckerguss-Band, Zuckerstangen an den Ecken, dunkles Keks-Dach mit weißen Kanten und Bonbons."]
  ].forEach(([id, name, m, kurz]) => IT.push({ id, kat: "exterior", kind: "haus", name, m, kurz, insp: id === "lebkuchen-haus" ? "Öllöps Vorlagen (Lebkuchenhäuser am Markt)" : "CloseeDBr „Snowly Market“ (Stil)",
    schritte: id === "lebkuchen-haus" ? ["Wände aus Terracotta mit einzelnen Brown Terracotta, auf halber Höhe ein Band aus White Concrete als Zuckerguss.", "Ecken als Zuckerstangen: Red und White Concrete im Wechsel, etwas höher als die Wand.", "Dach aus Dark Oak Stairs mit Brown-Terracotta-Streifen, Kanten und First aus White Concrete.", "Bonbons aus Red Concrete am Giebel, Zuckerguss-Tropfen unter der Traufe.", "Weg aus White Concrete, zwei kleine Zuckerstangen am Eingang."] :
      ["Sockel aus gemischtem Stein, darüber Fachwerk (Dark Oak Log und Calcite).", "Fenster mit Spruce-Trapdoor-Fensterbank, Tür in der Mitte.", "Steiles Dach aus Dark Oak Stairs mit viel Schnee (Polished Diorite Stairs, First Snow Block).", "Kamin aus Cobblestone und Stone Bricks mit Campfire obendrauf.", "Girlande unter der Traufe, Türkranz, Laternen, Tanne im Garten."],
    tipp: "Häuser leicht unterschiedlich drehen und verschieden groß bauen, dann wirkt das Dorf gewachsen statt geplant." }));
})();
