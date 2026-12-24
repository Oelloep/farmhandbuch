/* Deko-Baupläne fürs Weihnachtsdorf (#xmas-deko) mit kleinem Schicht- und 3D-Viewer.
   Modelle sind frei entworfen, nicht im Spiel getestet. Vorderseite = Süden. */
window.DEKO_VIEW = (() => {
  const Model = () => new window.SANTA.Model();
  // Ebenen als Textzeilen: von unten nach oben, Zeilen von Nord nach Süd
  const fromRows = (leg, layers) => { const M = Model(); layers.forEach((rows, y) => rows.forEach((r, z) => [...r].forEach((ch, x) => { if (leg[ch]) M.set(x, y + 1, z, leg[ch]); }))); return M; };

  function schneemann(){
    const S = "Snow Block", L = { S, C: "Block of Coal", N: "Orange Terracotta", R: "Red Wool", B: "Black Wool", F: "Spruce Fence" };
    return fromRows(L, [
      [".SSS.", "SSSSS", "SSSSS", "SSSSS", ".SSS."],
      [".SSS.", "SSSSS", "SSSSS", "SSSSS", ".SSS."],
      [".....", ".SSS.", ".SSS.", ".SCS.", "....."],
      [".....", ".RRR.", "FRRRF", ".RRR.", "...R."],
      [".....", ".SSS.", ".SSS.", ".CSC.", "..N.."],
      [".....", ".SSS.", ".SSS.", ".SSS.", "....."],
      [".....", ".BBB.", ".BBB.", ".BBB.", "....."],
      [".....", ".....", "..R..", ".....", "....."],
      [".....", ".....", "..B..", ".....", "....."]
    ]);
  }
  const rentier = () => window.SANTA.rentier(), schlitten = () => window.SANTA.schlitten();
  function lebkuchenhaus(){
    const M = Model(), T = "Terracotta", W = "White Concrete";
    for (let y = 1; y <= 4; y++) for (let z = 0; z < 7; z++) for (let x = 0; x < 7; x++) {
      const edge = x === 0 || x === 6 || z === 0 || z === 6; if (!edge) continue;
      const corner = (x === 0 || x === 6) && (z === 0 || z === 6);
      M.set(x, y, z, corner ? (y % 2 ? "Red Concrete" : W) : y === 4 ? W : T);
    }
    for (let y = 1; y <= 2; y++) M.set(3, y, 6, null);                           // Tür
    [[1, 2], [5, 2]].forEach(([x]) => { M.set(x, 2, 6, "Glass"); M.set(x, 3, 6, "Glass"); });
    [[0, 3], [6, 3]].forEach(([x, z]) => M.set(x, 2, z, "Glass"));
    for (let i = 0; i < 4; i++) for (let z = -1; z <= 7; z++) {                   // Zuckerguss-Dach
      const y = 5 + i; M.set(i - 1 + (i === 0 ? 0 : 0), y, z, "White Concrete Stairs"); M.set(7 - i, y, z, "White Concrete Stairs");
      if (z === 0 || z === 6) for (let x = i; x <= 6 - i; x++) if (x !== i - 1 && x !== 7 - i) M.set(x, y, z, T);
    }
    for (let z = -1; z <= 7; z++) M.set(3, 8, z, W);
    [[1, 6], [3, 6], [5, 6], [2, 5], [4, 5]].forEach(([x, y], i) => M.set(x, y, 7, ["Red Wool", "Lime Wool", "Light Blue Wool", "Yellow Wool", "Pink Wool"][i])); // Bonbons an der Front
    return M;
  }
  function kamin(){
    const L = { B: "Bricks", C: "Campfire", S: "Spruce Planks", K: "Candle" };
    return fromRows(L, [
      ["BBBBB", "B.C.B", "B...B"],
      ["BBBBB", "B...B", "B...B"],
      ["BBBBB", "BB.BB", "BBBBB"],
      [".BBB.", ".B.B.", "SSSSS"],
      [".BBB.", ".B.B.", "K...K"],
      [".BBB.", ".B.B.", "....."],
      [".BBB.", ".B.B.", "....."],
      [".BBB.", ".B.B.", "....."]
    ]);
  }
  // Außenanlagen der Weihnachtsmann-Kuppel als eigene Baupläne
  function SANTA_ITEMS(){
    const S = window.SANTA, W = (t, p) => ({ text: "Minecraft Wiki: " + t, url: "https://minecraft.wiki/w/" + p });
    return [
      { id: "achterbahn", kat: "santa", kind: "haus", name: "Achterbahn „Rentier-Express“", m: () => S.achterbahn(),
        kurz: "Echte Minecart-Achterbahn als geschlossene Runde (62 Schienen): Station mit Startknopf, 9 Blöcke Gefälle durch einen Geschenk-Tunnel, Lift auf 13 mit Powered Rails, Kamelbuckel, Senke, zurück in die Station. Steht neben der Kuppel.",
        schritte: [
          "Fläche etwa 32 × 22 neben der Kuppel. Erst die Stützen setzen, dann die Strecke Schicht für Schicht von unten.",
          "Station: Bahnsteig aus Spruce Planks auf Höhe 9, Treppe runter nach Westen. Die ersten zwei Schienen nach der Station sind Powered Rails am Hang. Daneben ein Stone-Bricks-Block mit Stone Button obendrauf.",
          "Erstes Gefälle 9 Blöcke nach Osten, unten durch den Geschenk-Tunnel (Red und Yellow Concrete, innen 3 hoch frei).",
          "Kurve nach Süden immer auf einem flachen Stück. Powered Rails nie in eine Kurve legen.",
          "Lift: 12 Blöcke hoch, jede zweite Schiene eine Powered Rail. Unter allen Lift-Schienen ein Block of Redstone, der hält die Powered Rails dauerhaft an.",
          "Oben Kurve nach Westen, dann Kamelbuckel (3 runter, 2 hoch, 2 runter), Kurve nach Norden, Senke, kurzer Anstieg mit Powered Rails, zurück zur Station.",
          "Über jeder Schiene 2 Blöcke frei lassen, sonst stößt der Kopf an. Parallele Schienen mit mindestens 1 Block Abstand, sonst verbinden sie sich falsch.",
          "Deko: Tanne in der Mitte, Soul Lanterns, Dach über der Station."
        ],
        tipp: "Fahren: Minecart auf die Station-Schiene stellen, einsteigen, Knopf drücken. Am Ende bremst die ausgeschaltete Powered Rail den Wagen und hält ihn am Hang fest. Nicht auf der Strecke aussteigen (Sneak), oben gibt es kein Geländer. Loopings gehen in Minecraft nicht, Wagen fahren nie über Kopf.",
        quelle: W("Tutorial Building a rollercoaster", "Tutorial:Building_a_rollercoaster"),
        fakten: [["Tempo", "Minecarts fahren höchstens 8 Blöcke/s pro Richtung (Minecraft Wiki, Java)."], ["Bergauf", "Bergauf etwa jede 2. Schiene powered (Tutorial: Minecarts). Bergab braucht es keine."], ["Station", "Eine ausgeschaltete Powered Rail hält den Wagen auch am Hang fest. Knopf an = Wagen rollt los."], ["Fallschaden", "Kein Fallschaden, solange der Wagen auf Schienen landet."], ["Grenzen", "Keine Loopings, keine Schrauben. Powered Rails können keine Kurve."]] },
      { id: "startbahn", kat: "santa", kind: "haus", name: "Startbahn mit Schlitten und Rentieren", m: () => S.startbahn(),
        kurz: "7 breit, 41 lang, Richtung Süden. Vorne der Schlitten, davor drei Rentiere in einer Reihe, Soul Lanterns am Rand.",
        tipp: "Soul Lanterns schmelzen keinen Schnee. Die Bahn sieht mit Light Gray Concrete wie eine echte Piste aus.", quelle: W("Soul Lantern", "Lantern") },
      { id: "geschenkwuerfel", kat: "santa", kind: "haus", name: "Geschenkwürfel-Haus", m: () => S.geschenkwuerfel(),
        kurz: "7 × 7 × 7, rot-orange kariert mit gelber Schleife und Schneehaube, Tür nach Süden. Innen Platz als Geschenke-Lager.",
        tipp: "Innen Chests und Barrels in Reihen, dann ist es ein echtes Lager.", quelle: null }
    ];
  }
  const ITEMS = [
    { id: "schneemann", kat: "exterior", name: "Schneemann", kurz: "Deko-Schneemann, 9 hoch, mit Zylinder und Schal. Snow Blocks schmelzen nicht.", m: schneemann, tipp: "Echter Snow Golem: 2 Snow Blocks übereinander, Carved Pumpkin zuletzt obendrauf. Er hinterlässt eine Schneespur, nimmt aber im Regen Schaden." },
    { id: "rentier", kat: "santa", name: "Rentier (Rudolph)", kurz: "Rentier mit roter Nase und Geweih aus Spruce Fence. Mehrere vor den Schlitten stellen.", m: rentier, tipp: "Spruce Fence verbinden sich mit Nachbarn. Wenn das Geweih seltsam aussieht, einzelne Zaunstücke versetzen." },
    { id: "schlitten", kat: "santa", name: "Schlitten", kurz: "Roter Schlitten mit goldenen Kufen, weißem Fellsitz und Geschenkesack.", m: schlitten, tipp: "Blocks of Gold lassen sich durch Yellow Concrete ersetzen, wenn Gold knapp ist." },
    { id: "lebkuchen", kat: "baeckerei", name: "Lebkuchenhaus", kurz: "7 × 7 Haus aus Terracotta mit Zuckerguss-Dach (White Concrete Stairs, neu in 26.3) und Zuckerstangen an den Ecken.", m: lebkuchenhaus, tipp: "Stairs am Dach zeigen mit der hohen Seite zur Mitte. Bonbons sind Wool-Blöcke an der Front." },
    { id: "kamin", kat: "interior", name: "Kamin", kurz: "Kamin aus Bricks mit Campfire, Sims aus Spruce Slabs und Candles.", m: kamin, tipp: "Campfire-Feuer breitet sich nicht aus, wer drauf steht nimmt aber Schaden. Rauch steigt etwa 10 Blöcke, mit Hay Bale darunter etwa 24. Der Schornstein muss offen sein, damit der Rauch nach oben kann." },
    { id: "tanne", kat: "marktplatz", name: "Tannenbaum", kurz: "Höhe frei wählbar, mit oder ohne Girlanden und Kugeln.", m: null, tipp: "Selbst gesetzte Spruce Leaves verrotten nie, auch ohne Stamm." }
  ].map(i => ({ kind: "deko", ...i })).concat(window.HAUS ? window.HAUS.items : [], SANTA_ITEMS(), window.RENNBAHN ? window.RENNBAHN.items : []);

  // Innenräume und Einzelteile stehen als Reiter beim Gebäude, nicht als eigene Kategorie
  const WOHN = ["wohn-gross", "wohn-mittel", "wohn-klein"];
  const ZU = { "fabrik-innen": ["toyshop"], geschenkmaschine: ["toyshop"], fliessband: ["toyshop"], "shop-innen": ["toyshop"], nussknacker: ["toyshop"], geschenkestapel: ["toyshop"],
    "kuppel-innen": ["xmas-santa"], wohnstube: WOHN, kamin: WOHN, festtafel: WOHN, adventskranz: WOHN };
  ITEMS.forEach(i => { if (ZU[i.id]) i.zu = ZU[i.id]; });
  const teileVon = id => Object.keys(ZU).filter(k => ZU[k].includes(id)).map(k => ITEMS.find(i => i.id === k)).filter(Boolean);
  // Reiter: Gebäude und alles, was hineingehört. root = Id des Gebäudes, sel = offene Seite
  function tabs(root, sel){
    const T = teileVon(root); if (!T.length) return "";
    const { esc } = window.HB, r = ITEMS.find(i => i.id === root), h = r ? "deko-" + root : root;
    return `<nav class="tabs" aria-label="Teile dieses Gebäudes"><a href="#${h}"${sel === root ? ' aria-current="page"' : ""}>${r ? "Gebäude" : "Kuppel"}</a>${T.map(i => `<a href="#deko-${esc(i.id)}"${sel === i.id ? ' aria-current="page"' : ""}>${esc(i.name)}</a>`).join("")}</nav>`;
  }

  const CATS = [
    { id: "exterior", name: "Gebäude und Deko", d: "Spielzeugfabrik mit Einrichtung, Schmiede, Wohnhäuser, Schneemann, Laternen." },
    { id: "kirche", name: "Kirche", d: "Kirche mit Uhrturm in zweiter Reihe am Markt und die Krippe daneben." },
    { id: "baeckerei", name: "Bäckerei", d: "Bäckerei mit Fachwerk und das Lebkuchenhaus." },
    { id: "marktplatz", name: "Marktplatz", d: "Taverne, Marktstände, Eislaufbahn und der große Baum." },
    { id: "hafen", name: "Hafenbereich", d: "Fischerei, Speicher, Leuchtturm und Steg." },
    { id: "santa", name: "Weihnachtsmann & Co. KG", d: "Die Glaskuppel und alles drumherum: Achterbahn, Startbahn, Schlitten." },
    { id: "iceracing", name: "Ice-Racing-Strecke", d: "Bootsrennen auf Eis mit Boxengasse und Startampel." }
  ];
  const LV = { "fabrik-innen": 3, geschenkmaschine: 2, fliessband: 3, "shop-innen": 2, "kuppel-innen": 3, diagonalhaus: 3, segelschiff: 3, speicher: 3, kirche: 3, toyshop: 3, taverne: 3, achterbahn: 3, rennbahn: 3, startampel: 2, wohnstube: 2, steg: 2, eislaufbahn: 2, lebkuchen: 2, startbahn: 2, baeckerei: 2, schmiede: 2, fischerei: 2, speicher: 2, leuchtturm: 2 };
  const LVN = ["", "Einsteiger", "Fortgeschritten", "Profi"];
  const lv = i => LV[i.id] || (i.gross ? 3 : i.kind === "haus" ? 2 : 1);
  const lvBadge = n => `<span class="badge lv lv${n}" title="Niveau">${LVN[n]}</span>`;
  const card = i => { const { esc } = window.HB; return `<a class="card" data-lv="${lv(i)}" href="#deko-${esc(i.id)}"><canvas class="th" data-th="deko:${esc(i.id)}" aria-hidden="true"></canvas><h3>${esc(i.name)}</h3><p>${esc(i.kurz)}</p><span class="row">${lvBadge(lv(i))}${(n => n ? `<span class="badge">+ ${n} Innenpläne</span>` : "")(teileVon(i.id).length)}</span></a>`; };
  // Alle Kategorien mit Schnellnavigation, optional mit Karte der Kuppel bei Weihnachtsmann & Co. KG
  function cats(extra = {}){
    const { esc } = window.HB, own = ITEMS.filter(i => !i.zu), n = id => own.filter(i => i.kat === id).length + (extra[id] ? 1 : 0);
    return `<div class="filters"><div class="chips" role="group" aria-label="Bereich"><button class="chip" data-kat="" aria-pressed="true">Alle <b>${own.length + Object.keys(extra).length}</b></button>${CATS.map(c => `<button class="chip" data-kat="${c.id}" aria-pressed="false">${esc(c.name)} <b>${n(c.id)}</b></button>`).join("")}</div>
      <div class="seg" role="group" aria-label="Niveau">${["Alle", ...LVN.slice(1)].map((t, k) => `<button data-lvf="${k}" aria-pressed="${k === 0}">${t}</button>`).join("")}</div></div>` +
      CATS.map(c => `<section class="kat" id="kat-${c.id}"><h2 class="sec">${esc(c.name)}</h2><p class="katd">${esc(c.d)}</p><div class="cards">${extra[c.id] || ""}${own.filter(i => i.kat === c.id).map(card).join("")}</div></section>`).join("") + `<p class="leer" hidden>In diesem Bereich gibt es nichts mit diesem Niveau.</p>`;
  }
  function jumpers(){
    let kat = (location.hash.split("/")[1] || ""), n = 0; if (!CATS.some(c => c.id === kat)) kat = "";
    const draw = () => {
      document.querySelectorAll("[data-kat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.kat === kat));
      document.querySelectorAll("[data-lvf]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.lvf === n));
      document.querySelectorAll(".kat .card[data-lv]").forEach(c => c.hidden = n > 0 && +c.dataset.lv !== n);
      let da = 0; document.querySelectorAll(".kat").forEach(k => { k.hidden = (kat && k.id !== "kat-" + kat) || !k.querySelector(".card:not([hidden])"); if (!k.hidden) da++; });
      const l = document.querySelector(".leer"); if (l) l.hidden = da > 0;
    };
    document.querySelectorAll("[data-kat]").forEach(b => b.onclick = () => { kat = b.dataset.kat; draw(); });
    document.querySelectorAll("[data-lvf]").forEach(b => b.onclick = () => { n = +b.dataset.lvf; draw(); });
    draw();
  }
  // Bereiche als Kacheln für die Übersicht
  const bereiche = () => { const { esc } = window.HB; return `<div class="cards">${CATS.map(c => { const L = ITEMS.filter(i => i.kat === c.id && !i.zu), v = L.find(i => i.gross) || L.find(i => i.kind === "haus") || L[0]; return `<a class="card" href="#xmas-deko/${c.id}"><canvas class="th" data-th="${c.id === "santa" ? "santa" : "deko:" + v.id}" aria-hidden="true"></canvas><h3>${esc(c.name)}</h3><p>${esc(c.d)}</p><span class="row"><span class="badge">${L.length + (c.id === "santa" ? 1 : 0)} Baupläne</span></span></a>`; }).join("")}</div>`; };
  let von = "", cur = null, L = null, R3 = null, part = null, lo = 0, hi = 0, layer = 0, sel = "schneemann", treeH = 14, treeDeko = true;
  // Übersicht: jede Deko und jedes Gebäude als eigene Karte
  function list(){
    const { esc, main } = window.HB;
    main.innerHTML = `<a class="back" href="#weihnachtsdorf">← Weihnachtsdorf</a>
    <div class="head"><div><h2>Bauanleitungen Weihnachtsdorf</h2><p>Jedes Stück einzeln, mit drehbarem 3D-Modell, Schichtplan und Materialliste. Eigene Entwürfe, nicht im Spiel getestet.</p></div></div>${cats({ santa: (window.XMAS_DATA.projekte || []).map(w => `<a href="#${esc(w.id)}" class="card" data-lv="3"><canvas class="th" data-th="santa" aria-hidden="true"></canvas><h3>${esc(w.name)}</h3><p>${esc(w.kurz)}</p><span class="row">${lvBadge(3)}<span class="badge">+ ${teileVon("xmas-santa").length} Innenplan</span></span></a>`).join("") })}`;
    jumpers();
  }
  function view(id){
    const { esc, main } = window.HB;
    const it = ITEMS.find(i => i.id === id); if (!it) return list();
    sel = it.id; layer = 0; L = null; part = it.teile ? it.teile[0] : null;
    document.title = it.name + " · Server-Wiki";
    const root = it.zu ? (it.zu.includes(von) ? von : it.zu[0]) : it.id; von = root;
    const kat = CATS.find(c => c.id === (ITEMS.find(i => i.id === root) || { kat: "santa" }).kat);
    main.innerHTML = `<a class="back" href="#xmas-deko">← Bauanleitungen${kat ? " · " + esc(kat.name) : ""}</a>
    <div class="head"><div><h2>${esc(it.name)}</h2><p>${esc(it.kurz)}</p></div>
      <div class="badges">${lvBadge(lv(it))}<span class="badge no">ungeprüft</span></div></div>
    ${tabs(root, it.id)}
    ${it.stand ? `<p class="stand"><strong>Stand im Spiel:</strong> ${esc(it.stand)}</p>` : ""}
    ${it.extra ? it.extra() : ""}
    <div class="panel" id="d-tree" hidden><div class="flds">
      <label class="fld"><span>Höhe</span><input type="range" id="d-h" min="8" max="30" value="${treeH}"><small id="d-hv"></small></label>
      <label class="chk"><input type="checkbox" id="d-deko" ${treeDeko ? "checked" : ""}> Girlanden und Kugeln</label></div></div>
    <p class="fazit" id="d-kurz" hidden></p>
    ${it.teile ? `<p class="lbl" style="margin:0 0 6px">Was willst du bauen? Schichten und Material passen sich an.</p><div class="chips" role="group" aria-label="Bauabschnitt">${it.teile.map(t => `<button class="chip" data-teil="${esc(t.id)}" aria-current="${t === part}">${esc(t.name)}</button>`).join("")}</div><p class="note" id="d-teilinfo"></p>` : ""}
    <div class="panel">
      <div class="gviews">
        <div><p class="lbl"><span>Schicht von oben, Norden oben</span><button class="btn sm" type="button" data-gross>Plan größer</button></p><canvas id="d-grid" class="lgrid" role="img" aria-label="Schichtplan"></canvas></div>
        <div><p class="lbl">3D-Modell: ziehen dreht, Mausrad zoomt, rechte Maustaste verschiebt</p><div id="v3"></div></div>
      </div>
      <div class="lay" id="d-layname"></div>
      <div class="pick" id="d-pick">Block antippen für den Namen.</div>
      <div class="ctrl"><button class="btn" id="d-dn" aria-label="Schicht runter">▼</button><input type="range" id="d-rng" min="0" value="0" aria-label="Schicht"><button class="btn" id="d-up" aria-label="Schicht hoch">▲</button></div>
      <div class="legend" id="d-legend"></div>
    </div>
    <div style="margin-top:18px">
    <details class="help"><summary>So liest du den Bauplan</summary><ul>
      <li><strong>3D-Modell:</strong> Mit der Maus ziehen dreht, das Mausrad zoomt (vorher einmal ins Modell klicken), mit der rechten Maustaste verschieben. Am Handy antippen, dann ein Finger zum Drehen, zwei zum Zoomen. Das Symbol oben rechts öffnet das Vollbild.</li>
      <li><strong>Bis Schicht</strong> zeigt den Bau so, wie er nach dieser Schicht aussieht. <strong>Nur Schicht</strong> zeigt eine einzelne Ebene, <strong>Alles</strong> den fertigen Bau.</li>
      <li><strong>Schichtplan:</strong> eine Ebene von oben. Norden ist oben, die Vorderseite unten, Schicht 1 ist die unterste. Blass ist die Schicht darunter.</li>
      <li>Block anklicken zeigt Name und Position (Spalte von Westen, Reihe von Norden).</li>
      <li>Stairs, Trapdoors und Lever haben im Plan keine Richtung. Im 3D-Modell ist die Richtung der Stairs aus den Nachbarblöcken geschätzt und kann falsch sein.</li>
    </ul></details>
    ${it.gag ? `<div class="gag"><strong>Geheimraum Ü18 (Augenzwinkern)</strong><p>${esc(it.gag)}</p></div>` : ""}
    ${it.fakten ? `<div class="facts">${it.fakten.map(([k, v]) => `<div class="fact"><strong>${esc(k)}</strong><span>${esc(v)}</span></div>`).join("")}</div>` : ""}
    </div>
    <div class="cols"><div class="panel"><h3>Material</h3><div id="d-mat"></div></div><div class="panel">${it.schritte ? `<h3>Bauablauf</h3><ol class="steps">${it.schritte.map(t => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}<h3>Tipp</h3><p id="d-tipp"></p>${it.quelle ? `<p><a class="src" href="${esc(it.quelle.url)}" target="_blank" rel="noopener">${esc(it.quelle.text)} ↗</a></p>` : ""}${it.insp ? `<p class="note"><strong>Inspiration:</strong> ${esc(it.insp)}. Eigener Entwurf, nichts 1:1 übernommen.</p>` : ""}<p class="note">Mechanik-Hinweise nach Minecraft Wiki (Java), nicht im Spiel getestet.</p></div></div>`;
    const $ = id => document.getElementById(id);
        $("d-h").oninput = () => { treeH = +$("d-h").value; load(); };
    $("d-deko").onchange = () => { treeDeko = $("d-deko").checked; load(); };
    main.querySelectorAll("[data-teil]").forEach(b => b.onclick = () => { part = it.teile.find(t => t.id === b.dataset.teil); main.querySelectorAll("[data-teil]").forEach(x => x.setAttribute("aria-current", x === b)); load(); });
    $("d-rng").oninput = () => setL(+$("d-rng").value);
    $("d-up").onclick = () => setL(layer + 1); $("d-dn").onclick = () => setL(layer - 1);
    $("d-grid").onclick = e => {
      const c = $("d-grid"), r = c.getBoundingClientRect(), cs = r.width / L.W, x = Math.floor((e.clientX - r.left) / cs), z = Math.floor((e.clientY - r.top) / cs);
      const b = L.L[layer]?.[z]?.[x]; $("d-pick").textContent = b ? `${b}, Spalte ${x + 1} von Westen, Reihe ${z + 1} von Norden` : "Luft";
    };
    window.HB.isoObserve($("d-grid").parentElement, () => L && grid());
    load();
  }
  function load(){
    const it = ITEMS.find(i => i.id === sel), $ = id => document.getElementById(id);
    $("d-tree").hidden = sel !== "tanne";
    $("d-hv").textContent = `${treeH + (treeDeko ? 1 : 0)} Blöcke hoch`;
    cur = sel === "tanne" ? window.SANTA.tanne(treeH, treeDeko) : it.m();
    L = cur.layers();
    if (part) {
      $("d-teilinfo").textContent = part.info;
      // Nur die Blöcke des Bauabschnitts, Raster und Schichtnummern bleiben die der ganzen Kirche
      if (part.tags) L.L = L.L.map((l, y) => l.map((r, z) => r.map((b, x) => b && part.tags.includes(cur.teil.get(cur.key(x + L.B.x0, y + L.B.y0, z + L.B.z0))) ? b : null)));
    }
    const voll = L.L.map((l, i) => l.some(r => r.some(Boolean)) ? i : -1).filter(i => i >= 0);
    lo = voll[0]; hi = voll[voll.length - 1];
    $("d-kurz").textContent = it.kurz; $("d-tipp").textContent = it.tipp;
    $("d-rng").min = lo; $("d-rng").max = hi;
    const cnt = {}; L.L.flat(2).forEach(b => { if (b) cnt[b] = (cnt[b] || 0) + 1; }); const { esc, icon } = window.HB;
    $("d-mat").innerHTML = `<table><tbody>${Object.entries(cnt).sort((a, b) => b[1] - a[1]).map(([b, n]) => `<tr><td><i class="mi" style="background-image:url(${icon(b)})"></i>${esc(b)}</td><td class="n">${n}</td></tr>`).join("")}</tbody></table>`;
    R3 = null; setL(it.start != null ? it.start : hi);
  }
  function setL(l){
    layer = Math.max(lo, Math.min(l, hi));
    const $ = id => document.getElementById(id);
    $("d-rng").value = layer;
    $("d-layname").textContent = `Schicht ${layer + 1} von ${L.L.length}${lo > 0 || hi < L.L.length - 1 ? ` (dieser Abschnitt: ${lo + 1} bis ${hi + 1})` : ""}`;
    $("d-legend").innerHTML = [...new Set(L.L[layer].flat().filter(Boolean))].map(b => `<span><i style="background-image:url(${window.HB.icon(b)})"></i>${window.HB.esc(b)}</span>`).join("");
    grid(); iso();
  }
  function grid(){
    const c = document.getElementById("d-grid"), { W, D } = L, cs = Math.min(48, c.parentElement.clientWidth / Math.max(W, D)), dpr = window.devicePixelRatio || 1;
    c.style.width = W * cs + "px"; c.style.height = D * cs + "px"; c.width = Math.round(W * cs * dpr); c.height = Math.round(D * cs * dpr);
    const g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false;
    g.fillStyle = window.HB.dark() ? "#1c1a19" : "#efedeb"; g.fillRect(0, 0, W * cs, D * cs);
    for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) {
      const b = L.L[layer][z][x], u = layer > 0 ? L.L[layer - 1][z][x] : null;
      if (b) { g.globalAlpha = 1; g.drawImage(window.HB.tex(b).top, x * cs, z * cs, cs, cs); } else if (u) { g.globalAlpha = 0.22; g.drawImage(window.HB.tex(u).top, x * cs, z * cs, cs, cs); }
      g.globalAlpha = 1; g.strokeStyle = window.HB.dark() ? "rgba(255,255,255,.09)" : "rgba(0,0,0,.12)"; g.strokeRect(x * cs, z * cs, cs, cs);
    }
  }
  function iso(){ if (L) window.V3.show("v3", { ...(R3 = R3 || window.HB.raster(L.L)), layer, lo, hi, onLayer: setL }); }
  return { view, list, ITEMS, CATS, bereiche, tabs, teileVon, lv, LVN };
})();
