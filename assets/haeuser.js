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

  /* ---------- Toy Shop mit geheimem Keller ---------- */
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

  const Q = (t, p) => ({ text: "Minecraft Wiki: " + t, url: "https://minecraft.wiki/w/" + p });
  const SK = { text: "Idee: Sportskeeda, 7 best Minecraft Christmas build designs", url: "https://www.sportskeeda.com/minecraft/7-best-minecraft-christmas-build-designs" };
  const items = [
    { id: "toyshop", kind: "haus", name: "Toy Shop", m: toyshop, kurz: "Spielzeugladen mit Schaufenstern, Theke, Regalen und Elfen-Werkstatt oben. Hinter der Theke führt eine Falltür in den geheimen Ü18-Keller.",
      gag: "Der Ü18-Raum ist ein Witz: Schild „Nur für Erwachsene“, drinnen nur Spielzeug für große Kinder: Modelleisenbahn, Brettspiel, eine Wand voller Bedienungsanleitungen und zwei Barrels mit der Aufschrift „Steuererklärung“. Schildtexte zum Beispiel „Achtung: extrem langweiliges Erwachsenenspielzeug“ und „Eintritt erst ab 18 Jahren Steuerpflicht“.",
      schritte: ["Fundament 11 × 13 aus Stone Bricks, Keller 6 tief darunter ausheben.", "Wände 2 dick: außen Stone Bricks, innen Spruce Planks, Ecken Spruce Log bis unters Dach.", "Vorn Tür in der Mitte, links und rechts Schaufenster mit Spielzeug auf Spruce Slabs.", "Theke mit Barrels, dahinter die Falltür (Spruce Trapdoor) und die Leiter in den Keller.", "Obergeschoss aus Spruce Planks mit Werkbänken und Kisten, Ladenschild aus Red Concrete über der Tür.", "Dach: Spruce Stairs, 1 Block Überstand, Giebel aus Spruce Planks."],
      tipp: "Schilder mit Text machen den Gag: an die Falltür „Privat. Wirklich.“ und unten „Ü18: Steuern, Versicherungen, Modelleisenbahn“.", quelle: Q("Trapdoor", "Trapdoor") },
    { id: "baeckerei", kind: "haus", name: "Bäckerei", m: baeckerei, kurz: "Kleine Bäckerei mit Kuchen im Schaufenster, Verkaufstheke, vier Backöfen und rauchendem Schornstein.",
      schritte: ["Fundament 9 × 11, Wände 2 dick wie beim Toy Shop.", "Vorn Tür in der Mitte, Schaufenster mit Cakes auf Spruce Slabs.", "Hinten eine Reihe Furnaces als Backöfen, Hay Bales und Brown Wool als Mehlsäcke.", "Schornstein aus Bricks über den Öfen, oben Hay Bale und Campfire.", "Obergeschoss und Dach wie beim Toy Shop."],
      tipp: "Campfire auf einer Hay Bale: der Rauch steigt etwa 24 statt 10 Blöcke, sieht nach echtem Ofenbetrieb aus. Cakes auf Slabs wirken wie eine Auslage.", quelle: Q("Campfire", "Campfire") },
    { id: "kirche", kind: "haus", name: "Kirche", m: kirche, kurz: "Erhöhte Steinkirche mit Strebepfeilern, bunten Glasfenstern, Bänken, Altar mit Kerzen und Glockenturm mit Bell und goldener Spitze.",
      schritte: ["Sockel aus Stone Bricks 1 hoch, Treppe davor, die Kirche steht erhöht.", "Schiff 11 × 21, Wände Stone Bricks 9 hoch, Strebepfeiler außen alle 4 Blöcke.", "Glasfenster abwechselnd Light Blue, Yellow und Red Stained Glass.", "Dach aus Spruce Stairs, Giebel aus Stone Bricks.", "Innen Bänke aus Spruce Stairs, roter Teppich, Altar aus Block of Quartz mit Candles.", "Turm 5 × 5 vorn, Eingang unten, Glockenstube mit Bell, Helm aus Spruce Planks, Block of Gold oben."],
      tipp: "Eine Bell läutet beim Anklicken oder per Redstone-Signal. Candles (Licht 3 je Kerze) schmelzen keinen Schnee.", quelle: Q("Bell", "Bell") },
    { id: "taverne", kind: "haus", name: "Taverne mit Durchgang", m: taverne, kurz: "Breite Taverne mit überbautem Durchgang in der Mitte: links Schankraum mit Fässern, rechts Tische und Kamin, oben Gästezimmer.",
      schritte: ["Fundament 15 × 11, in der Mitte 3 breit Cobblestone als Gasse.", "Erdgeschoss links und rechts mit 2 dicken Wänden, Durchgang 4 hoch frei lassen.", "Über dem Durchgang eine Decke aus Stone Bricks, das Obergeschoss läuft durch.", "Schanktheke aus Spruce Slabs mit Barrels, Tische aus Fence + Trapdoor, Stairs als Stühle.", "Kamin aus Bricks mit Campfire, Schornstein bis übers Dach.", "Schild und Laterne über dem Durchgang."],
      tipp: "Ein Tisch aus Spruce Fence mit Spruce Trapdoor obendrauf, Stairs als Stühle davor.", quelle: null },
    { id: "schmiede", kind: "haus", name: "Schmiede", m: schmiede, kurz: "Vorn offene Schmiede aus Cobblestone mit Esse, Lava im Becken, Furnaces, Amboss-Platz und hohem Schornstein.",
      schritte: ["Fundament 11 × 9, Wände Cobblestone 4 hoch, Vorderseite offen mit Spruce-Log-Pfosten.", "Esse aus Bricks in der Ecke, Lava in ein vertieftes Becken, rundum eingefasst.", "Furnaces links und rechts der Esse, Werkplatz mit Block of Coal.", "Schornstein aus Bricks, oben Campfire für Rauch.", "Dach aus Spruce Stairs."],
      tipp: "Lava immer ganz einfassen und nicht neben Holz setzen: Lava kann brennbare Blöcke in der Nähe anzünden.", quelle: Q("Lava", "Lava") },
    { id: "fischerei", kind: "haus", name: "Fischerei auf Stelzen", m: fischerei, kurz: "Holzhütte auf Spruce-Log-Stelzen im Wasser mit Steg, Fässern und Soul Lanterns.",
      schritte: ["Spruce Logs alle 4 Blöcke als Stelzen bis zum Grund.", "Plattform und Steg aus Spruce Planks 1 über dem Wasser.", "Hütte 9 × 9 aus Spruce Planks, Ecken Spruce Log.", "Steg mit Fence-Geländer und Soul Lanterns am Ende.", "Dach aus Spruce Stairs."],
      tipp: "Am Steg Soul Lanterns statt Lanterns: sie lassen das Eis daneben nicht schmelzen.", quelle: Q("Ice", "Ice") },
    { id: "speicher", kind: "haus", name: "Speicher (Speicherstadt)", m: speicher, kurz: "Schmaler, hoher Backstein-Speicher mit drei Ladeluken übereinander und Kranbalken im Giebel.",
      schritte: ["Fundament 7 × 11, Wände Bricks 15 hoch.", "Zwei Zwischenböden aus Spruce Planks.", "Vorn übereinander drei Ladeluken, davor je eine Spruce Slab als Ladekante.", "Schmale Fenster an den Seiten.", "Steiles Dach aus Stone Brick Stairs, Giebel Bricks, Kranbalken aus Spruce Planks."],
      tipp: "Mehrere Speicher dicht nebeneinander, leicht unterschiedlich hoch, wirken wie eine echte Speicherstadt.", quelle: null },
    { id: "leuchtturm", kind: "haus", name: "Leuchtturm", m: leuchtturm, kurz: "Rot-weiß gestreifter Leuchtturm, 27 hoch, mit Umgang, Glaskuppel und Froglight als Licht.",
      schritte: ["Rundes Fundament Ø 9 aus Stone Bricks.", "Turm rund, oben leicht schmaler, alle 4 Blöcke Farbe wechseln.", "Plattform mit Fence-Geländer als Umgang.", "Lichtraum aus Glass, innen 2 Ochre Froglights.", "Rotes Spitzdach."],
      tipp: "Froglights leuchten mit Licht 15. Schnee- oder Eisblöcke direkt daneben würden schmelzen, Snow Blocks und Packed Ice nicht.", quelle: Q("Froglight", "Froglight") },
    { id: "adventskranz", kind: "deko", name: "Adventskranz", m: adventskranz, kurz: "Kranz aus Spruce Leaves mit vier Kerzen auf Slabs und roten Schleifen.", tipp: "Jede Woche eine Candle mehr anzünden (Flint and Steel). Candles stehen sicher auf der Oberseite von Slabs.", quelle: Q("Candle", "Candle") },
    { id: "zuckerstange", kind: "deko", name: "Zuckerstange", m: zuckerstange, kurz: "Rot-weiße Zuckerstange, 9 hoch. Mehrere am Wegrand oder um das Lebkuchenhaus.", tipp: "Mit Red und White Concrete Stairs wird die Krümmung runder.", quelle: SK },
    { id: "nussknacker", kind: "deko", name: "Nussknacker", m: nussknacker, kurz: "Nussknacker-Soldat mit blauer Hose, roter Jacke, goldenen Knöpfen und schwarzem Hut. Zwei davon neben die Tür vom Toy Shop.", tipp: "Statt Wool gehen Concrete-Farben, die wirken kräftiger.", quelle: null },
    { id: "lichterbogen", kind: "deko", name: "Lichterbogen", m: lichterbogen, kurz: "Holzbogen mit Kerzen oben, wie ein Schwibbogen aus dem Erzgebirge. Fürs Fenster oder als Torbogen am Markt.", tipp: "Candles können bis zu 4 auf einem Block stehen und geben je 3 Licht.", quelle: Q("Candle", "Candle") },
    { id: "marktstand", kind: "deko", name: "Marktstand", m: marktstand, kurz: "Glühwein- und Kuchenstand mit rot-weißem Dach, Theke, Barrels und Lantern. Mehrere davon bilden den Weihnachtsmarkt.", tipp: "Lanterns nicht direkt neben Schnee oder Eis, sonst schmilzt es. Im Freien besser Soul Lanterns.", quelle: SK },
    { id: "geschenkestapel", kind: "deko", name: "Geschenkestapel", m: geschenkestapel, kurz: "Gestapelte Geschenke in drei Größen mit Schleifen. Unter den Tannenbaum oder vor den Toy Shop.", tipp: "Verschiedene Größen und Farben nebeneinander wirken lebendiger als gleiche Würfel.", quelle: SK },
    { id: "tuerkranz", kind: "deko", name: "Türkranz", m: tuerkranz, kurz: "Kranz aus Spruce Leaves mit roten Beeren und Schleife, über jede Haustür.", tipp: "Selbst gesetzte Leaves verrotten nie, der Kranz braucht keinen Stamm.", quelle: Q("Leaves", "Leaves") },
    { id: "laterne", kind: "deko", name: "Straßenlaterne", m: laterne, kurz: "Laterne mit Soul Lantern am Galgen, für Wege und Stege im Schnee.", tipp: "Soul Lantern hat Licht 10 und schmilzt keinen Schnee und kein Eis.", quelle: Q("Soul Lantern", "Lantern") }
  ];
  return { items };
})();
