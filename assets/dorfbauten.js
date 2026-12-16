/* Neue Bauprojekte für den Lageplan vom 16.12. (nach Öllöps Skizze):
   Speicherstadt als Reihe aus 4 gleich breiten Speichern, Diagonalhaus, festgefrorenes Segelschiff.
   Eigene Entwürfe, nichts davon im Spiel getestet. Koordinaten: x Osten, z Süden, y oben, Vorderseite Süden. */
(function () {
  if (!window.HAUS || !window.MEDIEVAL) return;
  const { box, hash, schneeBoden } = window.HAUS.h;
  const { stein, dach, girlande, linie, fenster, laterne, kamin, tanne } = window.MEDIEVAL;
  const Model = () => new window.SANTA.Model();
  const SB = "Stone Bricks";

  /* ---------- Speicherstadt: 4 Speicher, je 9 breit, Traufhöhen 15 / 17 / 14 / 16 ---------- */
  const SP_W = 9, SP_D = 13, SP_H = [15, 17, 14, 16];
  function speicherstadt(){
    const M = Model();
    SP_H.forEach((H, i) => {
      const x0 = i * SP_W, x1 = x0 + SP_W - 1, mx = x0 + 4, gruen = i % 2 ? "Cyan Terracotta" : "Green Terracotta";
      box(M, x0, 0, 0, x1, 0, SP_D, SB);
      for (let y = 1; y <= H; y++) for (let z = 0; z <= SP_D; z++) for (let x = x0; x <= x1; x++) {
        if (!(x === x0 || x === x1 || z === 0 || z === SP_D)) continue;
        const ecke = (x === x0 || x === x1) && (z === 0 || z === SP_D);
        M.set(x, y, z, y <= 2 ? stein(x, y, z) : ecke || y % 4 === 3 && y > 3 ? (y % 4 === 3 ? "Stone Bricks" : "Bricks") : hash(x, y, z) < 0.08 ? "Granite" : "Bricks");
      }
      for (let y = 4; y < H; y += 4) box(M, x0 + 1, y, 1, x1 - 1, y, SP_D - 1, "Spruce Planks");        // Speicherböden alle 4 Blöcke
      // Vorderseite (Wasserseite): Ladeluken übereinander in der Mitte, Fenster links und rechts
      for (let y = 1; y + 2 <= H; y += 4) {
        for (let k = 0; k < 3; k++) M.set(mx, y + k, SP_D, null);
        M.set(mx - 1, y + 1, SP_D + 1, "Spruce Trapdoor"); M.set(mx + 1, y + 1, SP_D + 1, "Spruce Trapdoor"); // offene Lukentüren
        if (y > 1) M.set(mx, y - 1, SP_D + 1, "Spruce Slab");
        for (const fx of [x0 + 2, x1 - 2]) { if (y > 1) { fenster(M, fx, y, SP_D); M.set(fx, y + 2, SP_D, "Brick Stairs"); } }
      }
      for (const z of [3, 6, 9]) for (let y = 5; y + 1 < H; y += 4) if (i === 0 || i === 3) fenster(M, i === 0 ? x0 : x1, y, z);
      // Rückseite (Landseite): Tor und Fenster
      for (let y = 1; y <= 3; y++) { M.set(mx, y, 0, null); M.set(mx + 1, y, 0, null); }
      for (let y = 5; y + 1 < H; y += 4) { fenster(M, x0 + 2, y, 0); fenster(M, x1 - 2, y, 0); }
      // Windenerker oben vorn: kleiner Kasten mit grünem Dach und Kranbalken
      box(M, mx - 1, H - 1, SP_D + 1, mx + 1, H + 2, SP_D + 2, "Spruce Planks"); box(M, mx, H - 1, SP_D + 2, mx, H + 1, SP_D + 2, null);
      box(M, mx - 1, H + 3, SP_D + 1, mx + 1, H + 3, SP_D + 3, gruen); M.set(mx, H + 2, SP_D + 3, "Spruce Planks"); M.set(mx, H + 1, SP_D + 3, "Iron Bars"); M.set(mx, H, SP_D + 3, "Iron Bars");
      // steiles Dach, Giebel zum Wasser, Giebel aus Bricks, Firstspitze in Grün
      const top = dach(M, x0, x1, 0, SP_D, H + 1, { axis: "z", r: 2, schnee: 0.55, giebel: "Bricks" });
      M.set(mx, top, 0, gruen); M.set(mx, top, SP_D, gruen);
      kamin(M, x0 + 1, 2, H + 1, top);
      // Weihnachten: Kranz an der obersten Luke, Lichterkette unter der Traufe
      M.set(mx, H - 1 >= 4 ? 4 * Math.floor((H - 3) / 4) + 2 : 3, SP_D + 1, "Spruce Leaves");
      girlande(M, linie(x0, x1, H, SP_D + 1).filter(([x]) => Math.abs(x - mx) > 1));
      // innen: Fässer, Kisten, Heu
      [[x0 + 1, 1], [x0 + 2, 1], [x1 - 1, 1], [x1 - 1, 2]].forEach(([x, z]) => M.set(x, 1, z, "Barrel"));
      M.set(x0 + 1, 5, 2, "Chest"); M.set(x1 - 1, 5, SP_D - 1, "Hay Bale"); M.set(mx, 3, SP_D - 2, "Lantern");
    });
    // Kaikante davor mit Pollern und Laternen
    box(M, -1, 0, SP_D + 1, SP_W * 4, 0, SP_D + 5, SB);
    for (let x = -1; x <= SP_W * 4; x++) M.set(x, 0, SP_D + 5, hash(x, 0, 9) < 0.5 ? "Stone Brick Slab" : SB);
    for (let x = 2; x < SP_W * 4; x += 9) { M.set(x, 1, SP_D + 5, "Spruce Fence"); }
    for (const x of [6, 24]) { box(M, x, 1, SP_D + 4, x, 3, SP_D + 4, "Dark Oak Fence"); M.set(x, 4, SP_D + 4, "Soul Lantern"); }
    M.set(13, 1, SP_D + 3, "Barrel"); M.set(14, 1, SP_D + 3, "Barrel"); M.set(13, 2, SP_D + 3, "Barrel"); M.set(31, 1, SP_D + 2, "Chest");
    return M;
  }

  /* ---------- Diagonalhaus: um 45° gedreht, Wände als Treppenmuster ---------- */
  // u = x + z (Längsachse), v = x - z (Querachse). Innen: |u - U| <= A und |v| <= B.
  const DG = { U: 26, A: 13, B: 6 };
  function diagonalhaus(){
    const M = Model(), { U, A, B } = DG;
    const innen = (x, z) => Math.abs(x + z - U) <= A && Math.abs(x - z) <= B;
    const zellen = [];
    for (let z = -2; z <= 30; z++) for (let x = -2; x <= 30; x++) if (innen(x, z)) zellen.push([x, z]);
    const wand = (x, z) => innen(x, z) && (!innen(x + 1, z) || !innen(x - 1, z) || !innen(x, z + 1) || !innen(x, z - 1));
    // Fundament, Erdgeschoss aus gemischtem Stein, Zwischendecke
    zellen.forEach(([x, z]) => { M.set(x, 0, z, "Stone Bricks"); M.set(x, 5, z, wand(x, z) ? "Dark Oak Log" : "Spruce Planks"); });
    zellen.filter(([x, z]) => wand(x, z)).forEach(([x, z]) => {
      const u = x + z - U, v = x - z;
      for (let y = 1; y <= 4; y++) M.set(x, y, z, stein(x, y, z));
      for (let y = 6; y <= 10; y++) {
        const pfosten = Math.abs(u) >= A - 1 && Math.abs(v) >= B - 1 || (x + z) % 4 === 0 || y === 10;
        M.set(x, y, z, pfosten ? "Dark Oak Log" : hash(x, y, z) < 0.2 ? "White Terracotta" : "Calcite");
      }
      // Fenster: Erdgeschoss y 2-3, Obergeschoss y 7-8, auf den Langseiten jede vierte Stufe
      if (Math.abs(u) < A - 2 && (x + z) % 4 === 2) { M.set(x, 2, z, "Glass"); M.set(x, 3, z, "Glass"); M.set(x, 7, z, "Glass"); M.set(x, 8, z, "Glass"); }
      if (Math.abs(u) >= A - 1 && Math.abs(v) <= 1) { M.set(x, 7, z, "Glass"); M.set(x, 8, z, "Glass"); }
    });
    // Dach: First entlang der Längsachse, 1 Block Überstand, 1 hoch pro Schritt
    const R0 = 11, topY = R0 + B + 1;
    for (let z = -4; z <= 32; z++) for (let x = -4; x <= 32; x++) {
      const u = x + z - U, v = x - z;
      if (Math.abs(u) > A + 1 || Math.abs(v) > B + 1) continue;
      const h = R0 + (B + 1 - Math.abs(v)), r = hash(x, h, z);
      M.set(x, h, z, Math.abs(v) <= 0 ? (r < 0.8 ? "Snow Block" : "Dark Oak Planks") : r < 0.55 ? "Polished Diorite Stairs" : r > 0.95 ? "Mangrove Stairs" : "Dark Oak Stairs");
      if (Math.abs(v) <= B) M.set(x, h - 1, z, "Dark Oak Planks");
      // Giebel an den Schmalseiten zumauern (Fachwerk)
      if (Math.abs(u) >= A - 1 && Math.abs(u) <= A && Math.abs(v) <= B) for (let y = R0; y < h - 1; y++) M.set(x, y, z, Math.abs(v) <= 0 || y === R0 ? "Dark Oak Log" : "Calcite");
    }
    // Tür auf der Südwestseite (v = -B), Vordach, Treppe
    const tx = Math.round((U - B) / 2), tz = U - tx;          // x - z = -B, x + z = U
    for (let y = 1; y <= 3; y++) { M.set(tx, y, tz, null); M.set(tx - 1, y, tz, null); }
    M.set(tx - 1, 0, tz + 1, "Stone Brick Stairs"); M.set(tx, 0, tz + 1, "Stone Brick Stairs"); M.set(tx - 1, 0, tz + 2, "Stone Brick Stairs");
    M.set(tx - 2, 4, tz + 1, "Spruce Leaves"); M.set(tx + 1, 4, tz + 1, "Spruce Leaves"); M.set(tx - 1, 4, tz + 1, "Red Wool");
    laterne(M, tx - 4, tz + 3); laterne(M, tx + 2, tz + 3);
    // Girlande unter der Traufe auf beiden Langseiten
    const gl = []; zellen.filter(([x, z]) => wand(x, z) && Math.abs(x - z) === B).forEach(([x, z]) => gl.push([x - 1, 10, z + 1]));
    const gr = []; zellen.filter(([x, z]) => wand(x, z) && Math.abs(x - z) === B && x - z > 0).forEach(([x, z]) => gr.push([x + 1, 10, z - 1]));
    girlande(M, gl.filter(([x, , z]) => !M.get(x, 10, z))); girlande(M, gr.filter(([x, , z]) => !M.get(x, 10, z)));
    // Kamin mittig durch den First
    kamin(M, 15, 11, 1, topY + 1);
    // innen: Kamin unten, Stube, Treppe, Betten oben
    M.set(15, 1, 12, "Campfire"); M.set(14, 1, 11, "Red Wool"); M.set(16, 1, 12, "Red Wool"); tanne(M, 9, 15, 4, 1);
    M.set(18, 1, 9, "Crafting Table"); M.set(19, 1, 9, "Barrel"); M.set(12, 2, 15, "Lantern");
    for (let k = 0; k < 4; k++) M.set(20 - k, 1 + k, 10 - k + 0, "Spruce Stairs");
    M.set(10, 6, 14, "Red Bed"); M.set(19, 6, 6, "Red Bed"); M.set(16, 6, 9, "Chest");
    schneeBoden(M, -3, -3, 31, 31);
    return M;
  }

  /* ---------- Festgefrorenes Segelschiff (Länge 33, Breite 9) ---------- */
  function segelschiff(){
    const M = Model(), L = 32, deck = 3;
    const halb = x => { const t = x / L; return t < 0.2 ? 2 + t * 12 : t > 0.8 ? 4 - (t - 0.8) * 15 : 4; };   // Heck breit, Bug spitz
    for (let x = 0; x <= L; x++) {
      const w = Math.max(0, Math.round(halb(x)));
      for (let y = -3; y <= deck; y++) {
        const wy = Math.max(0, w - (y < -1 ? -1 - y : 0));                 // unten schmaler
        for (let z = -wy; z <= wy; z++) {
          const rand = Math.abs(z) === wy || y === -3 || x === 0 || x === L;
          if (y === deck) M.set(x, y, z, Math.abs(z) === wy ? "Dark Oak Planks" : hash(x, y, z) < 0.3 ? "Snow Block" : "Spruce Planks");
          else if (rand) M.set(x, y, z, y === 1 ? "Red Concrete" : y === 2 ? "Dark Oak Log" : "Dark Oak Planks");
        }
      }
      if (w > 0) { M.set(x, deck + 1, -w, x % 3 ? "Dark Oak Fence" : "Dark Oak Planks"); M.set(x, deck + 1, w, x % 3 ? "Dark Oak Fence" : "Dark Oak Planks"); }
    }
    // Achterkastell (Heck) mit Fenstern und Laternen
    box(M, 0, deck + 1, -2, 6, deck + 3, 2, "Dark Oak Planks"); box(M, 1, deck + 1, -1, 5, deck + 3, 1, null);
    for (const z of [-1, 1]) M.set(0, deck + 2, z, "Glass"); M.set(6, deck + 1, 0, null); M.set(6, deck + 2, 0, null);
    box(M, -1, deck + 4, -3, 7, deck + 4, 3, "Spruce Slab"); for (let z = -3; z <= 3; z++) M.set(-1, deck + 5, z, "Dark Oak Fence");
    M.set(-1, deck + 6, 0, "Lantern"); M.set(7, deck + 5, -3, "Lantern"); M.set(7, deck + 5, 3, "Lantern");
    // Bugspriet
    for (let k = 1; k <= 6; k++) M.set(L + k, deck + 1 + (k >> 1), 0, "Stripped Spruce Log");
    // zwei Masten mit gerefften Segeln (White Wool) und Rahen
    const masten = [[11, 20], [22, 17]];
    masten.forEach(([mx, h]) => {
      for (let y = deck + 1; y <= deck + h; y++) M.set(mx, y, 0, "Spruce Log");
      for (const [ry, rw] of [[deck + Math.round(h * 0.45), 5], [deck + Math.round(h * 0.8), 4]]) {
        for (let z = -rw; z <= rw; z++) { M.set(mx, ry, z, z === 0 ? "Spruce Log" : "Spruce Fence"); if (z !== 0) M.set(mx, ry - 1, z, hash(mx, ry, z) < 0.35 ? "Snow Block" : "White Wool"); }
      }
      M.set(mx, deck + h + 1, 0, "Red Wool");                                                    // Wimpel
    });
    // Lichterkette vom Bugspriet über die Mastspitzen zum Heck
    const kette = [[L + 6, deck + 4], [22, deck + 17], [11, deck + 20], [-1, deck + 6]];
    const pts = [];
    for (let i = 0; i < kette.length - 1; i++) { const [x0, y0] = kette[i], [x1, y1] = kette[i + 1], n = Math.abs(x1 - x0);
      for (let k = 1; k < n; k++) { const x = Math.round(x0 + (x1 - x0) * k / n), y = Math.round(y0 + (y1 - y0) * k / n - Math.sin(Math.PI * k / n) * 2); if (!M.get(x, y, 0)) pts.push([x, y, 0]); } }
    girlande(M, pts);
    // Tannenbaum an Deck, Fässer, Geschenke
    tanne(M, 16, 0, 5, deck + 1); M.set(26, deck + 1, -2, "Barrel"); M.set(26, deck + 1, -1, "Barrel"); M.set(8, deck + 1, 2, "Chest");
    M.set(27, deck + 1, 2, "Red Wool"); M.set(28, deck + 1, 2, "Lime Wool");
    // Eis rundherum (das Schiff steckt fest)
    for (let z = -9; z <= 9; z++) for (let x = -5; x <= L + 9; x++) if (!M.get(x, 0, z)) { const r = hash(x, 0, z); M.set(x, 0, z, r < 0.12 ? "Blue Ice" : r < 0.75 ? "Packed Ice" : "Ice"); }
    return M;
  }

  const IT = window.HAUS.items, byId = id => IT.find(i => i.id === id);
  const sp = byId("speicher");
  if (sp) Object.assign(sp, { m: speicherstadt, name: "Speicherstadt (4 Speicher)", gross: true,
    insp: "Idee: Hamburger Speicherstadt (Backstein, Ladeluken, Windenerker). Eigener Entwurf.",
    kurz: "Reihe aus 4 Backstein-Speichern, alle 9 breit und 14 tief, Traufhöhen 15, 17, 14 und 16 (Nachbarn nur 2 bis 3 Blöcke Unterschied). Steile Schneedächer mit Giebel zum Wasser, Ladeluken übereinander, grüne Windenerker, Kaikante davor.",
    schritte: [
      "Gesamtfläche 36 × 14 plus 5 Blöcke Kai. Vier Speicher direkt nebeneinander, jeder 9 breit (Wand an Wand).",
      "Traufhöhen von links nach rechts 15, 17, 14, 16. So springt die Dachlinie, aber nie mehr als 3 Blöcke.",
      "Unten 2 Reihen gemischter Stein, darüber Bricks mit einzelnen Granite. Alle 4 Blöcke ein Band aus Stone Bricks, an den Ecken Stone Bricks als Lisenen.",
      "Innen alle 4 Blöcke ein Speicherboden aus Spruce Planks.",
      "Wasserseite: in der Mitte jedes Speichers eine Ladeluke pro Geschoss (1 breit, 3 hoch), daneben offene Spruce Trapdoors als Lukentüren, darunter eine Spruce Slab als Ladekante.",
      "Fenster links und rechts der Luken, oben mit Brick Stairs als Sturz. Landseite mit Tor (2 breit) und Fenstern.",
      "Windenerker ganz oben vorn: 3 breiter Kasten aus Spruce Planks, Dach aus Green bzw. Cyan Terracotta (wie Kupfer-Patina), Kranbalken mit Iron Bars als Seil.",
      "Steiles Satteldach (2 hoch pro Schritt) aus Dark Oak Stairs mit Polished Diorite Stairs als Schnee, Giebel zum Wasser aus Bricks, Spitze grün.",
      "Weihnachtlich: Lichterkette unter der vorderen Traufe, Kranz an der obersten Luke.",
      "Kai davor aus Stone Bricks mit Slab-Kante, Poller aus Spruce Fence, Laternen, Fässer und Kisten."
    ],
    tipp: "Die gleiche Breite hält die Reihe ruhig, die Höhen- und Farbwechsel (Grün und Cyan im Wechsel) machen sie lebendig. Granite einzeln in die Bricks mischen, dann wirkt die Wand alt." });

  IT.push({ id: "diagonalhaus", kat: "exterior", kind: "haus", gross: true, name: "Diagonalhaus", m: diagonalhaus,
    insp: "Eigener Entwurf im Stil der Dorfhäuser (Öllöps Skizze: Haus links vom Markt, schräg gestellt)",
    kurz: "Um 45° gedrehtes Fachwerkhaus, etwa 27 × 13 entlang der Diagonale: Steinsockel, Fachwerk-Obergeschoss, Satteldach mit dem First auf der Diagonalen, Kamin in der Mitte, Tür mit Kranz auf der Südwestseite.",
    schritte: [
      "Diagonale Wände in Minecraft sind Treppen: immer abwechselnd 1 Block nach Osten, 1 Block nach Süden. So berühren sich die Blöcke an einer Seite und die Wand ist dicht (keine Lücke an den Ecken).",
      "Grundriss abstecken: Langseite 14 Stufen, Schmalseite 7 Stufen. Am besten erst eine Reihe Blöcke auf den Boden legen und von oben prüfen.",
      "Erdgeschoss 4 hoch aus gemischtem Stein (Cobblestone, Stone Bricks, Andesite), darüber eine Reihe Dark Oak Log als Schwelle, innen Spruce Planks als Decke.",
      "Obergeschoss 4 hoch Fachwerk: Calcite mit einzelnen White Terracotta, alle 4 Stufen und an den Ecken ein Pfosten aus Dark Oak Log, oben wieder ein Balken.",
      "Fenster 2 hoch jede vierte Stufe, auf den Schmalseiten mittig oben.",
      "Dach: jede Reihe steigt um 1 und rückt 1 Stufe zur Mitte. Dark Oak Stairs auf die Stufen setzen, sie bilden an den Treppenecken von selbst Innen- und Außenecken. Gut die Hälfte als Polished Diorite Stairs (Schnee), First aus Snow Block, darunter eine Lage Dark Oak Planks.",
      "Giebel an beiden Schmalseiten mit Calcite schließen, Mittelbalken aus Dark Oak Log.",
      "Kamin mittig durch den First, oben Campfire. Tür auf der Südwestseite, Treppe davor, Kranz drüber, zwei Laternen.",
      "Innen: Kamin, Sofa, kleiner Baum, Treppe nach oben, oben Betten und Kiste."
    ],
    tipp: "Stairs passen sich an Nachbar-Stairs an und bilden Ecken. Deshalb sieht ein diagonales Dach aus Stairs sauber aus, obwohl jeder Block gerade steht. Erst die Dachkante legen, dann nach innen arbeiten." });

  IT.push({ id: "segelschiff", kat: "hafen", kind: "haus", gross: true, name: "Festgefrorenes Segelschiff", m: segelschiff,
    insp: "Eigener Entwurf (Hafen-Idee aus dem Dorf-Steckbrief)",
    kurz: "Zweimaster, 33 lang und 9 breit, steckt im Eis fest: roter Streifen am Rumpf, Achterkastell mit Laternen, geraffte Segel mit Schnee, Lichterkette vom Bugspriet über die Mastspitzen, Tannenbaum an Deck.",
    schritte: [
      "Rumpf zuerst als Umriss auf dem Eis: 33 lang, am Heck 9 breit, zum Bug hin spitz. Unten 2 Reihen schmaler (bauchiger Rumpf).",
      "Rumpf aus Dark Oak Planks, eine Reihe Red Concrete als Streifen, darüber Dark Oak Log als Reling-Leiste.",
      "Deck aus Spruce Planks mit Schneeflecken (Snow Block), Reling aus Dark Oak Fence mit Planks-Pfosten alle 3 Blöcke.",
      "Achterkastell 7 × 5 am Heck, Fenster nach hinten, oben ein Slab-Deck mit Geländer und Laternen.",
      "Masten aus Spruce Log, 20 und 17 hoch. Je zwei Rahen aus Spruce Fence, darunter White Wool als gerefftes Segel, einzelne Snow Blocks.",
      "Bugspriet aus Stripped Spruce Log, schräg nach oben.",
      "Lichterkette (Spruce Leaves, Red Wool, Glowstone) vom Bugspriet über beide Mastspitzen zum Heck, leicht durchhängen lassen.",
      "Eis drumherum: Packed Ice mit Ice und ein paar Blue Ice, damit es wie festgefroren aussieht."
    ],
    tipp: "Ice schmilzt bei Licht über 11, Glowstone (15) direkt daneben würde es schmelzen. Die Lichter hängen hoch genug, und rund ums Schiff liegt Packed Ice, das nie schmilzt." });

  window.DORFBAUTEN = { speicherstadt, diagonalhaus, segelschiff, SP_H };
})();
