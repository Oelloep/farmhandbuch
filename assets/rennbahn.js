/* Ice-Racing-Strecke für Boote (#deko-rennbahn): Streckenmodell, Layout-Grafik mit fahrenden Booten.
   Eigener Entwurf, nicht im Spiel getestet. Mechanik nach Minecraft Wiki (Java): Boote auf Ice/Packed Ice bis 40 Blöcke/s,
   auf Blue Ice bis etwa 72,7 Blöcke/s, Boote können keine Stufe hochfahren, darum reicht eine Bande von 1 Block. */
(function (root) {
  // Mittellinie der Strecke im Uhrzeigersinn (x Osten, z Süden), wird weich verbunden
  const PTS0 = [[20, 8], [55, 8], [88, 8], [104, 16], [106, 32], [96, 42], [80, 38], [68, 30], [56, 36], [50, 50], [60, 62], [40, 66], [22, 60], [14, 46], [24, 36], [16, 24], [10, 14]];
  const PTS = PTS0.map(([x, z]) => [Math.round(x * 1.3), Math.round(8 + (z - 8) * 1.3)]);   // etwa 400 Blöcke pro Runde
  const NAMES = [[3, "Nordostkurve"], [6, "Haarnadel"], [8, "S-Kurve"], [11, "Talkurve"], [14, "Schikane"]];
  function samples(step = 0.25){
    const n = PTS.length, S = [];
    for (let i = 0; i < n; i++) {
      const p0 = PTS[(i - 1 + n) % n], p1 = PTS[i], p2 = PTS[(i + 1) % n], p3 = PTS[(i + 2) % n];
      const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), k = Math.ceil(len / step);
      for (let j = 0; j < k; j++) {
        const t = j / k, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        S.push({ x: f(p0[0], p1[0], p2[0], p3[0]), z: f(p0[1], p1[1], p2[1], p3[1]), seg: i });
      }
    }
    // Kurvenradius aus drei Punkten im Abstand von etwa 2 Blöcken
    const m = S.length, o = 8;
    S.forEach((s, k) => { const a = S[(k - o + m) % m], b = S[(k + o) % m]; const A = Math.hypot(s.x - a.x, s.z - a.z), B = Math.hypot(b.x - s.x, b.z - s.z), C = Math.hypot(b.x - a.x, b.z - a.z); const cr = Math.abs((s.x - a.x) * (b.z - a.z) - (s.z - a.z) * (b.x - a.x)); s.r = cr < 1e-6 ? 1e9 : A * B * C / (2 * cr); });
    return S;
  }
  let cache = null;
  function model(){
    if (cache) return cache;
    const S = samples(), M = new root.SANTA.Model(), best = new Map();
    const hwOf = s => s.seg <= 1 ? 3.5 : 2.6;                                  // Start-Ziel-Gerade 7 breit, sonst 5
    S.forEach((s, k) => { const hw = hwOf(s) + 1.2; for (let z = Math.floor(s.z - hw); z <= Math.ceil(s.z + hw); z++) for (let x = Math.floor(s.x - hw); x <= Math.ceil(s.x + hw); x++) {
      const d = Math.hypot(x + 0.5 - s.x, z + 0.5 - s.z) - hwOf(s), key = x + "," + z, b = best.get(key); if (!b || d < b.d) best.set(key, { d, s, k }); } });
    for (const [key, { d, s }] of best) {
      const [x, z] = key.split(",").map(Number);
      if (d <= 0) M.set(x, 0, z, s.seg <= 1 ? "Blue Ice" : "Packed Ice");
    }
    for (const [key, { d, s, k }] of best) {
      const [x, z] = key.split(",").map(Number);
      if (d > 0 && d <= 1.2 && !M.get(x, 0, z)) { M.set(x, 0, z, "Snow Block"); M.set(x, 1, z, s.r < 14 ? ((Math.floor(k / 8) % 2) ? "Red Concrete" : "White Concrete") : "Snow Block"); }
    }
    // Boxengasse nördlich der Geraden (Bande bei z = 3): 2 breit, Ein- und Ausfahrt durch Lücken in der Bande
    const X0 = 38, X1 = 102, XS = 70;
    for (let x = X0; x <= X1; x++) { M.set(x, 0, 0, "Snow Block"); M.set(x, 1, 0, "Spruce Fence"); for (const z of [1, 2]) { M.set(x, 0, z, "Packed Ice"); M.set(x, 1, z, null); } }
    for (const x of [X0, X0 + 1, X0 + 2, X1 - 2, X1 - 1, X1]) { M.set(x, 0, 3, "Packed Ice"); M.set(x, 1, 3, null); }
    for (let x = X0 + 4; x <= X1 - 4; x += 4) { M.set(x, 1, -1, "Chest"); M.set(x + 1, 1, -1, "Barrel"); M.set(x, 2, -1, "Soul Lantern"); }   // Boxen: Kisten mit Booten
    for (let x = X0 - 1; x <= X1 + 1; x++) for (let k = 0; k < 4; k++) M.set(x, 1 + k, -2 - k, "Spruce Stairs");                    // Tribüne
    for (let x = X0 - 1; x <= X1 + 1; x += 6) for (let y = 1; y <= 7; y++) M.set(x, y, -6, "Spruce Log");
    for (let x = X0 - 2; x <= X1 + 2; x++) for (let z = -6; z <= -2; z++) M.set(x, 8, z, (x >> 1) % 2 ? "Red Wool" : "White Wool");
    // Start-Ziel-Brücke mit Startampel: Lever an, Lamps leuchten, Lever aus = Start
    for (let y = 1; y <= 6; y++) { M.set(XS, y, 3, "Stone Bricks"); M.set(XS, y, 11, "Stone Bricks"); }
    for (let z = 3; z <= 11; z++) M.set(XS, 6, z, (z % 2) ? "Black Concrete" : "White Concrete");
    for (const z of [5, 7, 9]) M.set(XS, 6, z, "Redstone Lamp");
    for (let z = 4; z <= 10; z++) M.set(XS, 7, z, "Redstone Dust"); M.set(XS, 7, 3, "Lever"); M.set(XS, 7, 11, "Bell");
    for (const z of [3, 11]) { M.set(XS - 1, 1, z, "White Concrete"); M.set(XS + 1, 1, z, "White Concrete"); }
    // Laternen auf Pfosten außen an den Kurven, Tannen im Innenfeld
    let n = 0; for (const [key, { d, s }] of best) { const [x, z] = key.split(",").map(Number); if (d > 1.2 && d < 2.3 && s.r < 14 && ((x * 7 + z * 13) % 23 === 0) && !M.get(x, 0, z)) { M.set(x, 0, z, "Snow Block"); M.set(x, 1, z, "Spruce Fence"); M.set(x, 2, z, "Spruce Fence"); M.set(x, 3, z, "Soul Lantern"); n++; } }
    [[52, 30], [84, 62], [112, 28], [40, 64]].forEach(([x, z]) => M.put(root.SANTA.tanne(9, true), x, 0, z));
    cache = M; return M;
  }
  // Layout-Grafik als SVG, Boote fahren als Punkte die Runde ab
  function svg(){
    const S = samples(1), sc = 6, pad = 64, W = 142 * sc + pad * 2, H = 88 * sc + pad * 2;
    const P = (x, z) => `${(x * sc + pad).toFixed(1)},${(z * sc + pad).toFixed(1)}`;
    const d = "M" + S.map(s => P(s.x, s.z)).join(" L") + " Z";
    const boats = [["#c62828", 11], ["#1565c0", 12.5], ["#2e7d32", 13.4], ["#f9a825", 14.6]];
    const lbl = NAMES.map(([i, t]) => { const [x, z] = PTS[i]; const dx = i === 0 ? 0 : 0; return `<text x="${x * sc + pad + dx}" y="${z * sc + pad + (z < 30 ? -30 : 40)}" text-anchor="middle">${t}</text>`; }).join("");
    return `<svg class="rennsvg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Streckenplan der Eis-Rennstrecke">
      <rect width="${W}" height="${H}" rx="14" fill="#e9f1f7"/>
      <path d="${d}" fill="none" stroke="#b71c1c" stroke-width="${6.4 * sc}" stroke-linejoin="round" stroke-dasharray="14 14" opacity=".9"/>
      <path d="${d}" fill="none" stroke="#f2f6f9" stroke-width="${5.6 * sc}" stroke-linejoin="round"/>
      <path d="${d}" fill="none" stroke="#9cc6f2" stroke-width="${5 * sc}" stroke-linejoin="round"/>
      <path d="M${P(PTS[0][0], 8)} L${P(PTS[2][0], 8)}" stroke="#5f9ff0" stroke-width="${7 * sc}" opacity=".8"/>
      <rect x="${38 * sc + pad}" y="${0.6 * sc + pad}" width="${64 * sc}" height="${2.6 * sc}" fill="#cfe3f6" stroke="#7a5a36" stroke-width="2"/>
      <rect x="${37 * sc + pad}" y="${-6 * sc + pad}" width="${66 * sc}" height="${4.5 * sc}" fill="#8b1e1e" opacity=".85"/>
      <g stroke="#000" stroke-width="${2.2 * sc}"><line x1="${70 * sc + pad}" y1="${4 * sc + pad}" x2="${70 * sc + pad}" y2="${11 * sc + pad}" stroke-dasharray="${sc} ${sc}"/></g>
      <path id="rb-line" d="${d}" fill="none" stroke="none"/>
      ${boats.map(([c, t], i) => `<g><circle r="${1.1 * sc}" fill="${c}" stroke="#fff" stroke-width="3"><animateMotion dur="${t}s" begin="-${i * 0.9}s" repeatCount="indefinite" rotate="auto"><mpath href="#rb-line"/></animateMotion></circle></g>`).join("")}
      <g class="rlbl">${lbl}<text x="${70 * sc + pad}" y="${pad - 44}" text-anchor="middle">Tribüne, darunter Boxengasse</text><text x="${70 * sc + pad}" y="${15 * sc + pad}" text-anchor="middle">Start und Ziel (Ampel)</text><text x="${48 * sc + pad}" y="${8 * sc + pad + 5}" text-anchor="middle" fill="#fff">Blue-Ice-Gerade</text></g>
    </svg>`;
  }
  const item = {
    id: "rennbahn", kat: "iceracing", kind: "haus", name: "Eis-Rennstrecke für Boote", gross: true, m: model, start: 1,
    extra: () => `<div class="panel"><h3>Streckenplan</h3>${svg()}<p class="note">Im Uhrzeigersinn. Punkte = Boote, nur zur Veranschaulichung. Etwa 400 Blöcke pro Runde, Start-Ziel bei der Ampel.</p></div>`,
    kurz: "Kartbahn auf Eis: rund 400 Blöcke lange Runde mit Blue-Ice-Gerade, Haarnadel, S-Kurve und Schikane, 5 bis 7 Blöcke breit zum Überholen, rot-weiße Banden in den Kurven, Boxengasse, Tribüne und Startampel.",
    schritte: [
      "Ebene Fläche von etwa 120 × 80 suchen oder planieren. Die ganze Strecke liegt auf einer Höhe, Boote können keine Stufe hoch.",
      "Mittellinie abstecken: Schicht 1 im Plan zeigt jede Eis-Zelle. Am besten erst die Banden (Schicht 2) als Umriss setzen, dann auffüllen.",
      "Start-Ziel-Gerade 7 breit aus Blue Ice, der Rest 5 breit aus Packed Ice.",
      "Bande 1 Block hoch: in Kurven abwechselnd Red und White Concrete (wie Curbs), auf Geraden Snow Block.",
      "Boxengasse nördlich der Geraden: 2 breit Packed Ice, Ein- und Ausfahrt durch Lücken in der Bande, Kisten mit Booten als Boxen.",
      "Start-Ziel-Brücke: zwei Stone-Brick-Pfeiler, Balken im Schachbrett, drei Redstone Lamps im Balken, Redstone Dust obendrauf, Lever am Pfeiler.",
      "Tribüne aus Spruce Stairs hinter der Boxengasse mit Wolldach, Laternen an den Kurven, Tannen im Innenfeld."
    ],
    tipp: "Start wie in der Formel 1: Rennleitung legt den Lever um, alle Lamps leuchten, Lever wieder aus und Lichter aus heißt Start. Runden zählt jeder selbst oder die Rennleitung, eine automatische Zeitnahme geht ohne Befehlsblöcke nicht. Ein Spieler pro Boot, sonst wird es unfair.",
    quelle: { text: "Minecraft Wiki: Boat (Geschwindigkeiten Java)", url: "https://minecraft.wiki/w/Boat" },
    fakten: [
      ["Tempo", "Packed Ice bis 40 Blöcke/s, Blue Ice bis etwa 72,7 Blöcke/s (Minecraft Wiki, Java). Wasser nur 8."],
      ["Breite", "Ein Boot ist 1,375 Blöcke breit. 5 Blöcke reichen für zwei nebeneinander, 7 auf der Geraden für drei."],
      ["Bande", "Boote fahren keine Stufe hoch, 1 Block Bande hält sie auf der Strecke."],
      ["Rammen", "Boote haben eine feste Hitbox, man kann sich gegenseitig wegschieben. Das ist Teil des Spaßes."],
      ["Material", "Packed Ice nur mit Silk Touch abbauen, sonst ist es weg. 1 Packed Ice = 9 Ice, 1 Blue Ice = 9 Packed Ice. Die Eisfarm im Farm-Bereich hilft."],
      ["Schmelzen", "Packed Ice und Blue Ice schmelzen nie, Laternen direkt daneben sind kein Problem."]
    ]
  };
  const ampel = {
    id: "startampel", kat: "iceracing", kind: "deko", name: "Startampel", m: () => {
      const M = new root.SANTA.Model();
      for (let y = 1; y <= 6; y++) { M.set(0, y, 0, "Stone Bricks"); M.set(0, y, 8, "Stone Bricks"); }
      for (let z = 0; z <= 8; z++) { M.set(0, 6, z, z % 2 ? "Black Concrete" : "White Concrete"); M.set(0, 0, z, z === 0 || z === 8 ? "Snow Block" : "Packed Ice"); }
      for (const z of [2, 4, 6]) M.set(0, 6, z, "Redstone Lamp");
      for (let z = 1; z <= 7; z++) M.set(0, 7, z, "Redstone Dust"); M.set(0, 7, 0, "Lever"); M.set(0, 7, 8, "Bell");
      return M;
    },
    kurz: "Brücke über die Start-Ziel-Linie mit drei Redstone Lamps, Lever und Bell. Lichter aus = Start.",
    schritte: ["Zwei Pfeiler 6 hoch aus Stone Bricks links und rechts der Strecke.", "Balken oben im Schachbrett aus Black und White Concrete, drei davon durch Redstone Lamps ersetzen.", "Redstone Dust oben auf den Balken legen, Lever auf den einen Pfeiler, Bell auf den anderen."],
    tipp: "Redstone Dust auf einer Lamp schaltet sie an. Lever an = alle Lamps an. Für ein Hochzählen nacheinander bräuchte man Repeater, das ist hier bewusst einfach gehalten.",
    quelle: { text: "Minecraft Wiki: Redstone Lamp", url: "https://minecraft.wiki/w/Redstone_Lamp" }
  };
  root.RENNBAHN = { model, svg, samples, items: [item, ampel] };
})(typeof window !== "undefined" ? window : globalThis);
