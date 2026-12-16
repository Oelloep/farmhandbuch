/* Dorfgebäude und Weihnachts-Deko als einzelne Baupläne (#deko-<id>).
   Eigene Entwürfe im Dorfstil (Spruce + Stone Bricks, hohe Dächer, Wände 2 dick), nicht im Spiel getestet.
   Koordinaten: x Osten, z Süden, y oben. Vorderseite = Süden. Nutzt window.SANTA.Model. */
window.HAUS = (() => {
  const Model = () => new window.SANTA.Model();
  const box = (M, x0, y0, z0, x1, y1, z1, b) => { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) M.set(x, y, z, b); };
  const ring = (M, x0, z0, x1, z1, y0, y1, b) => { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (x === x0 || x === x1 || z === z0 || z === z1) M.set(x, y, z, b); };
  // Satteldach, First in Nord-Süd-Richtung, 1 Block Überstand, Giebel vorn und hinten
  function dach(M, x0, x1, z0, z1, y, mat = "Spruce Stairs", giebel = "Spruce Planks"){
    const half = Math.ceil((x1 - x0 + 2) / 2);
    for (let i = 0; i < half; i++) {
      const xl = x0 - 1 + i, xr = x1 + 1 - i;
      for (let z = z0 - 1; z <= z1 + 1; z++) { M.set(xl, y + i, z, mat); M.set(xr, y + i, z, mat); }
      for (let x = xl + 1; x < xr; x++) { M.set(x, y + i, z0, giebel); M.set(x, y + i, z1, giebel); }
    }
    return y + half;
  }
  const fromRows = (leg, layers) => { const M = Model(); layers.forEach((rows, y) => rows.forEach((r, z) => [...r].forEach((ch, x) => { if (leg[ch]) M.set(x, y + 1, z, leg[ch]); }))); return M; };

  /* ---------- Gemeinsame Aufwertung: Texturmix, Fachwerk, Schneereste ---------- */
  const hash = (x, y, z) => { let h = (x * 73856093) ^ (y * 19349663) ^ (z * 83492791); h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  // Stein bekommt Risse und Bruchstein, Dächer dunkle Stufen und weiße Schneereste, der First eine Schneehaube
  function verschoenern(M){
    const top = (x, y, z) => !M.get(x, y + 1, z);
    const ch = [];
    M.each((x, y, z, b) => {
      const r = hash(x, y, z);
      if (b === "Stone Bricks" && y >= 0) ch.push([x, y, z, r < 0.12 ? "Cracked Stone Bricks" : r < 0.2 ? "Andesite" : r < 0.26 ? "Cobblestone" : b]);
      else if (b === "Bricks" && r < 0.1) ch.push([x, y, z, "Brick Stairs"]);
      else if ((b === "Spruce Stairs" || b === "Stone Brick Stairs") && top(x, y, z)) {
        ch.push([x, y, z, r < 0.55 ? "Polished Diorite Stairs" : r < 0.8 && b === "Spruce Stairs" ? "Dark Oak Stairs" : b]);
      }
    });
    ch.forEach(([x, y, z, b]) => M.set(x, y, z, b));
    return M;
  }
  // Fachwerk auf eine Wand aus Spruce Planks: dunkle Balken, helle Gefache, jedes zweite Feld mit Strebe
  function fachwerk(M, x0, z0, x1, z1, y0, y1){
    for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      if (!(x === x0 || x === x1 || z === z0 || z === z1)) continue;
      if (M.get(x, y, z) !== "Spruce Planks") continue;
      const a = (x === x0 || x === x1) ? z - z0 : x - x0, f = Math.floor(a / 4), o = a % 4, h = y - y0;
      const balken = o === 0 || y === y0 || (y === y1 && y1 - y0 >= 3) || (f % 2 === 0 && o === h && h > 0 && h < 3);
      M.set(x, y, z, balken ? "Dark Oak Log" : "Calcite");
    }
  }
  // Blumenkasten unter einem Fenster (außen): Trapdoor-Rahmen mit Spruce Leaves und Poppy
  const kasten = (M, x, y, z) => { M.set(x, y, z, "Spruce Trapdoor"); };
  const schneeBoden = (M, x0, z0, x1, z1) => { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (!M.get(x, 0, z)) M.set(x, 0, z, hash(x, 0, z) < 0.15 ? "Packed Ice" : "Snow Block"); };

  /* ---------- Spielzeugfabrik mit Toy Shop ---------- */
  function spielzeugfabrik(){
    const M = Model(), W = 32, D = 20, BR = "Bricks", SB = "Stone Bricks";
    // Halle: Sockel aus Stein, Ziegelwände 12 hoch, Pfeiler alle 4 Blöcke
    box(M, 0, 0, 0, W, 0, D, "Polished Andesite");
    for (let z = 1; z < D; z++) for (let x = 1; x < W; x++) if ((x + z) % 2 === 0) M.set(x, 0, z, "Smooth Stone");
    ring(M, 0, 0, W, D, 1, 12, BR); ring(M, 0, 0, W, D, 1, 2, SB);
    for (let x = 0; x <= W; x += 4) for (const z of [0, D]) box(M, x, 1, z, x, 12, z, SB);
    for (let z = 0; z <= D; z += 4) for (const x of [0, W]) box(M, x, 1, z, x, 12, z, SB);
    // hohe Fabrikfenster zwischen den Pfeilern
    for (let x = 2; x < W; x += 4) for (let y = 4; y <= 10; y++) { M.set(x, y, 0, "Glass"); if (x < 8 || x > 24) M.set(x, y, D, "Glass"); }
    for (let z = 2; z < D; z += 4) for (let y = 4; y <= 10; y++) { M.set(0, y, z, "Glass"); M.set(W, y, z, "Glass"); }
    // Sheddach: 4 Zähne, steile Glasseite nach Norden, Schräge nach Süden
    for (let t = 0; t < 4; t++) {
      const z0 = t * 5;
      for (let i = 0; i <= 5; i++) {
        const z = z0 + i, yTop = 17 - i;
        for (let x = 0; x <= W; x++) {
          if (z > D) continue;
          M.set(x, yTop, z, x === 0 || x === W ? BR : "Spruce Stairs");
          if (i === 0) for (let y = 13; y < 17; y++) M.set(x, y, z, x === 0 || x === W ? BR : x % 4 === 0 ? "Dark Oak Log" : "Glass");
          if (x === 0 || x === W) for (let y = 13; y < yTop; y++) M.set(x, y, z, BR);
        }
      }
    }
    // Zwei Fertigungsstraßen (Ost nach West), Spielzeug auf dem Band
    const toys = ["Red Wool", "Yellow Concrete", "Light Blue Wool", "Lime Concrete", "Pink Wool", "Purple Wool"];
    for (const z of [6, 13]) for (let x = 3; x <= 26; x++) {
      M.set(x, 1, z, x % 3 ? "Smooth Stone Slab" : "Iron Bars");
      M.set(x, 2, z, x % 3 === 1 ? toys[(x + z) % toys.length] : "Black Carpet");
    }
    // Stationen über dem Band: Stanze (Piston), Lackierer (Dispenser), Prüfer (Observer)
    [[6, "Piston"], [12, "Dispenser"], [18, "Observer"], [24, "Piston"]].forEach(([x, b]) => { for (const z of [6, 13]) { M.set(x, 4, z, b); M.set(x, 3, z - 1, "Iron Bars"); M.set(x, 4, z - 1, "Iron Bars"); M.set(x, 3, z + 1, "Iron Bars"); M.set(x, 4, z + 1, "Iron Bars"); } });
    // Werkstatt-Ecke: Teddy-Näherei mit Looms und Wolle, Holzwerkstatt mit Stonecutter
    [[2, 9], [3, 9], [4, 9]].forEach(([x, z]) => M.set(x, 1, z, "Loom")); M.set(2, 1, 10, "Brown Wool"); M.set(3, 1, 10, "White Wool"); M.set(2, 2, 10, "Brown Wool");
    [[28, 9], [29, 9]].forEach(([x, z]) => M.set(x, 1, z, "Crafting Table")); M.set(30, 1, 9, "Stonecutter"); M.set(28, 1, 11, "Anvil"); box(M, 29, 1, 11, 30, 2, 11, "Spruce Log");
    // Verpackung am Ostende: Geschenke, Kisten, Trichter-Rutsche
    for (const z of [5, 12]) { M.set(27, 2, z + 1, "Hopper"); M.set(27, 1, z + 1, "Chest"); }
    [[28, 3], [29, 3], [30, 3], [28, 16], [29, 16], [30, 17]].forEach(([x, z], i) => { M.set(x, 1, z, i % 2 ? "Red Wool" : "Green Wool"); if (i % 3 === 0) M.set(x, 2, z, "Yellow Wool"); });
    // Galerie mit Büro an der Nordwand, Leiter hoch
    box(M, 1, 6, 1, W - 1, 6, 3, "Spruce Planks"); for (let x = 1; x < W; x++) M.set(x, 7, 4, x % 2 ? "Spruce Fence" : "Iron Bars"); M.set(16, 7, 4, null);
    for (let y = 1; y <= 6; y++) M.set(16, y, 5, "Ladder"); M.set(16, 7, 5, null);
    M.set(10, 7, 2, "Lectern"); M.set(20, 7, 2, "Lectern"); M.set(12, 7, 1, "Chiseled Bookshelf"); M.set(13, 7, 1, "Chiseled Bookshelf"); M.set(22, 7, 2, "Chest");
    for (let x = 4; x <= 28; x += 8) for (const z of [8, 15]) { M.set(x, 12, z, "Iron Bars"); M.set(x, 11, z, "Lantern"); }
    // Schornsteine mit Zuckerstangen-Ringen, Rauch per Hay Bale + Campfire
    for (const [cx, cz] of [[3, -2], [8, -2]]) { box(M, cx - 1, 0, cz - 1, cx + 1, 0, cz + 1, SB); for (let y = 1; y <= 24; y++) for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) if (dx || dz) M.set(cx + dx, y, cz + dz, y > 18 ? ((y % 2) ? "Red Concrete" : "White Concrete") : BR); M.set(cx, 23, cz, "Hay Bale"); M.set(cx, 24, cz, "Campfire"); }
    // Verladerampe Ost: Plattform, Dach auf Pfosten, Schienen hinaus, Schlitten zum Beladen
    box(M, W + 1, 0, 3, W + 9, 1, 17, SB); box(M, W + 1, 1, 4, W + 9, 1, 16, "Spruce Planks");
    for (let z = 4; z <= 16; z += 4) box(M, W + 9, 2, z, W + 9, 6, z, "Spruce Log");
    for (let z = 3; z <= 17; z++) for (let x = W + 1; x <= W + 10; x++) M.set(x, 7, z, x === W + 10 ? "Spruce Slab" : "Spruce Slab");
    for (let z = 6; z <= 14; z++) M.set(W, 1, z, z % 4 === 2 ? SB : null), M.set(W, 2, z, null), M.set(W, 3, z, null), M.set(W, 4, z, z === 6 || z === 14 ? BR : null);
    for (let x = W + 1; x <= W + 12; x++) M.set(x, 2, 10, "Rail"); M.set(W + 2, 2, 7, "Barrel"); M.set(W + 2, 2, 8, "Barrel"); M.set(W + 3, 2, 7, "Barrel"); M.set(W + 2, 3, 7, "Barrel"); M.set(W + 4, 2, 13, "Red Wool"); M.set(W + 5, 2, 13, "Green Wool"); M.set(W + 4, 3, 13, "Yellow Wool");
    if (window.SANTA) M.put(window.SANTA.schlitten(), W + 14, 0, 6);
    // Toy Shop vorne: zweistöckig, Fachwerk, Schaufenster, Schild, Nussknacker an der Tür
    const sx0 = 9, sx1 = 23, sz0 = D, sz1 = D + 10;
    box(M, sx0, 0, sz0, sx1, 0, sz1, SB); box(M, sx0 + 1, 0, sz0 + 1, sx1 - 1, 0, sz1 - 1, "Spruce Planks");
    ring(M, sx0, sz0, sx1, sz1, 1, 5, SB); box(M, sx0, 6, sz0, sx1, 6, sz1, "Spruce Planks"); ring(M, sx0, sz0, sx1, sz1, 7, 10, "Spruce Planks");
    fachwerk(M, sx0, sz0, sx1, sz1, 7, 10);
    [[sx0, sz1], [sx1, sz1], [sx0, sz0], [sx1, sz0]].forEach(([x, z]) => box(M, x, 1, z, x, 10, z, "Dark Oak Log"));
    for (let x = sx0 + 1; x < sx1; x++) M.set(x, 6, sz1 + 1, "Spruce Slab");                                  // Vordach
    for (let y = 1; y <= 3; y++) for (const x of [15, 16, 17]) M.set(x, y, sz1, null);                       // breite Tür
    for (let y = 1; y <= 3; y++) for (const x of [15, 16, 17]) M.set(x, y, sz0, null);                       // Durchgang in die Halle
    for (const x of [10, 11, 12, 13, 19, 20, 21, 22]) for (let y = 2; y <= 4; y++) M.set(x, y, sz1, "Glass");
    [[10, "Red Wool"], [11, "Yellow Concrete"], [12, "Light Blue Wool"], [13, "Lime Concrete"], [19, "Pink Wool"], [20, "Red Concrete"], [21, "Purple Wool"], [22, "Yellow Wool"]].forEach(([x, b]) => { M.set(x, 1, sz1 - 1, "Spruce Slab"); M.set(x, 2, sz1 - 1, b); });
    for (const x of [11, 12, 20, 21]) { M.set(x, 8, sz1, "Glass"); M.set(x, 9, sz1, "Glass"); M.set(x, 7, sz1 + 1, "Spruce Trapdoor"); }
    box(M, 13, 11, sz1 + 1, 19, 12, sz1 + 1, "Red Concrete"); for (const x of [14, 16, 18]) M.set(x, 12, sz1 + 1, "Block of Gold");       // Ladenschild
    M.set(14, 3, sz1 + 1, "Lantern"); M.set(18, 3, sz1 + 1, "Lantern");
    box(M, 11, 1, sz0 + 4, 14, 1, sz0 + 4, "Spruce Slab"); M.set(11, 1, sz0 + 4, "Barrel"); M.set(14, 2, sz0 + 4, "Cake");    // Theke
    M.set(12, 0, sz0 + 2, "Spruce Trapdoor");                                                                    // Falltür in den Ü18-Keller
    for (let z = sz0 + 2; z <= sz1 - 3; z++) { M.set(sx1 - 1, 2, z, "Spruce Shelf"); M.set(sx1 - 1, 4, z, "Spruce Shelf"); M.set(sx0 + 1, 3, z + 0, z > sz0 + 5 ? "Spruce Shelf" : M.get(sx0 + 1, 3, z)); }
    M.set(16, 5, sz0 + 5, "Lantern");
    const top = dach(M, sx0, sx1, sz0 + 1, sz1, 11);                                                       // Dach lehnt an der Hallenwand
    for (let z = sz0; z <= sz1 + 1; z++) M.set(16, top - 1, z, "Snow Block");                                      // Schneehaube am First
    // Ü18-Keller (Gag) unter dem Laden
    box(M, sx0, -5, sz0, sx0 + 8, -1, sz0 + 8, SB); box(M, sx0 + 1, -4, sz0 + 1, sx0 + 7, -1, sz0 + 7, null);
    for (let y = -4; y <= -1; y++) M.set(12, y, sz0 + 2, "Ladder");
    box(M, sx0 + 1, -5, sz0 + 1, sx0 + 7, -5, sz0 + 7, "Spruce Planks");
    for (let z = sz0 + 3; z <= sz0 + 7; z++) M.set(12, -4, z, "Red Carpet");
    [[14, 3], [15, 3], [16, 3], [16, 4], [16, 5], [16, 6], [15, 6], [14, 6], [14, 5], [14, 4]].forEach(([x, dz]) => M.set(x, -4, sz0 + dz, "Rail"));
    for (let dz = 5; dz <= 7; dz++) for (let x = 10; x <= 11; x++) M.set(x, -4, sz0 + dz, (x + dz) % 2 ? "Black Carpet" : "White Carpet");
    for (const x of [14, 15, 16]) for (let y = -4; y <= -2; y++) M.set(x, y, sz0 + 8 - 1, "Chiseled Bookshelf");
    M.set(10, -4, sz0 + 1, "Barrel"); M.set(10, -3, sz0 + 1, "Barrel"); M.set(13, -1, sz0 + 5, "Lantern");
    // Nussknacker-Wachen, Bäume, Laternen, Schnee drumherum
    const nk = nussknacker(); M.put(nk, 12, 0, sz1 + 3); M.put(nk, 18, 0, sz1 + 3);
    if (window.SANTA) [[-6, 4], [-6, 16], [W + 14, 20], [3, D + 6], [28, D + 6]].forEach(([x, z]) => M.put(window.SANTA.tanne(9, true), x, 0, z));
    for (let x = 14; x <= 18; x++) for (let z = sz1 + 1; z <= sz1 + 8; z++) M.set(x, 0, z, "Cobblestone");
    [[13, sz1 + 6], [19, sz1 + 6]].forEach(([x, z]) => { box(M, x, 1, z, x, 3, z, "Spruce Fence"); M.set(x, 4, z, "Soul Lantern"); });
    schneeBoden(M, -8, -4, W + 17, D + 13);
    verschoenern(M);
    return M;
  }

  /* ---------- alter kleiner Toy Shop (nicht mehr verlinkt) ---------- */
  function toyshop(){
    const M = Model(), W = 10, D = 12, SB = "Stone Bricks", SP = "Spruce Planks", LOG = "Spruce Log";
    box(M, 0, 0, 0, W, 0, D, SB);                                   // Fundament
    box(M, 2, 0, 2, W - 2, 0, D - 2, SP);                           // Holzboden
    ring(M, 0, 0, W, D, 1, 5, SB); ring(M, 1, 1, W - 1, D - 1, 1, 5, SP);   // Wände 2 dick
    [[0, 0], [W, 0], [0, D], [W, D]].forEach(([x, z]) => box(M, x, 1, z, x, 10, z, LOG));
    for (let y = 1; y <= 2; y++) { M.set(5, y, D, null); M.set(5, y, D - 1, null); }           // Tür
    for (const x of [1, 2, 3, 7, 8, 9]) for (let y = 2; y <= 4; y++) { M.set(x, y, D, "Glass"); M.set(x, y, D - 1, null); } // Schaufenster
    [[1, "Red Wool"], [2, "Yellow Concrete"], [3, "Light Blue Concrete"], [7, "Lime Wool"], [8, "Red Concrete"], [9, "Pink Wool"]].forEach(([x, b]) => { M.set(x, 1, D - 1, "Spruce Slab"); M.set(x, 2, D - 1, b); });
    box(M, 3, 1, 4, 7, 1, 4, "Spruce Slab"); M.set(3, 1, 4, "Barrel"); M.set(7, 1, 4, "Barrel"); // Theke
    M.set(5, 0, 2, "Spruce Trapdoor");                               // Falltür hinter der Theke
    for (let z = 3; z <= 9; z++) for (const x of [2, 8]) { M.set(x, 2, z, "Spruce Shelf"); M.set(x, 4, z, "Spruce Shelf"); } // Regale
    M.set(5, 5, 7, "Lantern");
    box(M, 0, 6, 0, W, 6, D, SP);                                    // Obergeschoss-Boden
    ring(M, 0, 0, W, D, 7, 10, SP);
    for (const z of [3, 4, 8, 9]) for (const x of [0, W]) for (let y = 8; y <= 9; y++) M.set(x, y, z, "Glass");
    for (const x of [3, 4, 6, 7]) for (let y = 8; y <= 9; y++) M.set(x, y, D, "Glass");
    [[2, 2, "Crafting Table"], [3, 2, "Crafting Table"], [8, 2, "Chest"], [8, 3, "Chest"], [2, 9, "Red Wool"], [3, 9, "Yellow Wool"]].forEach(([x, z, b]) => M.set(x, 7, z, b));
    box(M, 4, 5, D + 1, 6, 5, D + 1, "Red Concrete");               // Ladenschild
    dach(M, 0, W, 0, D, 11);
    // Geheimer Keller "Ü18": Leiter unter der Falltür
    box(M, 0, -6, 0, W, -1, D, SB); box(M, 2, -5, 2, W - 2, -1, D - 2, null);
    for (let y = -5; y <= -1; y++) M.set(5, y, 2, "Ladder");
    box(M, 2, -6, 2, W - 2, -6, D - 2, "Spruce Planks");
    for (let z = 4; z <= 10; z++) M.set(5, -5, z, "Red Carpet");                       // roter Teppich
    [[6, 6], [7, 6], [8, 6], [8, 7], [8, 8], [8, 9], [8, 10], [7, 10], [6, 10], [6, 9], [6, 8], [6, 7]].forEach(([x, z]) => M.set(x, -5, z, "Rail")); // Modelleisenbahn
    for (let z = 7; z <= 9; z++) for (let x = 2; x <= 4; x++) M.set(x, -5, z, (x + z) % 2 ? "Black Carpet" : "White Carpet"); // Brettspiel
    for (let x = 6; x <= 8; x++) for (let y = -5; y <= -3; y++) M.set(x, y, 2, "Chiseled Bookshelf");
    M.set(2, -5, 2, "Barrel"); M.set(2, -4, 2, "Barrel"); M.set(5, -1, 7, "Lantern");
    return M;
  }

  /* ---------- Bäckerei ---------- */
  function baeckerei(){
    const M = Model(), W = 8, D = 10, SB = "Stone Bricks", SP = "Spruce Planks";
    box(M, 0, 0, 0, W, 0, D, SB); box(M, 2, 0, 2, W - 2, 0, D - 2, "Spruce Planks");
    ring(M, 0, 0, W, D, 1, 5, SB); ring(M, 1, 1, W - 1, D - 1, 1, 5, SP);
    [[0, 0], [W, 0], [0, D], [W, D]].forEach(([x, z]) => box(M, x, 1, z, x, 9, z, "Spruce Log"));
    for (let y = 1; y <= 2; y++) { M.set(4, y, D, null); M.set(4, y, D - 1, null); }
    for (const x of [1, 2, 6, 7]) for (let y = 2; y <= 3; y++) { M.set(x, y, D, "Glass"); M.set(x, y, D - 1, null); }
    for (const x of [1, 2, 6, 7]) { M.set(x, 1, D - 1, "Spruce Slab"); }
    M.set(1, 2, D - 1, "Cake"); M.set(7, 2, D - 1, "Cake");
    for (let x = 2; x <= 6; x++) M.set(x, 1, 6, "Spruce Slab");                       // Verkaufstheke
    M.set(3, 2, 6, "Cake"); M.set(5, 2, 6, "Cake");
    for (let x = 2; x <= 5; x++) M.set(x, 1, 2, "Furnace");                           // Backöfen
    [[6, 2], [6, 3]].forEach(([x, z]) => { M.set(x, 1, z, "Hay Bale"); });
    M.set(2, 1, 4, "Brown Wool"); M.set(2, 2, 4, "Brown Wool");                        // Mehlsäcke
    M.set(4, 4, 5, "Lantern");
    box(M, 0, 6, 0, W, 6, D, SP); ring(M, 0, 0, W, D, 7, 9, SP);
    for (const z of [3, 4, 7]) for (const x of [0, W]) M.set(x, 8, z, "Glass");
    const top = dach(M, 0, W, 0, D, 10);
    // Schornstein über den Öfen: Hay Bale unter dem Campfire = Rauch steigt höher
    for (let y = 1; y <= top + 1; y++) for (const x of [2, 3]) M.set(x, y, 1, y <= 5 ? "Bricks" : "Bricks");
    M.set(2, top + 1, 1, "Hay Bale"); M.set(2, top + 2, 1, "Campfire"); M.set(3, top + 2, 1, "Bricks");
    return M;
  }

  /* ---------- Kirche ---------- */
  function kirche(){
    const M = Model(), W = 10, D = 20, SB = "Stone Bricks";
    box(M, -1, 0, -1, W + 1, 0, D + 6, SB);                                         // Sockel, Kirche steht erhöht
    box(M, 0, 1, 0, W, 9, D, SB); box(M, 1, 1, 1, W - 1, 9, D - 1, null);
    box(M, 1, 0, 1, W - 1, 0, D - 1, "Spruce Planks");
    const glas = ["Light Blue Stained Glass", "Yellow Stained Glass", "Red Stained Glass"];
    for (let z = 3, i = 0; z <= D - 3; z += 4, i++) for (const x of [0, W]) for (let y = 3; y <= 7; y++) M.set(x, y, z, glas[i % 3]);
    for (let z = 2; z <= D - 2; z += 4) for (const x of [-1, W + 1]) for (let y = 1; y <= 6; y++) M.set(x, y, z, SB); // Strebepfeiler
    dach(M, 0, W, 0, D, 10, "Spruce Stairs", SB);
    for (let z = 6; z <= 16; z += 2) for (const x of [2, 3, 4, 6, 7, 8]) M.set(x, 1, z, "Spruce Stairs");          // Bänke
    for (let z = 2; z <= D - 1; z++) M.set(5, 1, z, "Red Carpet");
    box(M, 3, 1, 2, 7, 1, 2, "Block of Quartz"); [3, 5, 7].forEach(x => M.set(x, 2, 2, "Candle"));               // Altar
    for (let y = 4; y <= 8; y++) for (let x = 4; x <= 6; x++) M.set(x, y, 0, glas[(x + y) % 3]);                // Fenster hinten
    // Turm vorn (Süden), Eingang im Turm
    const tz0 = D, tz1 = D + 4, tx0 = 3, tx1 = 7;
    box(M, tx0, 1, tz0, tx1, 22, tz1, SB); box(M, tx0 + 1, 1, tz0 + 1, tx1 - 1, 22, tz1 - 1, null);
    for (let y = 1; y <= 3; y++) { M.set(5, y, tz1, null); M.set(5, y, tz0, null); }
    for (let y = 1; y <= 2; y++) M.set(5, y, D, null);
    for (let y = 17; y <= 19; y++) { M.set(5, y, tz0, null); M.set(5, y, tz1, null); M.set(tx0, y, tz0 + 2, null); M.set(tx1, y, tz0 + 2, null); } // Glockenstube
    box(M, tx0 + 1, 16, tz0 + 1, tx1 - 1, 16, tz1 - 1, "Spruce Planks"); M.set(5, 19, tz0 + 2, "Bell");
    for (let i = 0; i < 3; i++) { const y = 23 + i * 2; ring(M, tx0 + i, tz0 + i, tx1 - i, tz1 - i, y, y + 1, "Spruce Planks"); } // Turmhelm
    box(M, 5, 29, tz0 + 2, 5, 30, tz0 + 2, "Spruce Planks"); M.set(5, 31, tz0 + 2, "Block of Gold");
    for (let x = 2; x <= 8; x++) for (let i = 0; i < 2; i++) M.set(x, 0 - i, D + 6 + i, "Stone Brick Stairs"); // Treppe zum Sockel
    return M;
  }


  /* ---------- Taverne mit Durchgang ---------- */
  function taverne(){
    const M = Model(), W = 14, D = 10, SB = "Stone Bricks", SP = "Spruce Planks";
    box(M, 0, 0, 0, W, 0, D, SB);
    ring(M, 0, 0, W, D, 1, 5, SB); ring(M, 1, 1, W - 1, D - 1, 1, 5, SP);
    box(M, 6, 1, 0, 8, 4, D, null); box(M, 6, 0, 0, 8, 0, D, "Cobblestone");          // Durchgang 3 breit, 4 hoch
    box(M, 5, 1, 1, 5, 5, D - 1, SB); box(M, 9, 1, 1, 9, 5, D - 1, SB);              // Wände am Durchgang
    box(M, 6, 5, 0, 8, 5, D, SB);
    for (let y = 1; y <= 2; y++) { M.set(3, y, D, null); M.set(3, y, D - 1, null); M.set(11, y, D, null); M.set(11, y, D - 1, null); }
    for (const x of [1, 2, 12, 13]) for (let y = 2; y <= 3; y++) { M.set(x, y, D, "Glass"); M.set(x, y, D - 1, null); }
    box(M, 2, 1, 3, 4, 1, 3, "Spruce Slab"); M.set(2, 1, 2, "Barrel"); M.set(3, 1, 2, "Barrel"); M.set(4, 1, 2, "Barrel"); M.set(2, 2, 2, "Barrel"); // Schanktheke + Fässer
    [[11, 4], [11, 7]].forEach(([x, z]) => { M.set(x, 1, z, "Spruce Fence"); M.set(x, 2, z, "Spruce Trapdoor"); M.set(x - 1, 1, z, "Spruce Stairs"); M.set(x + 1, 1, z, "Spruce Stairs"); }); // Tische
    box(M, 12, 1, 1, 13, 3, 1, "Bricks"); M.set(12, 1, 2, "Campfire");              // Kamin
    M.set(3, 4, 6, "Lantern"); M.set(11, 4, 5, "Lantern");
    box(M, 0, 6, 0, W, 6, D, SP); ring(M, 0, 0, W, D, 7, 10, SP);
    [[0, 0], [W, 0], [0, D], [W, D], [5, D], [9, D], [5, 0], [9, 0]].forEach(([x, z]) => box(M, x, 1, z, x, 10, z, "Spruce Log"));
    for (const x of [2, 3, 7, 11, 12]) for (let y = 8; y <= 9; y++) M.set(x, y, D, "Glass");
    const top = dach(M, 0, W, 0, D, 11);
    for (let y = 4; y <= top + 1; y++) for (const x of [12, 13]) M.set(x, y, 1, "Bricks");
    box(M, 6, 4, D + 1, 8, 4, D + 1, "Spruce Planks"); M.set(7, 3, D + 1, "Lantern");                // Schild + Laterne am Durchgang
    return M;
  }
  /* ---------- Schmiede ---------- */
  function schmiede(){
    const M = Model(), W = 10, D = 8, SB = "Cobblestone";
    box(M, 0, 0, 0, W, 0, D, "Stone Bricks");
    ring(M, 0, 0, W, D, 1, 4, SB); box(M, 1, 1, D, W - 1, 4, D, null);              // vorne offen
    [[0, D], [W, D], [5, D]].forEach(([x, z]) => box(M, x, 1, z, x, 5, z, "Spruce Log"));
    box(M, 1, 1, 1, 3, 3, 2, "Bricks"); M.set(2, 1, 2, "Lava"); M.set(2, 2, 2, null);  // Esse mit Lava (eingefasst)
    M.set(1, 1, 3, "Furnace"); M.set(3, 1, 3, "Furnace");
    M.set(6, 1, 4, "Stone Brick Slab"); M.set(7, 1, 4, "Block of Coal"); M.set(8, 1, 2, "Barrel"); M.set(8, 1, 1, "Chest");
    M.set(5, 4, 4, "Lantern");
    for (let y = 1; y <= 12; y++) for (const x of [1, 2]) M.set(x, y, 0, y <= 4 ? "Bricks" : "Bricks");
    dach(M, 0, W, 0, D, 5, "Spruce Stairs", "Spruce Planks");
    M.set(1, 13, 0, "Campfire");
    return M;
  }
  /* ---------- Fischerei auf Stelzen ---------- */
  function fischerei(){
    const M = Model(), W = 8, D = 8;
    for (let x = 0; x <= W; x += 4) for (let z = 0; z <= D + 4; z += 4) box(M, x, -3, z, x, 0, z, "Spruce Log");   // Stelzen ins Wasser
    box(M, -1, -3, -1, W + 1, -1, D + 5, "Water"); for (let x = 0; x <= W; x += 4) for (let z = 0; z <= D + 4; z += 4) box(M, x, -3, z, x, -1, z, "Spruce Log");
    box(M, 0, 1, 0, W, 1, D + 4, "Spruce Planks");                                     // Plattform + Steg
    ring(M, 0, 0, W, D, 2, 5, "Spruce Planks"); [[0, 0], [W, 0], [0, D], [W, D]].forEach(([x, z]) => box(M, x, 2, z, x, 6, z, "Spruce Log"));
    for (let y = 2; y <= 3; y++) M.set(4, y, D, null);
    for (const x of [1, 2, 6, 7]) M.set(x, 4, D, "Glass");
    M.set(1, 2, 1, "Barrel"); M.set(2, 2, 1, "Barrel"); M.set(1, 3, 1, "Barrel"); M.set(7, 2, 2, "Chest"); M.set(4, 5, 4, "Lantern");
    for (let z = D + 1; z <= D + 4; z++) for (const x of [0, W]) M.set(x, 2, z, "Spruce Fence");
    M.set(0, 3, D + 4, "Soul Lantern"); M.set(W, 3, D + 4, "Soul Lantern");
    dach(M, 0, W, 0, D, 6, "Spruce Stairs", "Spruce Planks");
    return M;
  }
  /* ---------- Speicher (Speicherstadt) ---------- */
  function speicher(){
    const M = Model(), W = 6, D = 10;
    box(M, 0, 0, 0, W, 0, D, "Stone Bricks");
    ring(M, 0, 0, W, D, 1, 15, "Bricks");
    for (const y of [5, 10]) box(M, 1, y, 1, W - 1, y, D - 1, "Spruce Planks");
    for (const y of [1, 6, 11]) for (let k = 0; k < 3; k++) M.set(3, y + k, D, k < 2 || y > 1 ? null : null);    // Ladeluken vorn
    for (const y of [1, 6, 11]) { M.set(3, y + 2, D, null); M.set(3, y, D, null); M.set(3, y + 1, D, null); }
    for (const z of [3, 7]) for (const y of [3, 8, 13]) for (const x of [0, W]) M.set(x, y, z, "Glass");
    for (const y of [5, 10]) for (let x = 0; x <= W; x++) M.set(x, y, D + 0, M.get(x, y, D) || "Stone Bricks");
    const top = dach(M, 0, W, 0, D, 16, "Stone Brick Stairs", "Bricks");
    box(M, 3, top - 2, D + 1, 3, top - 2, D + 2, "Spruce Planks"); M.set(3, top - 3, D + 2, "Spruce Fence"); // Kranbalken
    for (const y of [6, 11]) M.set(3, y, D + 1, "Spruce Slab");
    return M;
  }
  /* ---------- Leuchtturm ---------- */
  function leuchtturm(){
    const M = Model(), R = 3.6, c = 4, Hh = 20;
    for (let y = 0; y <= Hh; y++) for (let z = 0; z <= 8; z++) for (let x = 0; x <= 8; x++) {
      const r = Math.hypot(x - c, z - c), rr = R - y * 0.06;
      if (y === 0 && r <= R + 1) M.set(x, y, z, "Stone Bricks");
      else if (y > 0 && r <= rr && r > rr - 1.2) M.set(x, y, z, Math.floor((y - 1) / 4) % 2 ? "Red Concrete" : "White Concrete");
    }
    for (let y = 1; y <= 2; y++) M.set(c, y, 8 - 1, null);
    for (let z = 1; z <= 7; z++) for (let x = 1; x <= 7; x++) if (Math.hypot(x - c, z - c) <= 3.2) M.set(x, Hh + 1, z, "Stone Bricks");
    for (let z = 1; z <= 7; z++) for (let x = 1; x <= 7; x++) { const r = Math.hypot(x - c, z - c); if (r <= 3.2 && r > 2.2) M.set(x, Hh + 2, z, "Spruce Fence"); }
    for (let y = Hh + 2; y <= Hh + 4; y++) for (let z = 2; z <= 6; z++) for (let x = 2; x <= 6; x++) { const r = Math.hypot(x - c, z - c); if (r <= 2.2 && r > 1.2) M.set(x, y, z, "Glass"); }
    M.set(c, Hh + 2, c, "Ochre Froglight"); M.set(c, Hh + 3, c, "Ochre Froglight");
    for (let i = 0; i < 3; i++) for (let z = 2 + i; z <= 6 - i; z++) for (let x = 2 + i; x <= 6 - i; x++) M.set(x, Hh + 5 + i, z, "Red Concrete");
    return M;
  }

  /* ---------- Neue Deko ---------- */
  function adventskranz(){
    const M = Model();
    for (let z = 0; z < 5; z++) for (let x = 0; x < 5; x++) { const r = Math.hypot(x - 2, z - 2); if (r > 1.2 && r < 2.6) M.set(x, 1, z, "Spruce Leaves"); }
    [[2, 0], [4, 2], [2, 4], [0, 2]].forEach(([x, z]) => { M.set(x, 1, z, "Spruce Slab"); M.set(x, 2, z, "Candle"); });
    [[1, 1], [3, 3]].forEach(([x, z]) => M.set(x, 1, z, "Red Wool"));
    return M;
  }
  function zuckerstange(){
    const M = Model();
    for (let y = 1; y <= 7; y++) M.set(0, y, 0, y % 2 ? "Red Concrete" : "White Concrete");
    [[0, 8], [1, 9], [2, 9], [3, 8], [3, 7]].forEach(([x, y], i) => M.set(x, y, 0, i % 2 ? "White Concrete" : "Red Concrete"));
    return M;
  }
  function nussknacker(){
    return fromRows({ K: "Black Wool", B: "Blue Wool", R: "Red Wool", G: "Block of Gold", P: "Pink Wool", W: "White Wool", Y: "Yellow Wool" }, [
      ["K.K", "K.K"], ["B.B", "B.B"], ["BBB", "BBB"], ["RRR", "RYR"], ["RRR", "RYR"], [".R.", "GRG"], ["PPP", "PPP"], ["WWW", "WWW"], ["KKK", "KKK"], ["GGG", "KKK"], [".K.", ".K."]
    ]);
  }
  function lichterbogen(){
    const M = Model(), R = 5;
    for (let x = 0; x <= 10; x++) M.set(x, 1, 0, "Spruce Planks");
    for (let x = 0; x <= 10; x++) for (let y = 2; y <= 7; y++) { const r = Math.hypot(x - 5, (y - 2) * 1.1); if (Math.abs(r - R) < 0.6) M.set(x, y, 0, "Spruce Planks"); }
    const tops = []; M.each((x, y, z) => { if (y >= 2 && !M.get(x, y + 1, z)) tops.push([x, y]); });
    tops.forEach(([x, y], i) => { if (i % 2 === 0) M.set(x, y + 1, 0, "Candle"); });
    [[3, 2], [3, 3], [7, 2], [7, 3], [5, 2]].forEach(([x, y]) => M.set(x, y, 0, "Black Wool"));                 // Figuren-Silhouetten
    return M;
  }
  function marktstand(){
    const M = Model();
    for (const [x, z] of [[0, 0], [4, 0], [0, 2], [4, 2]]) for (let y = 1; y <= 3; y++) M.set(x, y, z, "Spruce Fence");
    for (let x = 0; x <= 4; x++) M.set(x, 1, 2, x === 0 || x === 4 ? "Spruce Fence" : "Spruce Slab");
    [1, 3].forEach(x => M.set(x, 2, 2, "Cake")); M.set(2, 1, 0, "Barrel"); M.set(3, 1, 0, "Barrel");
    for (let x = -1; x <= 5; x++) for (let z = -1; z <= 3; z++) M.set(x, z <= 0 ? 5 : 4, z, x % 2 ? "Red Wool" : "White Wool");
    M.set(2, 3, 1, "Lantern");
    return M;
  }
  function geschenkestapel(){
    const M = Model();
    box(M, 0, 1, 0, 2, 3, 2, "Red Concrete"); for (let y = 1; y <= 3; y++) { M.set(1, y, 0, "Yellow Wool"); M.set(1, y, 2, "Yellow Wool"); M.set(0, y, 1, "Yellow Wool"); M.set(2, y, 1, "Yellow Wool"); }
    box(M, 0, 3, 0, 2, 3, 2, "Red Concrete"); M.set(1, 3, 0, "Yellow Wool"); M.set(1, 3, 1, "Yellow Wool"); M.set(1, 3, 2, "Yellow Wool");
    box(M, 0, 4, 0, 1, 5, 1, "Light Blue Concrete"); M.set(0, 5, 0, "White Wool"); M.set(1, 5, 1, "White Wool");
    M.set(0, 6, 0, "Lime Wool"); M.set(3, 1, 1, "Pink Wool"); M.set(3, 1, 2, "Lime Wool");
    return M;
  }
  function tuerkranz(){
    const M = Model();
    for (let x = 0; x < 5; x++) for (let y = 1; y <= 5; y++) { const r = Math.hypot(x - 2, y - 3); if (r > 1.1 && r < 2.6) M.set(x, y, 0, "Spruce Leaves"); }
    [[1, 4], [3, 2], [3, 4]].forEach(([x, y]) => M.set(x, y, 0, "Red Concrete")); M.set(2, 1, 0, "Red Wool");
    return M;
  }
  function laterne(){
    const M = Model();
    M.set(0, 1, 0, "Stone Brick Slab"); for (let y = 1; y <= 5; y++) M.set(0, y + 0, 0, y === 1 ? "Stone Brick Slab" : "Spruce Fence");
    M.set(0, 6, 0, "Spruce Planks"); M.set(1, 6, 0, "Spruce Fence"); M.set(1, 5, 0, "Soul Lantern");
    return M;
  }

  /* ---------- Aufwertungen bestehender Gebäude ---------- */
  function baeckereiPlus(){
    const M = baeckerei();
    fachwerk(M, 0, 0, 8, 10, 7, 9);
    box(M, 9, 6, 3, 10, 6, 7, "Spruce Planks"); box(M, 9, 7, 3, 10, 9, 7, "Spruce Planks"); for (let z = 4; z <= 6; z++) for (let y = 7; y <= 8; y++) { M.set(10, y, z, "Glass"); M.set(9, y, z, null); M.set(8, y, z, null); }
    box(M, 9, 10, 3, 11, 10, 7, "Spruce Slab"); M.set(10, 5, 3, "Spruce Fence"); M.set(10, 5, 7, "Spruce Fence");   // Erker mit Fenster nach Osten
    for (const x of [1, 2, 6, 7]) M.set(x, 1, 11, "Spruce Trapdoor");                                                // Blumenkästen vorm Schaufenster
    M.set(1, 1, 13, "Spruce Stairs"); M.set(2, 1, 13, "Spruce Stairs"); M.set(6, 1, 13, "Barrel"); M.set(6, 2, 13, "Cake");
    box(M, 3, 5, 11, 5, 5, 11, "Brown Concrete"); M.set(4, 5, 12, "Block of Gold");                                // Schild mit goldener Brezel
    M.set(3, 3, 11, "Lantern"); M.set(5, 3, 11, "Lantern");
    schneeBoden(M, -3, -3, 12, 15);
    return verschoenern(M);
  }
  function tavernePlus(){
    const M = taverne();
    fachwerk(M, 0, 0, 14, 10, 7, 10);
    for (const x of [1, 3]) for (const z of [12, 14]) { M.set(x, 1, z, "Spruce Fence"); M.set(x, 2, z, "Spruce Trapdoor"); M.set(x + 1, 1, z, "Spruce Stairs"); }  // Biergarten
    box(M, 0, 1, 16, 4, 1, 16, "Spruce Fence"); M.set(12, 1, 12, "Barrel"); M.set(13, 1, 12, "Barrel"); M.set(12, 2, 12, "Barrel");
    M.set(10, 4, 11, "Spruce Fence"); M.set(10, 3, 11, "Lantern");
    schneeBoden(M, -3, -3, 17, 18);
    return verschoenern(M);
  }
  function kirchePlus(){
    const M = kirche();
    for (let z = 28; z <= 34; z++) for (let x = 4; x <= 6; x++) M.set(x, -1, z, "Cobblestone");                 // Weg zur Treppe
    [[2, 29], [8, 29], [2, 33], [8, 33]].forEach(([x, z]) => { box(M, x, 0, z, x, 2, z, "Spruce Fence"); M.set(x, 3, z, "Soul Lantern"); });
    [[-4, 6], [-4, 12], [-4, 18]].forEach(([x, z], i) => { M.set(x, 0, z, "Cobblestone Stairs"); M.set(x, 1, z, i === 1 ? "Candle" : "Stone Button"); }); // kleiner Friedhof
    if (window.SANTA) [[-6, 24], [15, 22]].forEach(([x, z]) => M.put(window.SANTA.tanne(11, false), x, -1, z));
    for (let z = -2; z <= 36; z++) for (let x = -8; x <= 19; x++) if (!M.get(x, -1, z) && !M.get(x, 0, z)) M.set(x, -1, z, hash(x, 0, z) < 0.1 ? "Packed Ice" : "Snow Block");
    return verschoenern(M);
  }
  function schmiedePlus(){
    const M = schmiede();
    M.set(7, 1, 5, "Anvil"); M.set(9, 1, 6, "Stonecutter"); box(M, 11, 0, 2, 13, 2, 6, null);
    for (let z = 1; z <= 7; z++) M.set(11, 1, z, "Spruce Fence"); for (let z = 2; z <= 6; z += 2) M.set(12, 1, z, "Hay Bale");   // Pferdekoppel
    box(M, 12, 0, 1, 14, 0, 7, "Dirt"); M.set(13, 1, 4, "Composter");
    schneeBoden(M, -3, -3, 16, 11);
    return verschoenern(M);
  }
  const plus = f => () => { const M = f(); schneeBoden(M, -3, -3, M.bounds().x1 + 3, M.bounds().z1 + 3); return verschoenern(M); };

  /* ---------- Neue Baupläne ---------- */
  function krippe(){
    const M = Model();
    box(M, 0, 0, 0, 8, 0, 5, "Spruce Planks");
    for (const [x, z] of [[0, 0], [8, 0], [0, 5], [8, 5]]) box(M, x, 1, z, x, 4, z, "Spruce Log");
    box(M, 0, 1, 0, 8, 4, 0, "Spruce Planks"); box(M, 0, 1, 0, 0, 4, 5, "Spruce Planks"); box(M, 8, 1, 0, 8, 4, 5, "Spruce Planks");
    for (let z = 1; z <= 4; z += 2) { M.set(0, 2, z, null); M.set(8, 3, z, null); }                               // Bretterlücken
    for (let i = 0; i < 4; i++) for (let z = -1; z <= 6; z++) { M.set(-1 + i, 5 + i, z, "Spruce Slab"); M.set(9 - i, 5 + i, z, "Spruce Slab"); }
    for (let z = -1; z <= 6; z++) { M.set(4, 8, z, "Snow Block"); }
    box(M, 1, 1, 1, 7, 1, 2, "Hay Bale"); M.set(4, 1, 3, "Composter"); M.set(4, 2, 3, "Yellow Carpet");          // Futterkrippe
    M.set(3, 1, 4, "Blue Wool"); M.set(3, 2, 4, "Blue Wool"); M.set(3, 3, 4, "White Wool");                        // Maria
    M.set(5, 1, 4, "Brown Wool"); M.set(5, 2, 4, "Brown Wool"); M.set(5, 3, 4, "Spruce Planks");                  // Josef
    M.set(1, 1, 3, "White Wool"); M.set(1, 1, 4, "White Wool"); M.set(7, 1, 3, "Brown Terracotta"); M.set(7, 2, 3, "Brown Terracotta"); // Schaf und Ochse
    box(M, 4, 9, 2, 4, 10, 2, "Spruce Fence"); M.set(4, 11, 2, "Ochre Froglight");                                 // Stern
    M.set(2, 1, 6, "Lantern"); M.set(6, 1, 6, "Lantern");
    return M;
  }
  function wohnstube(){
    const M = Model();
    box(M, 0, 0, 0, 10, 0, 7, "Dark Oak Planks"); box(M, 0, 1, 0, 10, 5, 0, "Spruce Planks"); box(M, 0, 1, 0, 0, 5, 7, "Spruce Planks");
    for (let x = 0; x <= 10; x += 5) box(M, x, 1, 0, x, 5, 0, "Spruce Log");
    for (let x = 1; x <= 10; x++) M.set(x, 1, 1, null);
    box(M, 3, 1, 0, 7, 5, 1, "Bricks"); box(M, 4, 1, 1, 6, 2, 1, null); M.set(5, 1, 1, "Campfire"); box(M, 3, 3, 2, 7, 3, 2, "Spruce Slab");   // Kamin mit Sims
    M.set(3, 4, 2, "Candle"); M.set(7, 4, 2, "Candle"); M.set(5, 4, 2, "Lantern");
    for (let x = 3; x <= 7; x++) M.set(x, 1, 6, "Red Wool Slab"); M.set(2, 1, 6, "Spruce Stairs"); M.set(8, 1, 6, "Spruce Stairs");   // Sofa
    for (let z = 3; z <= 5; z++) for (let x = 3; x <= 7; x++) M.set(x, 1, z, (x + z) % 2 ? "Red Carpet" : "White Carpet");          // Teppich
    M.set(5, 1, 4, "Spruce Fence"); M.set(5, 2, 4, "Spruce Trapdoor");
    if (window.SANTA) M.put(window.SANTA.tanne(6, true), -2, 0, 2);
    for (let z = 2; z <= 5; z++) { M.set(0, 3, z, "Glass"); M.set(0, 4, z, "Glass"); }
    box(M, 9, 1, 1, 10, 3, 1, "Chiseled Bookshelf"); M.set(10, 1, 3, "Barrel"); M.set(9, 1, 5, "Red Wool"); M.set(9, 2, 5, "Yellow Wool");
    return M;
  }
  function festtafel(){
    const M = Model();
    box(M, -1, 0, -1, 9, 0, 5, "Spruce Planks");
    for (let x = 0; x <= 8; x++) { M.set(x, 1, 2, x % 4 === 0 ? "Spruce Fence" : null); M.set(x, 2, 2, "White Carpet"); }
    for (let x = 0; x <= 8; x++) M.set(x, 2, 2, "Spruce Slab");
    for (let x = 0; x <= 8; x += 2) { M.set(x, 1, 1, "Spruce Stairs"); M.set(x, 1, 3, "Spruce Stairs"); }
    M.set(4, 3, 2, "Cake"); M.set(1, 3, 2, "Candle"); M.set(7, 3, 2, "Candle"); M.set(2, 3, 2, "Red Wool"); M.set(6, 3, 2, "Green Wool");
    M.set(-1, 1, 2, "Spruce Stairs"); M.set(9, 1, 2, "Spruce Stairs");
    box(M, 2, 6, 2, 6, 6, 2, "Spruce Fence"); M.set(4, 5, 2, "Lantern"); M.set(2, 5, 2, "Spruce Leaves"); M.set(6, 5, 2, "Spruce Leaves");
    return M;
  }
  function steg(){
    const M = Model(), L = 20;
    box(M, -3, -3, -2, 9, -1, L + 2, "Water");
    for (let z = 0; z <= L; z++) for (let x = 0; x <= 4; x++) M.set(x, 0, z, (x + z) % 7 === 0 ? "Stripped Spruce Log" : "Spruce Planks");
    for (let z = 0; z <= L; z += 4) for (const x of [0, 4]) { box(M, x, -3, z, x, 0, z, "Spruce Log"); M.set(x, 1, z, "Spruce Fence"); }
    box(M, 5, 0, L - 6, 8, 0, L, "Spruce Planks"); for (let z = L - 6; z <= L; z += 3) box(M, 8, -3, z, 8, 0, z, "Spruce Log");   // Anlegeplatz
    [[0, 4], [4, 12], [8, L - 6], [8, L]].forEach(([x, z]) => { M.set(x, 2, z, "Soul Lantern"); });
    M.set(1, 1, 2, "Barrel"); M.set(1, 1, 3, "Barrel"); M.set(1, 2, 2, "Barrel"); M.set(3, 1, 9, "Chest"); M.set(6, 1, L - 1, "Hay Bale");
    box(M, 6, 1, L - 4, 6, 6, L - 4, "Spruce Log"); for (let x = 6; x <= 9; x++) M.set(x, 7, L - 4, "Spruce Planks"); M.set(9, 6, L - 4, "Spruce Fence"); M.set(9, 5, L - 4, "Barrel");   // Ladekran
    return M;
  }
  function eislaufbahn(){
    const M = Model(), A = 9, B = 5.5, cx = 10, cz = 7;
    for (let z = 0; z <= 14; z++) for (let x = 0; x <= 20; x++) {
      const e = ((x - cx) / A) ** 2 + ((z - cz) / B) ** 2;
      if (e <= 1) M.set(x, 0, z, "Packed Ice");
      else if (e <= 1.35) { M.set(x, 0, z, "Snow Block"); if (e <= 1.22) M.set(x, 1, z, (x + z) % 5 ? "Spruce Fence" : "Spruce Log"); }
    }
    M.set(10, 1, 13, null); M.set(10, 1, 12, null); M.set(9, 1, 13, null);
    [[2, 7], [18, 7], [10, 0], [10, 14]].forEach(([x, z]) => { if (M.get(x, 1, z)) { M.set(x, 1, z, "Spruce Log"); M.set(x, 2, z, "Spruce Fence"); M.set(x, 3, z, "Soul Lantern"); } });
    if (window.SANTA) M.put(window.SANTA.tanne(9, true), 9, 0, 6);
    box(M, 22, 0, 4, 25, 0, 10, "Spruce Planks"); for (let z = 4; z <= 10; z++) { M.set(22, 1, z, "Spruce Stairs"); M.set(24, 1, z, "Spruce Planks"); M.set(24, 2, z, "Spruce Stairs"); }  // kleine Tribüne
    return M;
  }

  const Q = (t, p) => ({ text: "Minecraft Wiki: " + t, url: "https://minecraft.wiki/w/" + p });
  const SK = { text: "Idee: Sportskeeda, 7 best Minecraft Christmas build designs", url: "https://www.sportskeeda.com/minecraft/7-best-minecraft-christmas-build-designs" };
  const items = [
    { id: "toyshop", kat: "exterior", kind: "haus", name: "Spielzeugfabrik mit Toy Shop", m: spielzeugfabrik, gross: true,
      kurz: "Große Spielzeugfabrik (33 × 21) mit Sheddach aus Glas, zwei Fertigungsstraßen, Teddy-Näherei, Verpackung, Büro-Galerie, Verladerampe mit Schlitten und rauchenden Zuckerstangen-Schornsteinen. Vorne dran der Toy Shop mit Fachwerk, Schaufenstern und geheimem Ü18-Keller.",
      gag: "Der Ü18-Keller unter dem Laden ist ein Witz: Schild „Nur für Erwachsene“, drinnen nur Spielzeug für große Kinder: Modelleisenbahn, Brettspiel, eine Wand voller Bedienungsanleitungen und zwei Barrels mit der Aufschrift „Steuererklärung“. Schildtexte zum Beispiel „Achtung: extrem langweiliges Erwachsenenspielzeug“ und „Eintritt erst ab 18 Jahren Steuerpflicht“.",
      schritte: [
        "Fläche ebnen, etwa 60 × 50 mit Schnee drumherum. Halle 33 × 21, Boden im Schachbrett aus Polished Andesite und Smooth Stone.",
        "Wände 12 hoch aus Bricks, unten 2 Reihen Stone Bricks als Sockel. Alle 4 Blöcke ein Pfeiler aus Stone Bricks, dazwischen hohe Fenster (7 Glass übereinander).",
        "Sheddach: 4 Zähne à 5 Blöcke. Jeder Zahn hat vorne (Norden) eine senkrechte Glaswand mit Dark-Oak-Log-Sprossen und fällt nach Süden mit Spruce Stairs ab. Die Giebeldreiecke an Ost und West mit Bricks schließen.",
        "Zwei Fertigungsstraßen quer durch die Halle: Smooth Stone Slab mit Iron Bars als Rollen, obendrauf Black Carpet als Band und bunte Wolle als Spielzeug.",
        "Über jedem Band vier Stationen auf Iron-Bars-Gestellen: Piston (Stanze), Dispenser (Lackierer), Observer (Prüfer), Piston. Reine Deko, keine Schaltung nötig.",
        "Ecken: Teddy-Näherei mit Looms und Wolle (Westen), Holzwerkstatt mit Crafting Tables, Stonecutter und Anvil (Osten), Verpackung mit Hopper über Chest und Geschenkstapeln.",
        "Galerie an der Nordwand auf Höhe 6: Büro mit Lecterns und Bücherregalen, Geländer aus Fence und Iron Bars, Leiter in der Mitte. Lanterns an Iron Bars von der Decke hängen lassen.",
        "Zwei Schornsteine (3 × 3, 24 hoch) hinter der Halle, oben rot-weiß wie Zuckerstangen, Hay Bale + Campfire für hohen Rauch.",
        "Verladerampe im Osten: Plattform aus Stone Bricks, Vordach aus Spruce Slabs auf Spruce Logs, Rail-Gleis nach draußen, Barrels und Geschenke, daneben der Schlitten.",
        "Toy Shop vorn (15 × 11): Erdgeschoss Stone Bricks mit 8 Schaufenstern, Obergeschoss Fachwerk (Dark Oak Log + Calcite), breite Tür und Durchgang in die Halle, Ladenschild aus Red Concrete mit Gold.",
        "Hinter der Theke die Spruce Trapdoor, Leiter runter in den Ü18-Keller (9 × 9).",
        "Zum Schluss: zwei Nussknacker-Wachen am Eingang, Weg aus Cobblestone, Soul Lanterns, Tannen und Schnee drumherum."
      ],
      tipp: "Erst die Halle als Rohbau, dann das Sheddach Zahn für Zahn von Norden. Die Stationen über dem Band sind reine Optik. Wer will, setzt echte Hopper-Ketten für eine Sortieranlage ein. Schilder machen den Keller-Gag: an die Falltür „Privat. Wirklich.“",
      quelle: { text: "Idee Sheddach: Wikipedia, Sheddach", url: "https://de.wikipedia.org/wiki/Sheddach" } },
    { id: "baeckerei", kat: "baeckerei", kind: "haus", name: "Bäckerei", m: baeckereiPlus, kurz: "Bäckerei mit Fachwerk-Obergeschoss, Erker, Kuchen im Schaufenster, Blumenkästen, Bank vor der Tür, vier Backöfen und rauchendem Schornstein.",
      schritte: ["Fundament 9 × 11, Wände 2 dick: außen Stone Bricks, innen Spruce Planks.", "Vorn Tür in der Mitte, Schaufenster mit Cakes auf Spruce Slabs.", "Hinten eine Reihe Furnaces als Backöfen, Hay Bales und Brown Wool als Mehlsäcke.", "Schornstein aus Bricks über den Öfen, oben Hay Bale und Campfire.", "Obergeschoss als Fachwerk (Dark Oak Log + Calcite), Erker mit Fenster an der Ostseite, Dach aus Spruce Stairs mit Schneeresten.", "Vorn Blumenkästen (Spruce Trapdoor), Bank, Barrel mit Kuchen und ein Schild mit goldener Brezel."],
      tipp: "Campfire auf einer Hay Bale: der Rauch steigt etwa 24 statt 10 Blöcke, sieht nach echtem Ofenbetrieb aus. Cakes auf Slabs wirken wie eine Auslage.", quelle: Q("Campfire", "Campfire") },
    { id: "kirche", kat: "kirche", kind: "haus", name: "Kirche", m: kirchePlus, kurz: "Erhöhte Steinkirche mit Strebepfeilern, bunten Glasfenstern, Bänken, Altar mit Kerzen und Glockenturm mit Bell und goldener Spitze. Davor ein Weg mit Laternen, Tannen und ein kleiner Friedhof.",
      schritte: ["Sockel aus Stone Bricks 1 hoch, Treppe davor, die Kirche steht erhöht.", "Schiff 11 × 21, Wände Stone Bricks 9 hoch, Strebepfeiler außen alle 4 Blöcke.", "Glasfenster abwechselnd Light Blue, Yellow und Red Stained Glass.", "Dach aus Spruce Stairs, Giebel aus Stone Bricks.", "Innen Bänke aus Spruce Stairs, roter Teppich, Altar aus Block of Quartz mit Candles.", "Turm 5 × 5 vorn, Eingang unten, Glockenstube mit Bell, Helm aus Spruce Planks, Block of Gold oben."],
      tipp: "Eine Bell läutet beim Anklicken oder per Redstone-Signal. Candles (Licht 3 je Kerze) schmelzen keinen Schnee.", quelle: Q("Bell", "Bell") },
    { id: "taverne", kat: "marktplatz", kind: "haus", name: "Taverne mit Durchgang", m: tavernePlus, kurz: "Breite Fachwerk-Taverne mit überbautem Durchgang: links Schankraum mit Fässern, rechts Tische und Kamin, oben Gästezimmer, davor ein Biergarten.",
      schritte: ["Fundament 15 × 11, in der Mitte 3 breit Cobblestone als Gasse.", "Erdgeschoss links und rechts mit 2 dicken Wänden, Durchgang 4 hoch frei lassen.", "Über dem Durchgang eine Decke aus Stone Bricks, das Obergeschoss läuft durch.", "Schanktheke aus Spruce Slabs mit Barrels, Tische aus Fence + Trapdoor, Stairs als Stühle.", "Kamin aus Bricks mit Campfire, Schornstein bis übers Dach.", "Schild und Laterne über dem Durchgang."],
      tipp: "Ein Tisch aus Spruce Fence mit Spruce Trapdoor obendrauf, Stairs als Stühle davor.", quelle: null },
    { id: "schmiede", kat: "exterior", kind: "haus", name: "Schmiede", m: schmiedePlus, kurz: "Vorn offene Schmiede aus Cobblestone mit Esse, Lava im Becken, Furnaces, Anvil, Stonecutter, hohem Schornstein und kleiner Pferdekoppel.",
      schritte: ["Fundament 11 × 9, Wände Cobblestone 4 hoch, Vorderseite offen mit Spruce-Log-Pfosten.", "Esse aus Bricks in der Ecke, Lava in ein vertieftes Becken, rundum eingefasst.", "Furnaces links und rechts der Esse, Werkplatz mit Block of Coal.", "Schornstein aus Bricks, oben Campfire für Rauch.", "Dach aus Spruce Stairs."],
      tipp: "Lava immer ganz einfassen und nicht neben Holz setzen: Lava kann brennbare Blöcke in der Nähe anzünden.", quelle: Q("Lava", "Lava") },
    { id: "fischerei", kat: "hafen", kind: "haus", name: "Fischerei auf Stelzen", m: plus(fischerei), kurz: "Holzhütte auf Spruce-Log-Stelzen im Wasser mit Steg, Fässern und Soul Lanterns.",
      schritte: ["Spruce Logs alle 4 Blöcke als Stelzen bis zum Grund.", "Plattform und Steg aus Spruce Planks 1 über dem Wasser.", "Hütte 9 × 9 aus Spruce Planks, Ecken Spruce Log.", "Steg mit Fence-Geländer und Soul Lanterns am Ende.", "Dach aus Spruce Stairs."],
      tipp: "Am Steg Soul Lanterns statt Lanterns: sie lassen das Eis daneben nicht schmelzen.", quelle: Q("Ice", "Ice") },
    { id: "speicher", kat: "hafen", kind: "haus", name: "Speicher (Speicherstadt)", m: plus(speicher), kurz: "Schmaler, hoher Backstein-Speicher mit drei Ladeluken übereinander und Kranbalken im Giebel.",
      schritte: ["Fundament 7 × 11, Wände Bricks 15 hoch.", "Zwei Zwischenböden aus Spruce Planks.", "Vorn übereinander drei Ladeluken, davor je eine Spruce Slab als Ladekante.", "Schmale Fenster an den Seiten.", "Steiles Dach aus Stone Brick Stairs, Giebel Bricks, Kranbalken aus Spruce Planks."],
      tipp: "Mehrere Speicher dicht nebeneinander, leicht unterschiedlich hoch, wirken wie eine echte Speicherstadt.", quelle: null },
    { id: "leuchtturm", kat: "hafen", kind: "haus", name: "Leuchtturm", m: plus(leuchtturm), kurz: "Rot-weiß gestreifter Leuchtturm, 27 hoch, mit Umgang, Glaskuppel und Froglight als Licht.",
      schritte: ["Rundes Fundament Ø 9 aus Stone Bricks.", "Turm rund, oben leicht schmaler, alle 4 Blöcke Farbe wechseln.", "Plattform mit Fence-Geländer als Umgang.", "Lichtraum aus Glass, innen 2 Ochre Froglights.", "Rotes Spitzdach."],
      tipp: "Froglights leuchten mit Licht 15. Schnee- oder Eisblöcke direkt daneben würden schmelzen, Snow Blocks und Packed Ice nicht.", quelle: Q("Froglight", "Froglight") },
    { id: "adventskranz", kat: "interior", kind: "deko", name: "Adventskranz", m: adventskranz, kurz: "Kranz aus Spruce Leaves mit vier Kerzen auf Slabs und roten Schleifen.", tipp: "Jede Woche eine Candle mehr anzünden (Flint and Steel). Candles stehen sicher auf der Oberseite von Slabs.", quelle: Q("Candle", "Candle") },
    { id: "zuckerstange", kat: "exterior", kind: "deko", name: "Zuckerstange", m: zuckerstange, kurz: "Rot-weiße Zuckerstange, 9 hoch. Mehrere am Wegrand oder um das Lebkuchenhaus.", tipp: "Mit Red und White Concrete Stairs wird die Krümmung runder.", quelle: SK },
    { id: "nussknacker", kat: "interior", kind: "deko", name: "Nussknacker", m: nussknacker, kurz: "Nussknacker-Soldat mit blauer Hose, roter Jacke, goldenen Knöpfen und schwarzem Hut. Zwei davon neben die Tür vom Toy Shop.", tipp: "Statt Wool gehen Concrete-Farben, die wirken kräftiger.", quelle: null },
    { id: "lichterbogen", kat: "marktplatz", kind: "deko", name: "Lichterbogen", m: lichterbogen, kurz: "Holzbogen mit Kerzen oben, wie ein Schwibbogen aus dem Erzgebirge. Fürs Fenster oder als Torbogen am Markt.", tipp: "Candles können bis zu 4 auf einem Block stehen und geben je 3 Licht.", quelle: Q("Candle", "Candle") },
    { id: "marktstand", kat: "marktplatz", kind: "deko", name: "Marktstand", m: marktstand, kurz: "Glühwein- und Kuchenstand mit rot-weißem Dach, Theke, Barrels und Lantern. Mehrere davon bilden den Weihnachtsmarkt.", tipp: "Lanterns nicht direkt neben Schnee oder Eis, sonst schmilzt es. Im Freien besser Soul Lanterns.", quelle: SK },
    { id: "geschenkestapel", kat: "interior", kind: "deko", name: "Geschenkestapel", m: geschenkestapel, kurz: "Gestapelte Geschenke in drei Größen mit Schleifen. Unter den Tannenbaum oder vor den Toy Shop.", tipp: "Verschiedene Größen und Farben nebeneinander wirken lebendiger als gleiche Würfel.", quelle: SK },
    { id: "tuerkranz", kat: "exterior", kind: "deko", name: "Türkranz", m: tuerkranz, kurz: "Kranz aus Spruce Leaves mit roten Beeren und Schleife, über jede Haustür.", tipp: "Selbst gesetzte Leaves verrotten nie, der Kranz braucht keinen Stamm.", quelle: Q("Leaves", "Leaves") },
    { id: "laterne", kat: "exterior", kind: "deko", name: "Straßenlaterne", m: laterne, kurz: "Laterne mit Soul Lantern am Galgen, für Wege und Stege im Schnee.", tipp: "Soul Lantern hat Licht 10 und schmilzt keinen Schnee und kein Eis.", quelle: Q("Soul Lantern", "Lantern") },
    { id: "krippe", kat: "kirche", kind: "deko", name: "Krippe", m: krippe, kurz: "Offener Holzstall mit Futterkrippe, Maria, Josef, Schaf, Ochse und leuchtendem Stern auf dem Dach. Neben die Kirche stellen.",
      schritte: ["Boden 9 × 6 aus Spruce Planks, Ecken Spruce Log 4 hoch.", "Rück- und Seitenwände aus Planks, einzelne Lücken lassen (wirkt wie alte Bretter).", "Dach aus Spruce Slabs, First mit Snow Block.", "Innen Hay Bales, Composter als Krippe mit Yellow Carpet.", "Figuren aus Wolle, Stern: Ochre Froglight auf Fence über dem First."],
      tipp: "Figuren aus Wolle wirken mit Banner-Kopfbedeckungen oder Armor Stands noch echter. Froglight leuchtet 15, ideal als Stern.", quelle: Q("Froglight", "Froglight") },
    { id: "wohnstube", kat: "interior", kind: "deko", name: "Weihnachtliche Wohnstube", m: wohnstube, kurz: "Raum-Ecke 11 × 8: Kamin mit Sims und Kerzen, rotes Sofa, Teppich, Couchtisch, kleiner Weihnachtsbaum, Bücherregal und Geschenke.",
      schritte: ["Boden Dark Oak Planks, zwei Wände aus Spruce Planks mit Log-Pfosten.", "Kamin aus Bricks, Campfire innen, Sims aus Spruce Slabs mit Candles und Lantern.", "Sofa aus Red Wool Slabs mit Spruce Stairs als Armlehnen.", "Teppich im Schachbrett Red/White Carpet, Couchtisch aus Fence + Trapdoor.", "Baum in die Fensterecke, Geschenke drunter."],
      tipp: "Campfire im Kamin nicht direkt unter Holz: brennt zwar nicht weiter, aber drauf treten tut weh. Ein Block Luft über dem Feuer reicht.", quelle: Q("Campfire", "Campfire") },
    { id: "festtafel", kat: "interior", kind: "deko", name: "Festtafel", m: festtafel, kurz: "Lange Tafel für das Weihnachtsessen mit Kuchen, Kerzen, Stühlen und Kronleuchter aus Fence und Lantern.",
      tipp: "Spruce Slabs auf Fences ergeben eine durchgehende Tischplatte. Candles stehen auf der Oberseite einer Slab.", quelle: Q("Candle", "Candle") },
    { id: "steg", kat: "hafen", kind: "deko", name: "Steg mit Anlegeplatz", m: steg, kurz: "21 lang, 5 breit, mit Pfählen, Fässern, Soul Lanterns, breitem Anlegeplatz und kleinem Ladekran.",
      schritte: ["Spruce Logs als Pfähle alle 4 Blöcke bis zum Grund.", "Belag aus Spruce Planks, ab und zu Stripped Spruce Log für Abwechslung.", "Fence-Pfosten an den Pfählen, Soul Lanterns obendrauf.", "Am Ende ein breiter Anlegeplatz mit Kran aus Log, Planks und Fence."],
      tipp: "Boote am Steg parken: Lead am Fence-Pfosten hält ein Boot nicht, aber ein Block Abstand zum Steg und ein Slab davor schon. Soul Lanterns schmelzen kein Eis.", quelle: Q("Ice", "Ice") },
    { id: "eislaufbahn", kat: "marktplatz", kind: "deko", name: "Eislaufbahn am Markt", m: eislaufbahn, kurz: "Ovale Eisfläche aus Packed Ice mit Holzbande, Laternen, Weihnachtsbaum in der Mitte und kleiner Tribüne.",
      tipp: "Packed Ice schmilzt nie, normales Ice schon bei Licht über 11. Auf Eis rutscht man beim Laufen, das ist der Spaß. Mit Booten wird daraus eine Mini-Rennbahn.", quelle: Q("Packed Ice", "Packed_Ice") }
  ];
  return { items, h: { box, ring, dach, fachwerk, verschoenern, schneeBoden, hash, nussknacker, fromRows } };
})();
