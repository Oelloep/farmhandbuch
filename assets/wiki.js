/* Wiki-Seiten: Start, Bauen, Wissen (mit Tastatur-Werkzeug). Inhalte aus data/wiki.js und data/tipps.js. */
window.WIKI_VIEW = (() => {
  const W = window.WIKI;
  // Passendes Block-Symbol zum Tipp (nach Stichwort), sonst Crafting Table
  const ICON = [[/hopper/i, "Hopper"], [/redstone|signal|observer/i, "Redstone Dust"], [/eis\b|ice/i, "Packed Ice"], [/schnee|snow/i, "Snow Block"], [/wasser|water|kelp/i, "Water"],
    [/licht|lantern|fackel|leucht|spawn/i, "Lantern"], [/kerze|candle/i, "Candle"], [/villager|handel/i, "Lectern"], [/bett|bed/i, "Red Bed"], [/woll|wool|farbe|palette/i, "Red Wool"],
    [/tanne|spruce|baum|leaves/i, "Spruce Leaves"], [/chunk|f3|farm/i, "Grass Block"], [/kiste|chest|shulker|bundle|ender/i, "Chest"], [/slab|stufe/i, "Stone Brick Slab"], [/stair|treppe|dach/i, "Spruce Planks"]];
  const iconFor = t => { const s = t.titel + " " + t.text; const hit = ICON.find(([re]) => re.test(s)); return hit ? hit[1] : "Crafting Table"; };
  const tipCard = (t, bild, cat = 0) => {
    const { esc, icon } = window.HB;
    const mech = !!t.quelle;
    return `<div class="tip c${cat % 4}">${bild && SVG[bild] ? `<div class="tipimg" aria-hidden="true">${SVG[bild]}</div>` : ""}
      <div class="tiphead"><i class="tipic" style="background-image:url(${icon(iconFor(t))})" aria-hidden="true"></i><div><span class="tag">${mech ? "Mechanik" : "Gestaltung"}</span><h3>${esc(t.titel)}</h3></div></div>
      <p>${esc(t.text)}</p>${t.quelle ? `<a class="src" href="${esc(t.quelle.url)}" target="_blank" rel="noopener">${esc(t.quelle.text)} ↗</a>` : ""}</div>`;
  };
  // Kleine animierte Erklär-Grafiken (SVG, eigene Zeichnung)
  const SVG = {
    slab: `<svg viewBox="0 0 220 110"><defs><pattern id="pk" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#8f8f8b"/><path d="M0 9.5H10M4.5 0V5M9.5 5V10" stroke="#5e5e5a"/></pattern></defs>
      <rect x="20" y="20" width="70" height="70" fill="url(#pk)" stroke="#3a3a37"/>
      <rect x="20" y="20" width="70" height="35" fill="#f2c230" opacity=".55"><animate attributeName="y" values="20;20;55;55;20" keyTimes="0;.45;.5;.95;1" dur="4s" repeatCount="indefinite"/></rect>
      <g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 35;0 35;0 0" keyTimes="0;.45;.5;.95;1" dur="4s" repeatCount="indefinite"/><path d="M60 30l0 18 5-5 4 9 4-2-4-9h7z" fill="#fff" stroke="#000" stroke-width="1.5"/></g>
      <path d="M100 55h20" stroke="currentColor" stroke-width="3"/><path d="M118 49l8 6-8 6" fill="none" stroke="currentColor" stroke-width="3"/>
      <rect x="135" y="20" width="70" height="70" fill="none" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/>
      <rect x="135" y="20" width="70" height="35" fill="url(#pk)" stroke="#3a3a37"><animate attributeName="y" values="20;20;55;55;20" keyTimes="0;.45;.5;.95;1" dur="4s" repeatCount="indefinite"/></rect>
      <text x="55" y="106" font-size="11" text-anchor="middle" fill="currentColor">Klickpunkt</text><text x="170" y="106" font-size="11" text-anchor="middle" fill="currentColor">Slab</text></svg>`,
    stairs: `<svg viewBox="0 0 220 110"><g fill="#b08a52" stroke="#5e4422"><path d="M120 85h80v-50h-40v25h-40z"/></g>
      <path d="M118 95h84" stroke="currentColor" stroke-width="2" opacity=".4"/>
      <g><circle cx="45" cy="55" r="12" fill="#f2c230" stroke="#000"/><circle cx="50" cy="52" r="2.5"/><path d="M60 55h35" stroke="currentColor" stroke-width="3"/><path d="M92 49l8 6-8 6" fill="none" stroke="currentColor" stroke-width="3"/>
      <animateTransform attributeName="transform" type="translate" values="0 0;12 0;0 0" dur="2.4s" repeatCount="indefinite"/></g>
      <text x="45" y="90" font-size="11" text-anchor="middle" fill="currentColor">du</text><text x="160" y="28" font-size="11" text-anchor="middle" fill="currentColor">hohe Seite weg von dir</text></svg>`,
    tiefe: `<svg viewBox="0 0 220 110"><g stroke="#3a3a37"><rect x="15" y="15" width="70" height="80" fill="#c9b58a"/><rect x="38" y="35" width="24" height="30" fill="#9ec9dc"/></g>
      <g stroke="#3a3a37"><rect x="130" y="15" width="80" height="80" fill="#c9b58a"/><rect x="130" y="15" width="10" height="80" fill="#6e4f30"/><rect x="200" y="15" width="10" height="80" fill="#6e4f30"/><rect x="130" y="15" width="80" height="9" fill="#6e4f30"/><rect x="155" y="35" width="30" height="34" fill="#7aa9bd"/><rect x="155" y="35" width="30" height="5" fill="#000" opacity=".25"/><rect x="150" y="69" width="40" height="6" fill="#6e4f30"/></g>
      <text x="50" y="108" font-size="11" text-anchor="middle" fill="currentColor">flach</text><text x="170" y="108" font-size="11" text-anchor="middle" fill="currentColor">Rahmen vor, Fenster zurück</text></svg>`
  };

  function start(){
    const { esc, main } = window.HB, D = window.FARM_DATA, X = window.XMAS_DATA;
    const need = D.farms.filter(f => f.brauchen).slice(0, 4);
    main.innerHTML = `
    <section class="hero"><div class="snow light" aria-hidden="true"></div>
      <div><h2>${esc(W.start.titel)}</h2><p>${esc(W.start.text)}</p>
      <div class="herobtns"><a class="btn pri" href="#einstieg" data-jump="einstieg">Neu hier? Los geht's</a><a class="btn" href="#weihnachtsdorf">Weihnachtsdorf</a></div><p class="herohint">Tipp: Mit der Taste <kbd>/</kbd> oder oben rechts alles durchsuchen.</p></div>
      <canvas class="th herothumb" data-th="santa" aria-hidden="true"></canvas>
    </section>
    <div class="tiles">
      ${[["farmen", "Farmen", `${D.farms.length} Farmen mit Bauplan oder Kurzinfo`, "Hopper"], ["bauen", "Bauen", "Bau-Tipps, Generatoren und Deko", "Spruce Planks"], ["weihnachtsdorf", "Weihnachtsdorf", `${(window.DEKO_VIEW?.ITEMS || []).length} Baupläne in 8 Bereichen, Achterbahn, Ice-Racing`, "Snow Block"], ["wissen", "Wissen", "Hotkeys, Alltagshilfen, Mechanik", "Lectern"]]
        .map(([h, t, d, b]) => `<a class="tile" href="#${h}"><i style="background-image:url(${window.HB.icon(b)})"></i><strong>${t}</strong><span>${d}</span></a>`).join("")}
    </div>
    <div class="cols">
      <div class="panel" id="einstieg"><h3>Neu auf dem Server? So fängst du an</h3><ol class="path">
        <li><div><a href="#wissen">Hotkeys und Begriffe</a><span>Tastatur-Spickzettel, F3-Kombis und was Chunk, Tick oder Silk Touch heißt.</span></div></li>
        <li><div><a href="#farmen">Erste Farm bauen</a><span>Mit dem grünen Abzeichen „Einsteiger“ anfangen, zum Beispiel Zuckerrohr oder Kelp.</span></div></li>
        <li><div><a href="#bauen">Schöner bauen</a><span>Bau-Tipps gegen Kisten-Häuser und Block-Paletten für passende Farben.</span></div></li>
        <li><div><a href="#weihnachtsdorf">Beim Weihnachtsdorf mitmachen</a><span>Kleine Deko wie Schneemann oder Laternen geht in einer Viertelstunde.</span></div></li>
        <li><div><a href="#wissen">Mechanik verstehen</a><span>Kurze Kniffe, warum eine Farm plötzlich nichts liefert.</span></div></li>
      </ol></div>
      <div class="panel"><h3>Schnellzugriff</h3><p class="note" style="margin-top:0">Für alle, die wissen, was sie suchen.</p><div class="quick">
        ${[["xmas-kuppel", "Werkzeug", "Kuppel-Generator"], ["paletten", "Werkzeug", "Block-Paletten"], ["top10", "Farmen", "Top 10 Farmen"], ["deko-toyshop", "Großprojekt", "Spielzeugfabrik"], ["deko-achterbahn", "Großprojekt", "Achterbahn"], ["deko-rennbahn", "Großprojekt", "Ice-Racing-Strecke"], ["xmas-santa", "Großprojekt", "Weihnachtsmann-Kuppel"], ["wissen", "Wissen", "F3-Kombis"], ["farm-slime", "Farm", "Slime-Farm"], ["farm-trading", "Farm", "Trading-Halle"]].map(([h, b, t]) => `<a href="#${h}"><b>${b}</b>${t}</a>`).join("")}
      </div></div>
    </div>
    <div class="cols">
      <div class="panel"><h3>Server-Infos</h3><table><tbody>${W.start.server.map(s => `<tr><td style="width:10em"><strong>${esc(s.k)}</strong></td><td>${s.v ? esc(s.v) : '<span class="badge no">fehlt noch</span>'}</td></tr>`).join("")}</tbody></table>
        <p class="note">Was noch fehlt, trägt Öllöp in <code>data/wiki.js</code> nach.</p></div>
      <div class="panel"><h3>Diese Farmen brauchen wir</h3><div class="mini">${need.map(f => `<a href="#farm-${esc(f.id)}">${f.ebenen ? `<canvas class="th sm" data-th="farm:${esc(f.id)}" aria-hidden="true"></canvas>` : `<div class="th sm thinfo" aria-hidden="true"><b>Kurzinfo</b><small>kein Bauplan</small></div>`}<span>${esc(f.name)}</span></a>`).join("")}</div></div>
    </div>
    <h2 class="sec">Schnell nachschauen</h2>
    <div class="tips">${[W.hotkeys.find(h => /Pick Block/.test(h.t)), { k: "F3 + G", t: W.f3[0].t }, (window.TIPPS ? window.TIPPS.flatMap(c => c.eintraege || []).find(t => t && /Hopper mit Strom/.test(t.titel || "")) : null) || W.alltag[0]].map(x => x.titel ? tipCard(x) : `<div class="tip"><h3><kbd>${esc(x.k)}</kbd></h3><p>${esc(x.t)}</p><a href="#wissen">Alle Hotkeys</a></div>`).join("")}</div>`;
    if (window.DEKO_VIEW) window.DEKO_VIEW.jumpers();
  }

  function bauen(){
    const { esc, main } = window.HB, X = window.XMAS_DATA;
    const tools = [
      { h: "xmas-kuppel", th: "kuppel", t: "Kuppel-Generator", d: "Kuppel, Kugel, Kreis, Turm: Schichtplan und Material" },
      { h: "paletten", th: "pal:0", t: "Block-Paletten", d: "Farbe wählen, passende Blöcke bekommen, fertige Stil-Paletten" },
      { h: "xmas-deko", th: "deko:toyshop", t: "Bauanleitungen Weihnachtsdorf", d: `${(window.DEKO_VIEW?.ITEMS || []).length} Baupläne von Laterne bis Spielzeugfabrik, nach Niveau filterbar` },
      { h: "xmas-santa", th: "santa", t: "Weihnachtsmann-Kuppel", d: "Großprojekt mit Interior und Außenanlagen" }
    ];
    main.innerHTML = `<div class="head"><div><h2>Bauen</h2><p>Werkzeuge, Baupläne und Tipps, damit Bauten nicht nach Kiste aussehen.</p></div></div>
    <h2 class="sec">Werkzeuge und Baupläne</h2>
    <div class="cards">${tools.map(t => `<a class="card" href="#${t.h}"><canvas class="th" data-th="${t.th}" aria-hidden="true"></canvas><h3>${esc(t.t)}</h3><p>${esc(t.d)}</p></a>`).join("")}
      <div class="card off"><span class="th none" aria-hidden="true">⌂</span><h3>Dach-Generator</h3><p>Steile Satteldächer mit Stairs und Slabs.</p><span class="row"><span class="badge no">kommt</span></span></div></div>
    <h2 class="sec">Bau-Tipps</h2>
    <div class="tips">${W.bautipps.map(t => tipCard(t, t.bild)).join("")}</div>
    ${(window.TIPPS || []).filter(k => k.kategorie !== "Lifehacks").map((k, i) => `<h2 class="sec">${esc(k.kategorie)}</h2><div class="tips">${k.eintraege.map(t => tipCard(t, null, i + 1)).join("")}</div>`).join("")}`;
  }

  // ---------- Wissen: Tastatur-Werkzeug ----------
  // Deutsche Tastatur (QWERTZ). [Taste, Breite]; Breite 1 = normale Taste
  const ROWS = [
    [["Esc", 1.3], ["F1"], ["F2"], ["F3"], ["F4"], ["F5"], ["F6"], ["F7"], ["F8"], ["F9"], ["F10"], ["F11"], ["F12"]],
    [["^"], ["1"], ["2"], ["3"], ["4"], ["5"], ["6"], ["7"], ["8"], ["9"], ["0"], ["ß"], ["´"], ["⌫", 1.8]],
    [["Tab", 1.5], ["Q"], ["W"], ["E"], ["R"], ["T"], ["Z"], ["U"], ["I"], ["O"], ["P"], ["Ü"], ["+"], ["↵", 1.3]],
    [["Feststell", 1.8], ["A"], ["S"], ["D"], ["F"], ["G"], ["H"], ["J"], ["K"], ["L"], ["Ö"], ["Ä"], ["#"], ["", 1]],
    [["Umschalt", 1.4], ["<"], ["Y"], ["X"], ["C"], ["V"], ["B"], ["N"], ["M"], [","], ["."], ["-"], ["Umschalt ", 2.4]],
    [["Strg", 1.4], ["Alt", 1.2], ["Leertaste", 6.2], ["Alt Gr", 1.2], ["Strg ", 1.4]]
  ];
  let f3 = false;
  function keyInfo(k){
    if (f3) { if (k === "F3") return ["F3", "wird gehalten"]; const e = W.f3.find(x => x.k === k); return e ? [`F3 + ${k}`, e.t] : null; }
    const e = W.hotkeys.find(x => (x.tasten || []).includes(k));
    return e ? [e.k, e.t] : null;
  }
  function wissen(){
    const { esc, main } = window.HB;
    main.innerHTML = `<div class="head"><div><h2>Wissen</h2><p>Hotkeys, die das Leben leichter machen, und Mechanik, die man kennen sollte. Stand Java 26.3.</p></div></div>
    <div class="panel kbdtool">
      <div class="kbdhead"><h3>Tastatur-Spickzettel</h3>
        <div class="seg" role="group" aria-label="Modus"><button id="k-n" aria-pressed="true">Normal</button><button id="k-f3" aria-pressed="false">F3 gedrückt</button></div></div>
      <div class="kb" id="kb"></div>
      <div class="mouse" aria-hidden="true"><div><b>Links</b>abbauen, angreifen</div><div class="mid"><b>Mitte</b>Pick Block</div><div><b>Rechts</b>setzen, benutzen</div></div>
      <p class="kinfo" id="kinfo" aria-live="polite">Taste antippen, um zu sehen, was sie macht.</p>
      <p class="note">${esc(W.mac)}</p>
    </div>
    <div class="cols">
      <div class="panel"><h3>Alle Hotkeys</h3><table><tbody>${W.hotkeys.map(h => `<tr><td style="width:11em"><kbd>${esc(h.k)}</kbd></td><td>${esc(h.t)}${h.g ? ` <span class="badge">${esc(h.g)}</span>` : ""}</td></tr>`).join("")}</tbody></table></div>
      <div class="panel"><h3>F3 + Taste</h3><table><tbody>${W.f3.map(h => `<tr><td style="width:6em"><kbd>F3</kbd> + <kbd>${esc(h.k)}</kbd></td><td>${esc(h.t)}</td></tr>`).join("")}</tbody></table>
        <p class="note">Quellen: ${W.hotkeyQuellen.map(q => `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.text)}</a>`).join(" · ")}</p></div>
    </div>
    <h2 class="sec">Begriffe kurz erklärt</h2>
    <div class="gloss">${(W.begriffe || []).map(b => `<div><strong>${esc(b.k)}</strong><span>${esc(b.t)}</span></div>`).join("")}</div>
    <h2 class="sec">Alltagshilfen</h2>
    <div class="tips">${W.alltag.map(t => tipCard(t, null, 2)).join("")}</div>
    ${(window.TIPPS || []).filter(k => k.kategorie === "Lifehacks").map(k => `<h2 class="sec">Mechanik-Kniffe</h2><div class="tips">${k.eintraege.map(t => tipCard(t, null, 3)).join("")}</div>`).join("")}`;
    const kb = document.getElementById("kb"), info = document.getElementById("kinfo");
    const draw = () => {
      kb.innerHTML = ROWS.map(r => `<div class="kr">${r.map(([k, w = 1]) => { const i = k ? keyInfo(k) : null;
        return k ? `<button class="key${i && !(f3 && k === "F3") ? " on" : ""}${f3 && k === "F3" ? " held" : ""}" style="flex-grow:${w}" data-k="${esc(k)}">${esc(k.trim())}</button>` : `<span class="key gap" style="flex-grow:${w}"></span>`; }).join("")}</div>`).join("");
      kb.querySelectorAll(".key").forEach(b => b.onclick = () => {
        const i = keyInfo(b.dataset.k); kb.querySelectorAll(".sel").forEach(x => x.classList.remove("sel")); b.classList.add("sel");
        info.innerHTML = i ? `<kbd>${esc(i[0])}</kbd> ${esc(i[1])}` : `<kbd>${esc(b.dataset.k.endsWith(" ") ? b.dataset.k.trim() + " (rechts)" : b.dataset.k)}</kbd> ist ${f3 ? "mit F3 " : ""}nicht belegt.`;
      });
    };
    const mode = v => { f3 = v; document.getElementById("k-n").setAttribute("aria-pressed", !v); document.getElementById("k-f3").setAttribute("aria-pressed", v); info.textContent = v ? "F3 wird gehalten. Grüne Tasten haben eine Kombination." : "Taste antippen, um zu sehen, was sie macht."; draw(); };
    document.getElementById("k-n").onclick = () => mode(false);
    document.getElementById("k-f3").onclick = () => mode(true);
    draw();
  }
  return { tipCard, start, bauen, wissen };
})();
