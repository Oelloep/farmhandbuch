/* Innenräume (24.12.): Fabrikhalle, Geschenk-Shop und Kuppel, dazu das bewegte Fließband und die Geschenkemaschine einzeln.
   Maße nach Öllöps Bau: Halle 33 × 21 außen, Shop 15 × 11 außen mit 5 + 4 Blöcken Raumhöhe, Kuppel Ø 41.
   Koordinaten der Halle wie in haeuser.js (spielzeugfabrik): x 0–32, z 0–20, Shop x 9–23, z 20–30. Boden y = 0.
   Eigener Entwurf, nicht im Spiel getestet. Außenwände sind nur zur Orientierung 3 Blöcke hoch eingezeichnet (Tag "bestand"). */
(function () {
  if (!window.HAUS || !window.SANTA) return;
  const ROT = "Red Concrete", WEISS = "White Concrete", GRUEN = "Green Concrete", KU = "Waxed Block of Copper", KUS = "Waxed Cut Copper", BULB = "Waxed Copper Bulb";
  const SW = "Polished Blackstone Bricks", BAND = "Polished Blackstone Slab", DP = "Dark Oak Planks", SP = "Spruce Planks", TD = "Dark Oak Trapdoor", REGAL = "Spruce Shelf";
  const GES = ["Red Wool", "Green Wool", "White Wool", "Yellow Wool"];

  // Modell mit Bauabschnitt je Block; der letzte Setzer gewinnt
  function Neu(){
    const M = new window.SANTA.Model(), setzen = M.set.bind(M);
    M.teil = new Map(); let tag = "";
    M.set = (x, y, z, b) => { setzen(x, y, z, b); if (b) M.teil.set(M.key(x, y, z), tag); else M.teil.delete(M.key(x, y, z)); };
    M.als = (t, fn) => { const a = tag; tag = t; fn(); tag = a; };
    M.box = (x0, y0, z0, x1, y1, z1, b) => { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) M.set(x, y, z, typeof b === "function" ? b(x, y, z) : b); };
    M.liste = (b, L) => L.forEach(([x, y, z]) => M.set(x, y, z, b));
    return M;
  }

  /* Bewegtes Band, läuft von West nach Ost. Senkrechter Umlauf: oben (y = 2) hin, unten (y = 1) zurück.
     len = Blöcke pro Reihe, höchstens 13 (Piston schiebt höchstens 12). 2 × len Plätze, davon 2 frei.
     Vier normale Pistons: P1 schiebt oben nach Osten, P2 drückt am Ostende runter, P3 schiebt unten nach Westen, P4 hebt am Westende hoch. */
  function umlauf(len, jede){
    const n = 2 * len - 2, ring = [];
    for (let i = 0; i < n; i++) ring.push(i % jede === 0 ? GES[(i / jede) % GES.length] : BAND);
    return ring;                                                                    // Startstellung: oben 0 … len-2, unten len-1 … 1
  }
  function band(M, x0, z, len, jede){
    const ring = umlauf(len, jede), x1 = x0 + len - 1;
    ring.forEach((b, i) => i < len - 1 ? M.set(x0 + i, 2, z, b) : M.set(x1 - (i - (len - 1)), 1, z, b));
    M.set(x0 - 1, 2, z, "Piston"); M.set(x1, 3, z, "Piston"); M.set(x1 + 1, 1, z, "Piston"); M.set(x0, 0, z, "Piston");
    for (let x = x0 + 1; x < x1; x++) for (const d of [-1, 1]) M.set(x, 1, z + d, TD);   // Seitenblende verdeckt den Rücklauf
  }
  // Endstation: Kasten über dem Ostende, versteckt P2 und P3
  function endstation(M, x1, z){
    M.box(x1 - 1, 1, z - 1, x1 + 2, 4, z + 1, (x, y, zz) => {
      const rand = x === x1 - 1 || x === x1 + 2 || zz !== z || y === 4;
      if (!rand) return M.get(x, y, zz) || null;
      if (x === x1 - 1 && zz === z && y < 4) return M.get(x, y, zz) || null;        // Einlauf
      return y === 1 ? SW : zz === z || (y === 4 && x === x1) ? GRUEN : ROT;
    });
    M.set(x1 + 1, 5, z, "Green Wool"); M.set(x1, 5, z, "Green Wool");               // Schleife
    M.set(x1 + 2, 3, z, BULB);
  }

  // Prüf-Portal über dem Band: zwei Kupferpfosten, Balken mit Lampe. Band und Geschenke laufen frei darunter durch
  function portal(M, x, z){ for (const d of [-2, 2]) M.box(x, 1, z + d, x, 4, z + d, KUS); M.box(x, 5, z - 2, x, 5, z + 2, KUS); M.set(x, 4, z, BULB); }

  /* Geschenkemaschine: 7 tief (x), 12 breit (z), Wände 1 dick, innen hohl für die Schaltung. Front nach Osten.
     Zwei Band-Ausgänge bei z0+2 und z0+9, in der Mitte ein 2 breiter Tunnel für die Loren. */
  function maschine(M, x0, z0, bahnen = [2, 9]){
    const x1 = x0 + 6, z1 = z0 + 11, H = 8;
    for (let y = 1; y <= H; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) {
      const ex = x === x0 || x === x1, ez = z === z0 || z === z1; if (!ex && !ez) continue;
      M.set(x, y, z, ex && ez ? KUS : y === 1 ? SW : ez && x === x0 + 3 ? GRUEN : y === 5 ? WEISS : ROT);
    }
    M.box(x0, H + 1, z0, x1, H + 1, z1, (x, y, z) => x === x0 || x === x1 || z === z0 || z === z1 ? KUS : x === x0 + 3 ? GRUEN : ROT);                                          // Deckel
    for (const b of bahnen) {                                                          // Ausgänge mit schwarzem Rahmen
      const z = z0 + b;
      for (let y = 1; y <= 4; y++) for (const d of [-1, 1]) M.set(x1, y, z + d, SW);
      M.set(x1, 4, z, SW); M.set(x1, 3, z, null); M.set(x1, 1, z, null);
    }
    // Lorentunnel in der Mitte, innen mit Kupfer ausgekleidet, damit man die Schaltung nicht sieht
    for (let y = 1; y <= 3; y++) for (const d of [5, 6]) M.set(x1, y, z0 + d, null);
    for (let x = x0 + 2; x < x1; x++) { for (let y = 1; y <= 3; y++) { M.set(x, y, z0 + 4, SW); M.set(x, y, z0 + 7, SW); } for (let d = 4; d <= 7; d++) M.set(x, 4, z0 + d, SW); }
    for (let y = 1; y <= 3; y++) for (const d of [5, 6]) M.set(x0 + 1, y, z0 + d, SW);
    // Zahnrad in der Mitte der Front, 6 × 6, 1 Block vor der Wand, Ecken frei
    const rad = [".#..#.", "######", ".#oo#.", ".#oo#.", "######", ".#..#."];
    rad.forEach((r, i) => [...r].forEach((c, k) => { if (c !== ".") M.set(x1 + 1, 10 - i, z0 + 3 + k, c === "o" ? BULB : KU); }));
    // Schaugläser: dahinter liegt Spielzeug, keine Wand
    for (const d of [1, 2, 9, 10]) for (const y of [6, 7]) { M.set(x1, y, z0 + d, "Glass"); M.set(x1 - 1, y, z0 + d, y === 6 ? GES[d % 4] : null); M.set(x1 - 1, 5, z0 + d, DP); }
    // Trichter oben
    M.box(x0 + 1, H + 2, z0 + 3, x0 + 5, H + 3, z0 + 8, (x, y, z) => x === x0 + 1 || x === x0 + 5 || z === z0 + 3 || z === z0 + 8 ? (y === H + 2 ? KUS : KU) : y === H + 2 ? GES[(x + z) % 4] : null);
    // Zwei Zuckerstangen-Schlote
    for (const z of [z0 + 1, z1 - 1]) for (let y = H + 2; y <= H + 4; y++) M.set(x0 + 1, y, z, y % 2 ? WEISS : ROT);
    // Wartungstür hinten
    M.set(x0, 1, z0 + 9, "Spruce Door"); M.set(x0, 2, z0 + 9, "Spruce Door");
  }

  // Kleine Bausteine, alle höchstens 3 hoch, damit sie unter den Fenstern (ab y = 4) bleiben
  const geschenk = (M, x, y, z, i) => M.set(x, y, z, GES[i % 4]);
  function geschenkGross(M, x, y, z, a, b, n = 3){ M.box(x, y, z, x + n - 1, y + n - 1, z + n - 1, (X, Y, Z) => X === x + 1 || Z === z + 1 ? b : a); M.set(x + 1, y + n, z + 1, b); }
  // Hängende Lampe: Iron Chain von der Decke bis zur Lantern
  const lampe = (M, x, z, y, oben) => { M.set(x, y, z, "Lantern"); for (let h = y + 1; h <= oben; h++) M.set(x, h, z, "Iron Chain"); };

  /* ---------- Fabrikhalle ---------- */
  const FN = [2, 6, 10, 14, 18, 22, 26, 30], FS = [2, 6, 26, 30], FO = [2, 6, 14, 18];
  function halle(){
    const M = Neu();
    M.als("bestand", () => {
      M.box(0, 0, 0, 32, 0, 20, (x, y, z) => x === 0 || x === 32 || z === 0 || z === 20 ? "Stone Bricks" : (x + z) % 2 ? "Polished Andesite" : "Smooth Stone");
      M.box(0, 1, 0, 32, 3, 20, (x, y, z) => x === 0 || x === 32 || z === 0 || z === 20 ? "Bricks" : null);
      M.box(15, 1, 20, 17, 3, 20, null);                                                // Durchgang zum Shop
      M.box(32, 2, 7, 32, 3, 13, null);                                                // Tor zur Rampe
    });
    M.als("baender", () => { for (const z of [6, 13]) {
      for (let x = 10; x <= 25; x++) for (const d of [-2, 2]) M.set(x, 0, z + d, x % 2 ? ROT : WEISS);   // rot-weiße Bodenmarkierung
      band(M, 10, z, 13, 3); endstation(M, 22, z); portal(M, 15, z); portal(M, 19, z); } });
    M.als("maschine", () => {
      const vor = [[9, 2, 6], [9, 2, 13]].map(p => [p, M.get(...p)]);
      maschine(M, 3, 4);
      M.als("baender", () => vor.forEach(([p, b]) => M.set(...p, b)));
      // Kontrollsteg vor der Maschine auf Höhe 5, Treppe an der Nordseite
      M.box(10, 5, 4, 11, 5, 15, (x, y, z) => x === 10 && z >= 8 && z <= 11 ? null : "Spruce Slab");
      for (let z = 4; z <= 15; z++) M.set(12, 5, z, "Spruce Slab"), M.set(12, 6, z, "Dark Oak Fence");
      for (const x of [10, 11]) M.set(x, 6, 15, "Dark Oak Fence");
      M.set(10, 6, 4, "Lectern");
      for (const z of [4, 8, 11, 15]) M.box(12, 1, z, 12, 4, z, "Dark Oak Fence");
      for (let k = 0; k < 5; k++) { M.set(15 - k, 1 + k, 3, "Spruce Stairs"); if (k > 1) M.set(15 - k, k, 3, "Dark Oak Fence"); }
      M.set(10, 5, 3, "Spruce Slab");
    });
    M.als("loren", () => {
      // Mittelgang: Gleis z = 10 vom Maschinentunnel bis zur Rampe. Powered Rails mit Block of Redstone darunter im Boden
      for (let x = 5; x <= 30; x++) { const p = x === 5 || x === 6 || x === 12 || x === 20 || x === 28 || x === 30; M.set(x, 1, 10, p ? "Powered Rail" : "Rail"); if (p) M.set(x, 0, 10, "Block of Redstone"); }
      M.set(31, 1, 10, "Powered Rail"); M.set(31, 0, 10, "Block of Redstone"); M.set(32, 1, 10, "Stone Bricks"); M.set(32, 2, 10, "Rail");
    });
    M.als("werkstaetten", () => {
      // Nordwand, Holzwerkstatt: Stämme, Säge, Werkbänke
      for (let x = 17; x <= 19; x++) { M.set(x, 1, 1, "Spruce Log"); if (x < 19) M.set(x, 2, 1, "Spruce Log"); }
      [["Stonecutter", 13], ["Crafting Table", 14], ["Fletching Table", 15], ["Smithing Table", 16]].forEach(([b, x]) => M.set(x, 1, 1, b));
      [13, 14, 15].forEach(x => M.set(x, 3, 1, REGAL));
      // Farbküche: drei Kessel, dahinter Farbvorrat
      [21, 23, 25].forEach((x, i) => { M.set(x, 1, 2, "Cauldron"); M.set(x, 1, 1, "Barrel"); M.set(x, 2, 1, [ROT, GRUEN, "Yellow Concrete"][i]); });
      [22, 24].forEach(x => M.set(x, 1, 1, "Barrel"));
      // Papierrollen in der Nordost-Ecke
      M.box(28, 1, 1, 30, 1, 1, "Red Wool"); M.box(28, 2, 1, 30, 2, 1, "White Wool"); M.box(28, 3, 1, 30, 3, 1, "Green Wool"); M.box(27, 1, 1, 27, 3, 1, "Dark Oak Log"); M.box(31, 1, 1, 31, 3, 1, "Dark Oak Log");
      // Südwand Ost, Teddy-Näherei
      [19, 20, 22, 23].forEach(x => M.set(x, 1, 19, "Loom")); M.set(21, 1, 19, "Barrel"); M.set(24, 1, 19, "Barrel");
      [19, 20, 21, 22, 23, 24].forEach((x, i) => M.set(x, 3, 19, i % 2 ? "Brown Wool" : REGAL));
      M.box(20, 1, 16, 22, 1, 17, DP); M.set(20, 2, 16, "Brown Wool"); M.set(22, 2, 17, "Brown Wool"); M.set(21, 2, 16, "Candle");
      // Teddybär, 2 breit, sitzt vor der Wand
      M.box(25, 1, 18, 26, 2, 19, "Brown Wool"); M.box(25, 3, 19, 26, 3, 19, "Brown Wool");
      // Südwand West, Wunschzettel-Post
      M.set(9, 1, 19, "Lectern"); M.set(10, 1, 19, "Chiseled Bookshelf"); M.set(11, 1, 19, "Chiseled Bookshelf"); M.set(12, 1, 19, "Cartography Table"); M.set(13, 1, 19, "Barrel");
      [10, 11].forEach(x => { M.set(x, 2, 19, "Chiseled Bookshelf"); M.set(x, 3, 19, REGAL); });
      // Kakao-Ecke hinten links
      M.set(1, 1, 19, "Smoker"); M.set(2, 1, 19, "Barrel"); M.set(3, 1, 19, "Cauldron"); M.set(5, 1, 18, "Dark Oak Fence"); M.set(5, 2, 18, "Red Carpet"); M.set(4, 1, 18, "Spruce Stairs"); M.set(6, 1, 18, "Spruce Stairs");
    });
    M.als("versand", () => {
      // Sortierung am Bandende: Copper Golem trägt aus der Copper Chest in die Chests
      M.set(27, 1, 7, "Copper Chest"); [[27, 4], [29, 4], [31, 4], [27, 15], [29, 15], [31, 15]].forEach(([x, z]) => M.set(x, 1, z, "Chest"));
      // Zwei Pack-Tische
      for (const z of [5, 13]) { M.box(28, 1, z, 29, 1, z + 1, DP); geschenk(M, 28, 2, z, z); M.set(29, 2, z + 1, "White Carpet"); }
      // Geschenkeberg neben dem Tor
      geschenkGross(M, 28, 1, 17, "Red Wool", "Yellow Wool", 2);
      [[30, 1, 17], [31, 1, 18], [31, 2, 18], [30, 1, 19], [27, 1, 18]].forEach((p, i) => geschenk(M, ...p, i + 1));
    });
    M.als("kran", () => {
      // Brückenkran über den Fenstern (y = 11), großes Geschenk am Haken
      for (const x of [16, 18]) M.box(x, 11, 1, x, 11, 19, "Stripped Dark Oak Log");
      for (let z = 1; z <= 19; z += 3) M.set(17, 11, z, "Dark Oak Slab");
      M.box(16, 12, 9, 18, 12, 11, KU); M.set(17, 11, 10, KU); M.box(17, 10, 10, 17, 10, 10, "Iron Chain");
      M.box(16, 7, 9, 18, 9, 11, (x, y, z) => x === 17 || z === 10 ? "Green Wool" : "Red Wool");
      // Farbleitungen aus Kupfer: von der Maschine über den Kran hinweg zu den drei Kesseln
      M.box(8, 10, 5, 8, 11, 5, KU); M.box(8, 12, 5, 25, 12, 5, KU);
      for (const x of [21, 23, 25]) { M.box(x, 12, 2, x, 12, 4, KU); M.box(x, 3, 2, x, 11, 2, KU); }
      // Lampen an zwei Balken quer durch die Halle
      for (const x of [1, 27]) M.box(x, 12, 1, x, 12, 19, "Dark Oak Log");
      for (const z of [4, 10, 16]) lampe(M, 27, z, 9, 11);
      for (const z of [4, 12, 16]) lampe(M, 1, z, 9, 11);
      for (const z of [4, 16]) lampe(M, 17, z, 9, 10);
    });
    return M;
  }

  /* ---------- Geschenk-Shop: innen 13 × 9, EG 5 hoch, Decke y = 6, OG y 7–10 ---------- */
  function shop(){
    const M = Neu();
    M.als("bestand", () => {
      M.box(9, 0, 20, 23, 0, 30, (x, y, z) => x === 9 || x === 23 || z === 20 || z === 30 ? "Stone Bricks" : SP);
      M.box(9, 1, 20, 23, 3, 30, (x, y, z) => (x === 9 || x === 23 || z === 20 || z === 30) ? (x === 16 || z === 25 ? GRUEN : "Red Concrete") : null);
      for (const z of [20, 30]) M.box(15, 1, z, 17, 3, z, null);
      for (const x of [10, 11, 12, 13, 19, 20, 21, 22]) for (const y of [2, 3]) M.set(x, y, 30, "Glass");
    });
    M.als("eg", () => {
      // Roter Läufer von der Haustür bis zur Halle
      M.box(15, 1, 20, 17, 1, 30, (x, y, z) => x === 16 ? "Red Carpet" : null);
      // Verkaufstheke links, dahinter Regalwand
      for (let z = 23; z <= 27; z++) M.set(13, 1, z, z === 25 ? "Barrel" : DP);
      M.set(12, 1, 23, DP); M.set(13, 2, 23, "Lantern"); M.set(13, 2, 26, "Candle"); geschenk(M, 13, 2, 27, 0);
      for (let z = 23; z <= 27; z++) { M.set(10, 1, z, "Barrel"); M.set(10, 2, z, REGAL); M.set(10, 3, z, REGAL); M.set(10, 4, z, z % 2 ? "Red Wool" : "White Wool"); }
      // Rot-weiß gestreifter Baldachin direkt unter der Decke, markiert die Kasse
      for (let z = 23; z <= 27; z++) for (const x of [12, 13]) M.set(x, 5, z, z % 2 ? "Red Wool" : "White Wool");
      // Einpack-Station an der Hallenwand (Falltür bei 12/22 bleibt frei)
      M.set(10, 1, 21, "Loom"); M.set(11, 1, 21, DP); M.set(12, 1, 21, DP); M.set(13, 1, 21, DP); M.set(11, 2, 21, "White Carpet"); M.set(13, 2, 21, "Green Wool");
      [11, 12, 13].forEach(x => M.set(x, 4, 21, REGAL));
      // Schaufenster: nur niedrige Podeste, das Glas bleibt frei
      [[10, "Red Wool"], [12, "Yellow Wool"], [20, "Green Wool"], [22, "White Wool"]].forEach(([x, b]) => { M.set(x, 1, 29, DP); M.set(x, 2, 29, b); });
      for (const x of [11, 13, 19, 21]) M.set(x, 1, 29, "Dark Oak Slab");
      // Spielzeugwand rechts und Verkaufstisch davor
      for (let z = 24; z <= 27; z++) { M.set(22, 1, z, "Barrel"); M.set(22, 2, z, REGAL); M.set(22, 3, z, REGAL); }
      M.box(19, 1, 25, 20, 1, 26, DP); M.set(19, 2, 25, "Yellow Wool"); M.set(20, 2, 26, "Red Wool"); M.set(20, 2, 25, "Candle");
      // Stauraum unter der Treppe
      M.set(19, 1, 21, "Barrel"); M.set(18, 1, 21, "Barrel"); M.set(18, 2, 21, "Barrel");
    });
    M.als("treppe", () => {
      // Treppe 2 breit an der Hallenwand, 6 Stufen von x = 22 nach x = 17, Loch in der Decke
      M.box(10, 6, 21, 22, 6, 29, SP);
      M.box(17, 6, 21, 20, 6, 22, null);
      for (let k = 0; k < 6; k++) for (const z of [21, 22]) { M.set(22 - k, 1 + k, z, "Dark Oak Stairs"); if (k > 0 && k < 5 && z === 22) M.set(22 - k, k, z, "Dark Oak Planks"); if (k > 0 && k < 5 && z === 21 && !M.get(22 - k, k, z)) M.set(22 - k, k, z, "Dark Oak Planks"); }
      for (let x = 18; x <= 21; x++) M.set(x, 7, 23, "Dark Oak Fence");
      for (const z of [21, 22]) M.set(21, 7, z, "Dark Oak Fence");
      // Luftraum 3 × 3 über dem Läufer mit Geländer, Kronleuchter hängt durch
      M.box(15, 6, 25, 17, 6, 27, null);
      for (let x = 14; x <= 18; x++) for (let z = 24; z <= 28; z++) if (x === 14 || x === 18 || z === 24 || z === 28) M.set(x, 7, z, "Dark Oak Fence");
      M.box(16, 7, 26, 16, 10, 26, "Iron Chain"); M.set(16, 6, 26, KU);
      for (const [x, z] of [[15, 26], [17, 26], [16, 25], [16, 27]]) { M.set(x, 6, z, "Iron Chain"); M.set(x, 5, z, "Lantern"); }
      M.set(16, 5, 26, "Green Wool");
    });
    M.als("og", () => {
      // Foto-Ecke mit Santas Sessel, Westwand
      M.box(10, 7, 25, 10, 8, 27, "Red Wool"); M.set(10, 9, 26, "Yellow Wool"); M.set(11, 7, 25, "Red Wool"); M.set(11, 7, 27, "Red Wool"); M.set(11, 7, 26, "Red Wool Stairs");
      M.set(12, 7, 26, "Red Carpet"); M.set(13, 7, 26, "Red Carpet");
      M.set(10, 7, 24, "Bookshelf"); M.set(10, 8, 24, "Lantern"); M.set(10, 7, 28, "Bookshelf"); M.set(10, 8, 28, "Lantern");
      // Riesen-Teddy in der Ecke
      M.box(10, 7, 21, 12, 8, 22, "Brown Wool"); M.box(10, 9, 21, 12, 10, 21, "Brown Wool"); M.set(11, 9, 22, "White Wool"); M.set(11, 8, 22, "Red Wool");
      // Wunschzettel-Tisch an der Hallenwand
      M.set(14, 7, 21, "Lectern"); M.set(13, 7, 21, "Barrel");
      // Modelleisenbahn: Ring 4 × 4, Mitte mit Baum
      const ring = [[19, 25], [20, 25], [21, 25], [22, 25], [22, 26], [22, 27], [22, 28], [21, 28], [20, 28], [19, 28], [19, 27], [19, 26]];
      ring.forEach(([x, z]) => M.set(x, 7, z, "Rail")); M.set(20, 7, 25, "Powered Rail"); M.set(20, 6, 25, "Block of Redstone");
      M.set(20, 7, 26, "Spruce Log"); M.set(20, 8, 26, "Spruce Leaves"); M.set(20, 9, 26, "Spruce Leaves"); M.set(21, 7, 27, "White Wool"); M.set(21, 8, 27, "Red Carpet"); M.set(20, 7, 27, "White Carpet"); M.set(21, 7, 26, "White Carpet");
      // Leseecke am Fenster
      M.set(12, 7, 29, "Red Wool Stairs"); M.set(11, 7, 29, "Red Wool Stairs"); M.set(13, 7, 29, "Bookshelf");
      [[12, 23], [20, 23]].forEach(([x, z]) => { M.set(x, 10, z, "Lantern"); });
    });
    return M;
  }

  /* ---------- Kuppel Ø 41, Mitte (0, 0), innen ---------- */
  function kuppel(){
    const M = Neu(), S = window.SANTA, alt = S.build(41), T = id => alt.teile.find(t => t.id === id).M, setz = (id, x, z, k = 0) => M.put(T(id), x, 0, z, k);
    M.als("bestand", () => {
      T("boden").each((x, y, z, b) => M.set(x - 20, y, z - 20, b));
      T("huelle").each((x, y, z, b) => { if (y <= 2) M.set(x - 20, y, z - 20, b); });
    });
    M.als("maschine", () => {
      // Turm auf 15 gekürzt und ohne Türstufe, damit nichts an die Hülle stößt und der Zug vorbeipasst
      T("maschine").each((x, y, z, b) => { if (y <= 15 && z < 7 || (z === 7 && y > 1)) M.set(x - 4, y, z - 13, y === 15 ? "Orange Concrete" : b); });
      // Band von der Ostseite der Maschine zur Packstation
      band(M, 5, -10, 9, 4);
      for (let y = 1; y <= 3; y++) M.set(4, y, -10, y === 2 ? "Piston" : "Yellow Concrete");
      M.box(12, 1, -11, 14, 4, -9, (x, y, z) => { const v = M.get(x, y, z); if (z === -10 && y < 4 && x < 14) return v || null; return y === 4 ? "Orange Concrete" : "Yellow Concrete"; });
      M.set(13, 5, -10, "Red Wool");
    });
    M.als("loren", () => {
      // Spielzeugzug: geschlossener Ring 13 × 13 um den Stern
      const r = 6;
      for (let i = -r; i <= r; i++) for (const [x, z] of [[i, -r], [i, r], [-r, i], [r, i]]) M.set(x, 1, z, "Rail");
      for (const [x, z] of [[-3, -r], [3, r], [r, -3], [-r, 3], [3, -r], [-3, r], [r, 3], [-r, -3]]) { M.set(x, 1, z, "Powered Rail"); M.set(x, 0, z, "Block of Redstone"); }
    });
    M.als("stern", () => {
      // Großer Stern hängt über der Sternwaage. Kette bis zur Hülle, bei dir Länge anpassen
      const Y = "Yellow Concrete", F = "Ochre Froglight";
      M.set(0, 11, 0, F);
      for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) for (let k = 1; k <= 3; k++) M.set(a * k, 11 + b * k, c * k, k === 3 ? "Block of Gold" : Y);
      for (const a of [-1, 1]) for (const b of [-1, 1]) { M.set(a, 11 + b, 0, Y); M.set(0, 11 + b, a, Y); M.set(a, 11, b, Y); }
      let top = 0; T("huelle").each((x, y, z) => { if (x === 20 && z === 20) top = top ? Math.min(top, y) : y; });
      for (let y = 15; y < top; y++) M.set(0, y, 0, "Iron Chain");
    });
    M.als("ost", () => {
      // Werkstatt im Osten: Werkbank, Regal und Papierrolle nebeneinander, Rücken zur Kuppel
      setz("werkbank", 11, -4, 0);
      setz("pack", 16, -1, 1);
      M.set(12, 1, 2, "Copper Chest"); M.set(12, 1, 4, "Chest"); M.set(12, 1, 6, "Chest");
    });
    M.als("west", () => {
      // Leitstand im Westen: runder Bildschirm mit Blick zur Mitte, Pulte links und rechts
      setz("computer", -15, 2, 3);
      setz("pult", -14, 8, 3);
      M.set(-14, 1, -4, "Pink Concrete"); M.set(-14, 1, -5, "Pink Concrete"); M.set(-14, 2, -4, BULB); M.set(-14, 2, -5, "Lever");
    });
    M.als("sued", () => {
      // Santas Ecke im Südwesten mit Sessel, Teppich und Tanne, Geschenkeberg im Südosten
      setz("sessel", -11, 11, 2); 
      M.box(-13, 1, 8, -11, 1, 9, "Red Carpet");
      M.put(S.tanne(9), -6, 0, 14);
      M.put(S.tanne(10), 10, 0, 10);
      M.put(S.geschenk("Light Blue Concrete", "Red Wool"), 4, 0, 11); M.put(S.geschenk("Red Concrete", "Yellow Wool"), 5, 0, 15);
      [[4, 1, 14], [8, 1, 15], [8, 1, 16], [9, 1, 15], [8, 2, 15]].forEach((p, i) => geschenk(M, ...p, i));
      M.put(S.tanne(8), -11, 0, -8);
    });
    return M;
  }

  // Einzelne Stücke
  const nurBand = () => { const M = Neu(); M.als("baender", () => { M.box(0, 0, 0, 17, 0, 4, "Polished Andesite"); band(M, 2, 2, 13, 3); endstation(M, 14, 2); }); return M; };
  const nurMaschine = () => { const M = Neu(); M.als("maschine", () => { M.box(0, 0, 0, 8, 0, 11, "Polished Andesite"); maschine(M, 0, 0); }); return M; };

  const alle = M => [...new Set(M.teil.values())];
  const W = (t, u) => ({ text: "Minecraft Wiki, " + t, url: "https://minecraft.wiki/w/" + u });
  const BESTAND = "Deine Außenwände sind nur 3 Blöcke hoch angedeutet und zählen nicht zum Umbau.";
  const items = [
    { id: "fabrik-innen", name: "Fabrikhalle innen", m: halle, gross: true, kat: "interior",
      kurz: "Einrichtung für die Halle 33 × 21: große Geschenkemaschine im Westen, zwei bewegte Bänder, Loren im Mittelgang, Werkstätten an den Wänden, Brückenkran mit Riesengeschenk. Braucht 12 Blöcke freie Höhe.",
      teile: [
        ["maschine", "1. Maschine + Steg", "Rot mit Kupferkanten, Wände 1 dick, innen hohl. Hinter der Maschine bleiben 2 Blöcke Gang, die Westfenster bleiben frei."],
        ["baender", "2. Bänder", "Zwei gleiche Bänder bei z = 6 und z = 13, also auf deinen jetzigen Linien. Bau erst eins und teste es. Daneben rot-weiße Streifen im Boden als Fabrik-Markierung."],
        ["loren", "3. Loren", "Gleis im Mittelgang, startet im Tunnel der Maschine und trifft die Rampe auf z = 10. Der Block of Redstone liegt im Boden unter der Powered Rail."],
        ["werkstaetten", "4. Werkstätten", "Alles höchstens 3 Blöcke hoch, weil die Fenster erst bei Höhe 4 anfangen."],
        ["versand", "5. Versand", "Sortier-Chests, Pack-Tische und Geschenke neben dem Tor."],
        ["kran", "6. Kran, Leitungen, Licht", "Kran, Lampenbalken und Farbleitungen hängen auf Höhe 11 und 12, über den Fenstern. Nur die drei Fallrohre laufen zwischen den Fenstern nach unten. Bei dir ist die Halle höher: Balken mit Iron Chain an die Decke hängen oder alles mit hochsetzen."]
      ],
      schritte: [
        "Alte Linien und, falls gebaut, die Galerie an der Nordwand abreißen. Die Galerie lief quer durch die Fenster, das war mein Planungsfehler.",
        "Maschine: Grundriss 7 × 12, Sockel Polished Blackstone Bricks, Wände Red Concrete mit einem weißen Ring, Ecken Waxed Cut Copper. Vorne das Zahnrad 1 Block vor die Wand.",
        "Kontrollsteg auf Höhe 5 mit Treppe an der Nordseite. Von dort sieht man auf beide Bänder.",
        "Ein Band nach dem Plan „Bewegtes Fließband“ bauen und testen, dann das zweite.",
        "Gleis im Mittelgang legen. Vor dem Tor geht es eine Stufe hoch auf die Rampe. Minecart with Chest sieht aus wie eine beladene Geschenke-Lore.",
        "Werkstätten an die Wände: Holz, Farbe, Papier im Norden, Näherei und Wunschzettel-Post im Süden.",
        "Kran und Lampen zum Schluss, mit Gerüst."
      ],
      tipp: "Villager nehmen sich die Arbeitsblöcke: Loom = Schäfer, Stonecutter = Steinmetz, Fletching Table = Pfeilmacher, Smithing Table = Werkzeugschmied, Lectern = Bibliothekar. So stehen sie tagsüber von selbst an ihren Stationen. Dazu ein Copper Golem: Er trägt Items aus der Copper Chest in die normalen Chests.",
      fakten: [["Copper Golem", "Block of Copper hinstellen, Carved Pumpkin zuletzt drauf. Trägt bis zu 16 Items aus Copper Chests in Chests, die leer sind oder schon das gleiche Item haben. Mit Honeycomb behandeln, sonst wird er irgendwann zur Statue."], ["Farben", "Nur Rot, Weiß, Grün, Kupfer, dunkles Holz und Schwarz. Gelb nur als kleine Akzente."]],
      insp: "Bodenmarkierung und Steg: „Factory (furnished)“ von Ordinarv (createmod.com). Rot-weiße Streifen und Kisten-Loren: „Santa's Workshop“ (mcbuild.org)", quelle: W("Copper Golem", "Copper_Golem") },
    { id: "geschenkmaschine", name: "Geschenkemaschine", m: nurMaschine, kat: "interior",
      kurz: "Rot-weiße Maschine mit Kupferkanten, Zahnrad, Trichter, Schaugläsern und zwei Band-Ausgängen. 7 × 12, etwa 12 hoch, innen hohl für die Schaltung.",
      schritte: ["Sockel und Wände 1 dick hochziehen, Ausgänge und Tunnel frei lassen.", "Hinter die Schaugläser ein Brett aus Dark Oak Planks mit Wolle als Spielzeug.", "Deckel aus Waxed Cut Copper, darauf der Trichter und die zwei Zuckerstangen-Schlote.", "Zahnrad vorne ansetzen, in der Mitte 4 Waxed Copper Bulbs.", "Wartungstür hinten, damit du an die Schaltung kommst."],
      tipp: "Copper Bulbs schalten bei jedem Redstone-Signal um. Hängst du sie an den Takt vom Band, blinkt das Zahnrad mit.", quelle: W("Copper Bulb", "Copper_Bulb") },
    { id: "fliessband", name: "Bewegtes Fließband", m: nurBand, kat: "interior",
      kurz: "Band, auf dem die Geschenke wirklich fahren: Dunkle Slabs als Band, volle Blöcke als Geschenke. Vier Pistons schieben alles im Kreis, der Rücklauf liegt versteckt darunter.",
      fakten: [["Warum es wie ein Band aussieht", "Slabs sind halb so hoch, die Geschenke stehen also sichtbar oben raus."], ["Länge", "Höchstens 13 Blöcke pro Reihe, weil ein Piston höchstens 12 Blöcke schiebt."], ["Status", "Der Umlauf ist durchgerechnet, die Schaltung ist nicht im Spiel getestet."]],
      schritte: [
        "Zwei Reihen direkt übereinander: oben (Höhe 2) läuft hin, unten (Höhe 1) läuft zurück. 24 Blöcke, 2 Plätze bleiben frei: oben ganz am Ende und unten ganz am Anfang.",
        "Füllung im Muster: 1 Geschenk, 2 Polished Blackstone Slabs (untere Hälfte). Keine Lücken, sonst schieben die Pistons ins Leere.",
        "Vier normale Pistons: P1 am Anfang oben, schiebt nach Osten. P2 über dem Ende, drückt nach unten. P3 am Ende unten, schiebt nach Westen. P4 unter dem Anfang im Boden, schiebt nach oben.",
        "Takt: erst P1 und P3 zusammen, dann P2 und P4 zusammen, immer abwechselnd. Die ersten zwei müssen wieder eingefahren sein, bevor die anderen kommen.",
        "Taktgeber: 8 Repeater im Kreis, alle auf 4 Ticks. Signal für P1 und P3 hinter Repeater 1 abnehmen, für P2 und P4 hinter Repeater 5. Das ergibt etwa alle 3 Sekunden einen Schritt.",
        "Leitungen: P2 von hinten durch die Ostwand der Endstation anschließen, P3 und P4 von unten durch den Boden. Die zwei Takte dürfen sich nirgends berühren. Wird es dir in der Endstation zu eng, mach sie 1 Block länger.",
        "Start mit einem kurzen Knopfdruck (Stone Button). Stopp: ein Redstone Dust im Kreis abbauen.",
        "Seiten unten mit aufgeklappten Dark Oak Trapdoors (im Plan als ganzer Block gezeichnet) verkleiden. Die Endstation versteckt P2 und P3, die Maschine versteckt P1."
      ],
      tipp: "Erst in einer Creative-Testwelt bauen. Ohne Redstone geht es auch als Deko: gleiche Blöcke, Pistons weglassen. Pistons klacken bei jedem Schritt, deshalb der langsame Takt.", insp: "Kolben-Ring aus dem Minecraft Wiki („Ring memory“), hier hochkant gestellt", quelle: W("Piston circuits, Ring memory", "Redstone_circuits/Piston#Ring_memory") },
    { id: "shop-innen", name: "Geschenk-Shop innen", m: shop, gross: true, kat: "interior",
      kurz: "Einrichtung für den Shop im roten Geschenk, innen 13 × 9. Unten Theke, Einpack-Station und Spielzeugwand (5 hoch), oben Santas Foto-Ecke, Riesen-Teddy und fahrende Modelleisenbahn (4 hoch).",
      teile: [
        ["eg", "1. Erdgeschoss", "Roter Läufer von der Haustür zum Durchgang in die Halle, links verkaufen, rechts stöbern."],
        ["treppe", "2. Decke + Treppe", "Decke mit zwei Öffnungen: Treppe an der Hallenwand und ein 3 × 3 Luftraum mit Kronleuchter."],
        ["og", "3. Obergeschoss", "Alles bleibt unter 4 Blöcken. Die Bahn fährt mit einer einzigen Powered Rail im Kreis."]
      ],
      schritte: [
        "Erdgeschoss: Läufer in der Mitte 3 breit frei halten. Theke bei x = 13, dahinter Barrels und Regale.",
        "Schaufenster nur mit einzelnen Podesten bestücken, zwischen den Stücken schaut man in den Laden.",
        "Treppe aus Dark Oak Stairs, 6 Stufen, 2 breit. Darunter Barrels als Lager.",
        "Luftraum mit Dark Oak Fence sichern und den Kronleuchter an Iron Chains durchhängen.",
        "Oben: Sessel und Läufer im Westen, Teddy in der Ecke, Eisenbahn im Südosten."
      ],
      tipp: "Spruce Shelf zeigt drei Items sichtbar an. Nimm Dinge, die wie Spielzeug aussehen: Minecart, Boat, Music Disc, Rocket, Clock, Bell.", quelle: W("Shelf", "Shelf") },
    { id: "kuppel-innen", name: "Kuppel innen (Ø 41)", m: kuppel, gross: true, kat: "santa",
      kurz: "Neue Aufteilung mit festen Bereichen um den Stern: Norden Spielzeugmaschine mit bewegtem Band, Osten Werkstatt, Westen Leitstand mit Rundbildschirm, Südwesten Santas Ecke, Südosten Tanne und Geschenke. Ein Spielzeugzug fährt im Kreis.",
      teile: [
        ["maschine", "1. Maschine + Band", "Gelbe Spielzeugmaschine aus der Serie, an der Ostseite ein kurzes Band (9 lang, 1 Geschenk auf 3 Slabs)."],
        ["loren", "2. Spielzeugzug", "Schienenring 13 × 13, Block of Redstone jeweils im Boden unter der Powered Rail."],
        ["stern", "3. Hängender Stern", "Leuchtet über der Sternwaage und füllt die Höhe. Hängt an Iron Chains, 8 Blöcke über dem Boden."],
        ["ost", "4. Werkstatt (Osten)", "Werkbank, Regal, Papierrolle und Chests für einen Copper Golem."],
        ["west", "5. Leitstand (Westen)", "Der runde rosa Bildschirm schaut zur Mitte, daneben Wunschzettel-Pult und Schaltpult."],
        ["sued", "6. Santa, Tannen, Geschenke", "Der Weg vom Eingang im Süden zum Stern bleibt 5 breit frei."]
      ],
      schritte: ["Boden mit Stern steht zuerst, dann der Schienenring, weil er in den Boden eingelassene Blöcke braucht.", "Maschine nach Norden, Tür zeigt zum Stern.", "Band wie beim Plan „Bewegtes Fließband“, nur 9 lang.", "Osten und Westen einrichten, alles schaut zur Mitte.", "Tannen und Geschenke zum Schluss."],
      tipp: "Am Schienenring kannst du überall drüberlaufen. Ein leeres Minecart anschubsen reicht, die Powered Rails halten es in Bewegung.", quelle: W("Powered Rail", "Powered_Rail") }
  ].map(i => {
    const it = { kind: "haus", ...i };
    if (it.teile) {
      const T = it.teile.map(([id, name, info]) => ({ id, name, info, tags: [id] }));
      it.teile = [{ id: "umbau", name: "Komplett mit deinen Wänden", info: BESTAND, tags: null }, { id: "neu", name: "Nur Einrichtung", info: "Alles Neue ohne Bestand, die Materialliste passt dann genau.", tags: T.map(t => t.id) }, ...T];
    }
    return it;
  });
  window.HAUS.items.push(...items);
  const fab = window.HAUS.items.find(i => i.id === "toyshop");
  if (fab) fab.kurz += " Aktuelle Einrichtung: siehe „Fabrikhalle innen“ und „Geschenk-Shop innen“.";
  window.INTERIEUR = { items, halle, shop, kuppel, umlauf, FN, FS, FO };
})();
