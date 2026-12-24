/* Block-Paletten (#paletten): Farbe wählen und passende Blöcke bekommen, dazu eigene Paletten nach Stil.
   Farben sind ungefähre Mittelwerte der Blocktexturen (eigene Schätzung), alle Blöcke gibt es in Java 26.3. */
window.PAL_VIEW = (() => {
  const B = {
    "Stone": "#7e7e7e", "Cobblestone": "#7a7a7a", "Stone Bricks": "#797979", "Mossy Stone Bricks": "#737a68", "Cracked Stone Bricks": "#767676", "Smooth Stone": "#9f9f9f",
    "Andesite": "#888888", "Polished Andesite": "#848786", "Diorite": "#bdbcbd", "Polished Diorite": "#c1c1c3", "Granite": "#956756", "Polished Granite": "#9a6b59",
    "Deepslate": "#505053", "Cobbled Deepslate": "#4d4d50", "Deepslate Bricks": "#464646", "Deepslate Tiles": "#363637", "Polished Deepslate": "#484849",
    "Tuff": "#6c6d66", "Tuff Bricks": "#62675e", "Calcite": "#dfe0dc", "Bricks": "#966253", "Mud Bricks": "#89684f", "Packed Mud": "#8e6b50",
    "Sandstone": "#d8cb9b", "Smooth Sandstone": "#e0d6aa", "Red Sandstone": "#b5621f", "Terracotta": "#985e43", "White Terracotta": "#d1b2a1",
    "Light Gray Terracotta": "#876b62", "Brown Terracotta": "#4d3323", "Orange Terracotta": "#a25426", "Red Terracotta": "#8f3d2e", "Cyan Terracotta": "#565b5b",
    "Green Terracotta": "#4c532a", "Light Blue Terracotta": "#716c89", "Blackstone": "#2a2329", "Polished Blackstone Bricks": "#302a30",
    "Nether Bricks": "#2c1519", "Red Nether Bricks": "#460709", "Block of Quartz": "#ece6df", "Quartz Bricks": "#eae5dd", "Purpur Block": "#a97ea9",
    "Prismarine": "#639c97", "Dark Prismarine": "#335b4b", "Oak Planks": "#a2834f", "Spruce Planks": "#735531", "Birch Planks": "#c0af79",
    "Jungle Planks": "#a07351", "Acacia Planks": "#a85a32", "Dark Oak Planks": "#432b14", "Mangrove Planks": "#763631", "Cherry Planks": "#e2b2ac",
    "Bamboo Planks": "#c2af53", "Crimson Planks": "#653147", "Warped Planks": "#2b6863", "Pale Oak Planks": "#e4d8d4",
    "Spruce Log": "#3b2614", "Stripped Spruce Log": "#745a36", "Oak Log": "#6d5533", "Dark Oak Log": "#3c2f1a", "Birch Log": "#d8d7d2",
    "White Concrete": "#cfd5d6", "Light Gray Concrete": "#7d7d73", "Gray Concrete": "#373a3e", "Black Concrete": "#080a0f", "Red Concrete": "#8e2121",
    "Green Concrete": "#495b24", "Light Blue Concrete": "#2389c7", "Blue Concrete": "#2d2f8f", "Yellow Concrete": "#f1af15", "Orange Concrete": "#e06101",
    "Pink Concrete": "#d6658f", "Snow Block": "#f9fefe", "Packed Ice": "#8db4fe", "Blue Ice": "#74a8fd", "Moss Block": "#596e2d", "Pale Moss Block": "#6b706b",
    "Mud": "#3c393d", "Dirt": "#866043", "Coarse Dirt": "#77553b", "Block of Copper": "#c06c50", "Cut Copper": "#bf6b51", "Exposed Cut Copper": "#9b7a65",
    "Weathered Cut Copper": "#6d9165", "Oxidized Cut Copper": "#4f9986", "Block of Gold": "#f6d03d", "Hay Bale": "#a68b0c", "Dried Kelp Block": "#323b27",
    "Resin Bricks": "#ce6526", "White Wool": "#e9ecec", "Red Wool": "#a12722", "Green Wool": "#546d1b", "Yellow Wool": "#f8c527"
  };
  const PAL = [
    { name: "Weihnachtsdorf", d: "Eure Hauptpalette: dunkles Holz, graue Steine, Schnee und ein roter Akzent.", b: ["Spruce Log", "Spruce Planks", "Stripped Spruce Log", "Stone Bricks", "Cobblestone", "Snow Block", "Red Terracotta"] },
    { name: "Lebkuchen", d: "Für Lebkuchenhaus und Bäckerei: warme Brauntöne mit Zuckerguss und Bonbonfarben.", b: ["Brown Terracotta", "Terracotta", "Orange Terracotta", "White Concrete", "Red Concrete", "Pink Concrete"] },
    { name: "Winter und Eis", d: "Kühle Weiß- und Blautöne für Eisbahn, Leuchtturm und Schneelandschaft.", b: ["Snow Block", "Calcite", "Polished Diorite", "Packed Ice", "Blue Ice", "Light Blue Terracotta"] },
    { name: "Mittelalter", d: "Klassisch für Burg, Schmiede und Taverne. Moos und Risse lassen es alt wirken.", b: ["Cobblestone", "Stone Bricks", "Mossy Stone Bricks", "Cracked Stone Bricks", "Oak Log", "Dark Oak Planks"] },
    { name: "Elben-Wald", d: "Hell, natürlich, etwas verwunschen. Passt zu eurer Base im Dschungel.", b: ["Birch Log", "Birch Planks", "Calcite", "Moss Block", "Mossy Stone Bricks", "Oxidized Cut Copper"] },
    { name: "Kupfer-Werkstatt", d: "Alle Kupferstufen mit dunklem Holz, gut für Maschinen und die Spielzeugfabrik.", b: ["Block of Copper", "Cut Copper", "Exposed Cut Copper", "Weathered Cut Copper", "Oxidized Cut Copper", "Dark Oak Planks"] },
    { name: "Deepslate-Burg", d: "Dunkel und schwer, für Türme, Mauern und Keller.", b: ["Deepslate Tiles", "Deepslate Bricks", "Polished Deepslate", "Cobbled Deepslate", "Tuff Bricks", "Dark Oak Log"] },
    { name: "Modern", d: "Klare Flächen in Weiß und Grau mit dunklem Kontrast.", b: ["White Concrete", "Smooth Stone", "Light Gray Concrete", "Polished Andesite", "Gray Concrete", "Black Concrete"] },
    { name: "Wüste", d: "Sandige Töne mit warmem Holz.", b: ["Smooth Sandstone", "Sandstone", "White Terracotta", "Terracotta", "Orange Terracotta", "Acacia Planks"] },
    { name: "Kirschblüte", d: "Rosa und Creme, verspielt und leicht.", b: ["Cherry Planks", "Pale Oak Planks", "Calcite", "Quartz Bricks", "Birch Planks", "Pink Concrete"] },
    { name: "Nether-Gemütlich", d: "Dunkler Stein, Rottöne und Gold für Kamine und Schatzkammern.", b: ["Blackstone", "Polished Blackstone Bricks", "Nether Bricks", "Red Nether Bricks", "Crimson Planks", "Block of Gold"] }
  ];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const lab = h => { const [r, g, b] = rgb(h).map(lin); let x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 0.95047, y = r * 0.2126 + g * 0.7152 + b * 0.0722, z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 1.08883; const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; x = f(x); y = f(y); z = f(z); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
  const LAB = Object.fromEntries(Object.entries(B).map(([k, v]) => [k, lab(v)]));
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const shade = (h, f) => "#" + rgb(h).map(c => Math.max(0, Math.min(255, Math.round(f >= 1 ? c + (255 - c) * (f - 1) : c * f))).toString(16).padStart(2, "0")).join("");

  // Fehlende Texturen als einfache Pixelfläche in der Blockfarbe nachreichen
  function ensureTex(){
    const T = window.TEX.blocks;
    Object.entries(B).forEach(([k, h], i) => {
      if (T[k]) return;
      const c = document.createElement("canvas"); c.width = c.height = 16; const g = c.getContext("2d"); const [r, gg, b] = rgb(h);
      let s = i * 977 + 13; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { const f = 1 + (rnd() - 0.5) * 0.16; g.fillStyle = `rgb(${r * f | 0},${gg * f | 0},${b * f | 0})`; g.fillRect(x, y, 1, 1); }
      if (/Bricks|Tiles/.test(k)) { g.fillStyle = "rgba(0,0,0,.25)"; [3, 7, 11, 15].forEach(y => g.fillRect(0, y, 16, 1)); [[3, 0], [11, 4], [3, 8], [11, 12]].forEach(([x, y]) => g.fillRect(x, y, 1, 4)); }
      if (/Planks/.test(k)) { g.fillStyle = "rgba(0,0,0,.22)"; [3, 7, 11, 15].forEach(y => g.fillRect(0, y, 16, 1)); }
      if (/Log/.test(k)) { g.fillStyle = "rgba(0,0,0,.2)"; [2, 6, 10, 13].forEach(x => g.fillRect(x, 0, 1, 16)); }
      T[k] = { top: c, side: c };
    });
  }
  // Passende Blöcke zu einer Farbe: 6 Helligkeitsstufen, jeweils der nächste noch nicht benutzte Block
  function generate(hex, n = 6){
    const steps = [0.55, 0.72, 0.88, 1, 1.18, 1.38].slice(0, n), used = new Set();
    return steps.map(f => { const t = lab(shade(hex, f)); let best = null, bd = 1e9; for (const k in LAB) { if (used.has(k)) continue; const d = dist(t, LAB[k]); if (d < bd) { bd = d; best = k; } } used.add(best); return best; })
      .sort((a, b) => LAB[a][0] - LAB[b][0]);
  }
  // Kleine Probewand: unten dunkel, oben hell, leicht gemischt
  function wall(list){
    const W = 9, Hh = 7, L = [];
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < Hh; y++) {
      const row = []; for (let x = 0; x < W; x++) { const p = y / (Hh - 1) * (list.length - 1) + (rnd() - 0.5) * 1.1; row.push(list[Math.max(0, Math.min(list.length - 1, Math.round(p)))]); }
      L.push([row]);
    }
    const names = [...new Set(list)], ch = {}, leg = {};
    names.forEach((b, i) => { const k = String.fromCharCode(65 + i); ch[b] = k; leg[k] = { block: b }; });
    return { E: L.map(l => ({ raster: l.map(r => r.map(b => ch[b]).join("")) })), leg };
  }
  const strip = list => `<div class="pstrip">${list.map(b => `<span title="${b}"><i style="background-image:url(${window.HB.icon(b)})"></i><small>${b}</small></span>`).join("")}</div>`;
  const copyBtn = list => `<button class="btn sm pcopy" data-copy="${list.join(", ")}">Liste kopieren</button>`;

  let color = "#735531";
  function view(){
    ensureTex();
    const { esc, main } = window.HB;
    main.innerHTML = `<a class="back" href="#bauen">← Bau-Tipps</a>
    <div class="head"><div><h2>Block-Paletten</h2><p>Farbe wählen und passende Blöcke bekommen. Darunter fertige Paletten für typische Stile. Alles englische Blocknamen aus Java 26.3.</p></div><div class="badges"><span class="badge">Werkzeug</span></div></div>
    <div class="panel pgen">
      <div class="pgen-l"><h3>Palette aus einer Farbe</h3>
        <label class="fld"><span>Grundfarbe</span><input type="color" id="p-col" value="${color}"></label>
        <div class="psw">${["#735531", "#8e2121", "#2389c7", "#596e2d", "#d8cb9b", "#f9fefe", "#4f9986", "#2a2329", "#e2b2ac", "#f1af15"].map(c => `<button class="sw" data-c="${c}" style="background:${c}" aria-label="Farbe ${c}"></button>`).join("")}</div>
        <div id="p-out"></div>
        <p class="note">Farben sind ungefähre Mittelwerte der Texturen. Am besten im Creative nebeneinander ansehen.</p></div>
      <div class="pgen-r"><p class="lbl">Probewand</p><canvas id="p-wall" class="pwall" role="img" aria-label="Probewand"></canvas></div>
    </div>
    <h2 class="sec">Fertige Paletten</h2>
    <div class="pcards">${PAL.map((p, i) => `<div class="panel pcard"><canvas class="pwall sm" data-pal="${i}" aria-hidden="true"></canvas><div><h3>${esc(p.name)}</h3><p>${esc(p.d)}</p>${strip(p.b)}${copyBtn(p.b)}</div></div>`).join("")}</div>`;
    const run = () => {
      const list = generate(color);
      document.getElementById("p-out").innerHTML = strip(list) + copyBtn(list);
      window.HB.drawIso(document.getElementById("p-wall"), { ...wall(list), layer: 6, turn: 0, maxH: 320 });
    };
    document.getElementById("p-col").oninput = e => { color = e.target.value; run(); };
    main.querySelectorAll(".sw").forEach(b => b.onclick = () => { color = b.dataset.c; document.getElementById("p-col").value = color; run(); });
    main.addEventListener("click", e => { const b = e.target.closest(".pcopy"); if (!b) return; navigator.clipboard?.writeText(b.dataset.copy).then(() => { b.textContent = "Kopiert ✓"; setTimeout(() => b.textContent = "Liste kopieren", 1500); }); });
    main.querySelectorAll("canvas[data-pal]").forEach(cv => window.HB.drawIso(cv, { ...wall(PAL[+cv.dataset.pal].b), layer: 6, turn: 0 }));
    run();
  }
  return { view, generate, PAL, thumb: i => { ensureTex(); return wall(PAL[+i || 0].b); } };
})();
