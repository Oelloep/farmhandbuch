/* Projektseite Weihnachtsmann-Kuppel (#xmas-santa). Modell aus assets/santa-model.js, 3D aus app.js (window.HB). */
window.SANTA_VIEW = (() => {
  let size = 41, P = null, sel = "alle", cur = null, layer = 0, turn = 0, play = null, pick = null;
  const ISO_MAX = 30000;
  const de = n => n.toLocaleString("de-DE");
  const stacks = n => { const s = Math.floor(n / 64), r = n % 64; return s ? `${s} × 64${r ? " + " + r : ""}` : `${n}`; };
  const half = v => { const a = Math.abs(v); return Number.isInteger(a) ? String(a) : (Math.floor(a) ? Math.floor(a) + "½" : "½"); };
  const rel = (v, a, b) => v === 0 ? "Mitte" : `${half(v)} ${v > 0 ? a : b}`;
  const INFO = {
    "White Stained Glass": "Kuppelglas", "Light Blue Terracotta": "Rahmen außen (blaugrau)", "Purpur Block": "Rahmen innen (lila)", "Snow Block": "Schneehaube, schmilzt nicht",
    "Orange Concrete": "Boden / Gesims", "Ochre Froglight": "Leuchtende Mitte der Sternwaage", "Heavy Core": "Gewicht auf der Waage",
    "Orange Concrete Stairs": "Dachtreppe, hohe Seite zum First (neu in 26.3)", "Yellow Concrete Slab": "Türstufe, untere Hälfte (neu in 26.3)", "Powered Rail": "Achterbahn: in der Station per Knopf, am Lift dauerhaft an (Block of Redstone darunter)", "Block of Redstone": "Achterbahn-Lift: versorgt die Powered Rails darüber mit Strom", "Stone Button": "Startknopf der Achterbahn, schaltet die Station-Schienen an", "Ladder": "Aufstieg zum Rutschen-Turm", "Yellow Stained Glass": "Röhre der Rutsche, 3 hoch", "Glass": "Ende der Rutsche: an Glas bleibt der Wagen stehen (an festen Blöcken prallt er zurück)",
    "Pink Concrete Slab": "Tastatur (neu in 26.3)", "Light Gray Concrete Slab": "Hocker, Cushion obendrauf (neu in 26.3)",
    "Light Blue Concrete Stairs": "Zackenkante der Werkbank (neu in 26.3)", "Lever": "Hebel an der Wand links neben der Tür",
    "Hopper": "Die drei „Löcher“ im Seitenkasten", "Spruce Shelf": "Regal, Spielzeug hineinlegen", "White Carpet": "Bauplan auf der Werkbank",
    "Spruce Leaves": "Selbst gesetzte Blätter verrotten nicht",
    "Pearlescent Froglight": "Bodenlicht gegen Monster-Spawns", "Verdant Froglight": "Bodenlicht gegen Monster-Spawns", "Red Wool Slab": "Sitzfläche (neu in 26.3)",
    "Lectern": "Wunschzettel-Pult", "Chiseled Bookshelf": "Ablage für Wunschzettel (Bücher)", "Barrel": "Postablage", "Lantern": "Licht 15, drinnen kein Problem",
    "Soul Lantern": "Licht 10, schmilzt keinen Schnee", "Light Gray Concrete": "Landebahn", "Block of Gold": "Baumspitze", "Green Terracotta": "Tannen-Muster", "Light Gray Stained Glass": "Ovale Fenster"
  };

  function selModel(){
    if (sel === "alle") return P.ALL;
    if (sel === "site") return P.SITE;
    const a = P.aussen.find(x => x.id === sel); if (a) return a.M;
    if (sel === "geschenke") return P.teile.find(t => t.id === "geschenk1").M;
    return P.teile.find(t => t.id === sel).M;
  }
  function parts(){
    const L = P.teile.filter(t => !t.id.startsWith("geschenk")).map(t => ({ id: t.id, name: t.name }));
    L.push({ id: "geschenke", name: `Geschenke (${P.teile.filter(t => t.id.startsWith("geschenk")).length}×)` });
    return [{ id: "alle", name: "Kuppel komplett" }, ...L];
  }

  function view(){
    const { esc, main } = window.HB;
    P = window.SANTA.build(size);
    main.innerHTML = `<a class="back" href="#weihnachtsdorf">← Weihnachtsdorf</a>
    <div class="head"><div><h2>Weihnachtsmann-Kuppel</h2><p>Die Werkstatt-Kuppel aus „Weihnachtsmann &amp; Co. KG“, nachempfunden: Glaskuppel mit Rahmenmuster, drinnen Spielzeugmaschine, Computer, Werkbank, Packstation, Tannen und Sternwaage.</p></div>
      <div class="badges"><span class="badge no">ungeprüft</span><span class="badge">Java 26.3</span></div></div>
    <div class="unk"><h3>Ehrlich gesagt</h3><ul>
      <li>Nach Screenshots aus der Serie frei nachempfunden. Echte Maße gibt es nicht, Farben und Proportionen sind meine Übersetzung in Blöcke.</li>
      <li>Nichts davon ist im Spiel gebaut. Kuppel und Teile sind automatisch auf Überschneidungen geprüft, Optik und Begehbarkeit nicht.</li>
      <li>Stairs, Lever und Shelf haben eine Richtung, die der Plan nur beschreibt (Block antippen).</li>
      <li>Monster wie Zombies spawnen bei Licht 0. Die Kuppel ist innen groß, deshalb den Boden zusätzlich beleuchten. Wie dunkel es unter dem Glas nachts wirklich wird, ist nicht getestet.</li>
    </ul></div>
    <div class="seg" role="group" aria-label="Größe">${window.SANTA.SIZES.map(s => `<button data-size="${s}" aria-pressed="${s === size}">Ø ${s}</button>`).join("")}</div>
    <div class="facts" style="margin-top:14px" id="s-facts"></div>
    <h2 class="sec">Ansichten</h2>
    <div class="cols" style="margin-top:0">
      <div class="panel"><h3>Von Süden (Eingang, mit Außenanlagen)</h3><canvas id="s-south" class="elev" role="img" aria-label="Ansicht von Süden"></canvas><p class="note">Band etwas über der halben Höhe, darüber Zacken mit Punkten, darunter Sechseck-Rahmen. Oben Schnee.</p></div>
      <div class="panel"><h3>Lageplan mit Außenanlagen</h3><canvas id="s-site" class="elev" role="img" aria-label="Lageplan"></canvas><p class="note"></p></div>
      <div class="panel"><h3>Grundriss innen</h3><canvas id="s-plan" class="elev" role="img" aria-label="Grundriss"></canvas><p class="note">Norden oben. Zahlen siehe Liste unten, Eingang im Süden.</p></div>
    </div>
    <h2 class="sec">Schichtplan</h2>
    <p class="lbl" style="margin:0 0 6px">In der Kuppel</p>
    <div class="chips" role="group" aria-label="Bauteil innen">${parts().map(t => `<button class="chip" data-part="${t.id}" aria-current="${t.id === sel}">${esc(t.name)}</button>`).join("")}</div>
    <p class="lbl" style="margin:0 0 6px">Außenanlagen (eigene Bauten neben der Kuppel)</p>
    <div class="chips" role="group" aria-label="Außenanlagen">${P.aussen.map(t => `<button class="chip" data-part="${t.id}" aria-current="${t.id === sel}">${esc(t.name)}</button>`).join("")}<button class="chip" data-part="site" aria-current="${sel === "site"}">Gesamtanlage</button></div>
    <p class="note" id="s-partinfo"></p>
    <div class="panel">
      <div class="gviews">
        <div><p class="lbl">Schicht von oben (Norden oben). Blass = Schicht darunter</p><div class="gridwrap"><canvas id="s-grid" class="lgrid" role="img" aria-label="Schichtplan"></canvas></div></div>
        <div><p class="lbl">3D bis zu dieser Schicht <button class="btn sm" id="s-turn">Drehen ↻</button></p><canvas id="iso" role="img" aria-label="3D-Vorschau"></canvas><p class="note" id="s-isonote"></p></div>
      </div>
      <div class="lay" id="s-layname"></div>
      <div class="pick" id="s-pick">Block antippen: Name, Hinweis und Position.</div>
      <div class="ctrl">
        <button class="btn" id="s-dn" aria-label="Schicht runter">▼</button>
        <input type="range" id="s-rng" min="0" value="0" aria-label="Schicht">
        <button class="btn" id="s-up" aria-label="Schicht hoch">▲</button>
        <button class="btn pri" id="s-play">▶ Aufbau abspielen</button>
      </div>
      <div class="legend" id="s-legend"></div>
    </div>
    <div class="cols">
      <div class="panel"><h3>Material <span id="s-matname" class="note"></span></h3><div id="s-mat"></div></div>
      <div class="panel"><h3>Bauabschnitte</h3><ol class="howto" id="s-steps"></ol></div>
    </div>`;
    const $ = id => document.getElementById(id);
    document.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { size = +b.dataset.size; stop(); view(); });
    document.querySelectorAll("[data-part]").forEach(b => b.onclick = () => { sel = b.dataset.part; stop(); document.querySelectorAll("[data-part]").forEach(x => x.setAttribute("aria-current", x === b)); load(0); });
    $("s-rng").oninput = () => { stop(); setL(+$("s-rng").value); };
    $("s-up").onclick = () => { stop(); setL(layer + 1); };
    $("s-dn").onclick = () => { stop(); setL(layer - 1); };
    $("s-turn").onclick = () => { turn = (turn + 1) % 4; iso(); };
    $("s-play").onclick = () => {
      if (play) return stop();
      let l = layer >= cur.L.length - 1 ? 0 : layer; setL(l); $("s-play").textContent = "■ Stopp";
      play = setInterval(() => { if (l >= cur.L.length - 1) return stop(); setL(++l); }, Math.max(120, 3000 / cur.L.length));
    };
    $("s-grid").onclick = e => {
      const c = $("s-grid"), r = c.getBoundingClientRect(), cs = r.width / cur.W;
      const x = Math.floor((e.clientX - r.left) / cs), z = Math.floor((e.clientY - r.top) / cs);
      if (x < 0 || z < 0 || x >= cur.W || z >= cur.D) return;
      const b = cur.L[layer][z][x], gx = x + cur.B.x0, gz = z + cur.B.z0;
      let pos;
      if (sel === "alle" || sel === "site") pos = `Von der Mitte: ${rel(gx - P.c, "Ost", "West")}, ${rel(gz - P.c, "Süd", "Nord")}`;
      else pos = `Im Teil: Spalte ${x + 1} von Westen, Reihe ${z + 1} von Norden`;
      pick = [x, z];
      $("s-pick").textContent = `${b ? b + (INFO[b] ? ": " + INFO[b] : "") : "Luft"}. ${pos}.`;
      grid();
    };
    facts(); views(); steps();
    window.HB.isoObserve($("iso"), iso);
    load(0);
  }

  function load(l){
    cur = selModel().layers(); pick = null;
    const $ = id => document.getElementById(id), t = P.teile.find(x => x.id === sel) || (sel === "geschenke" ? P.teile.find(x => x.id === "geschenk1") : null);
    let info = sel === "site" ? "Kuppel mit allen Außenanlagen an den vorgeschlagenen Plätzen." : "Ganze Kuppel mit allem. Schicht 1 ist der Boden.";
    const au = P.aussen.find(x => x.id === sel);
    if (au) info = `${au.info} Vorschlag zur Lage (Nordwest-Ecke): ${rel(au.dx - P.c, "Ost", "West")}, ${rel(au.dz - P.c, "Süd", "Nord")} von der Kuppelmitte${au.dy ? `, ${au.dy} über dem Boden` : ""}.`;
    if (t) {
      const all = sel === "geschenke" ? P.teile.filter(x => x.id.startsWith("geschenk")) : [t];
      info = `${t.info} Lage (Nordwest-Ecke des Teils): ${all.map(a => `${rel(a.dx - P.c, "Ost", "West")}, ${rel(a.dz - P.c, "Süd", "Nord")}`).join(" · ")} von der Kuppelmitte.`;
    }
    $("s-partinfo").textContent = info;
    $("s-rng").max = cur.L.length - 1;
    mat(); setL(l);
  }
  function stop(){ if (play) { clearInterval(play); play = null; const b = document.getElementById("s-play"); if (b) b.textContent = "▶ Aufbau abspielen"; } }
  function setL(l){
    layer = Math.max(0, Math.min(l, cur.L.length - 1));
    const $ = id => document.getElementById(id), n = cur.L[layer].flat().filter(Boolean).length;
    $("s-rng").value = layer;
    $("s-layname").textContent = `Schicht ${layer + 1} von ${cur.L.length}: ${n} Blöcke`;
    const used = [...new Set(cur.L[layer].flat().filter(Boolean))];
    $("s-legend").innerHTML = used.map(b => `<span><i style="background-image:url(${window.HB.icon(b)})"></i>${window.HB.esc(b)}</span>`).join("");
    grid(); iso();
  }
  function grid(){
    const c = document.getElementById("s-grid"); if (!c) return;
    const { W, D, L } = cur, cs0 = Math.min(Math.max(c.parentElement.clientWidth / Math.max(W, D * 0.6), 5), 28), Wp = W * cs0, Hp = D * cs0, dpr = window.devicePixelRatio || 1;
    c.style.width = Wp + "px"; c.style.height = Hp + "px"; c.width = Math.round(Wp * dpr); c.height = Math.round(Hp * dpr);
    const g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false;
    const dark = matchMedia("(prefers-color-scheme: dark)").matches && document.documentElement.dataset.theme !== "light";
    g.fillStyle = dark ? "#1a1713" : "#f4f1ea"; g.fillRect(0, 0, Wp, Hp);
    const T = b => window.HB.tex(b).top;
    for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) {
      const b = L[layer][z][x], u = layer > 0 ? L[layer - 1][z][x] : null;
      if (b) { g.globalAlpha = 1; g.fillStyle = dark ? "#3a4a5a" : "#b9c9d6"; g.fillRect(x * cs0, z * cs0, cs0, cs0); g.drawImage(T(b), x * cs0, z * cs0, cs0, cs0); }
      else if (u) { g.globalAlpha = 0.22; g.drawImage(T(u), x * cs0, z * cs0, cs0, cs0); }
    }
    g.globalAlpha = 1;
    if (cs0 >= 5) for (let i = 0; i <= Math.max(W, D); i++) {
      g.strokeStyle = dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.1)"; g.lineWidth = 1; g.beginPath();
      if (i <= W) { g.moveTo(i * cs0, 0); g.lineTo(i * cs0, Hp); } if (i <= D) { g.moveTo(0, i * cs0); g.lineTo(Wp, i * cs0); } g.stroke();
    }
    if (sel === "alle" || sel === "site") { const mx = (P.c - cur.B.x0 + 0.5) * cs0, mz = (P.c - cur.B.z0 + 0.5) * cs0; g.strokeStyle = "#d12a2a"; g.lineWidth = 2; g.beginPath(); g.moveTo(mx, 0); g.lineTo(mx, Hp); g.moveTo(0, mz); g.lineTo(Wp, mz); g.stroke(); }
    if (pick) { g.strokeStyle = "#f2c230"; g.lineWidth = 3; g.strokeRect(pick[0] * cs0 + 1, pick[1] * cs0 + 1, cs0 - 2, cs0 - 2); }
  }
  function iso(){
    const cv = document.getElementById("iso"); if (!cv || !cur) return;
    let n = 0; for (let y = 0; y <= layer; y++) n += cur.L[y].flat().filter(Boolean).length;
    const note = document.getElementById("s-isonote");
    if (n > ISO_MAX) { cv.style.height = "0px"; note.textContent = "3D ab hier ausgeblendet, zu viele Blöcke."; return; }
    note.textContent = "";
    const names = [...new Set(cur.L.flat(2).filter(Boolean))], ch = {}, leg = {};
    names.forEach((b, i) => { const k = String.fromCharCode(48 + i); ch[b] = k; leg[k] = { block: b }; });
    const E = cur.L.map(l => ({ raster: l.map(r => r.map(b => b ? ch[b] : ".").join("")) }));
    window.HB.drawIso(cv, { E, leg, layer, turn, cull: true });
  }
  // Ansichten: von Süden (vorderster Block je Spalte) und Grundriss Schicht 2 mit Nummern
  function views(){
    const { L, B, W, D } = P.SITE.layers(), H = L.length, dpr = window.devicePixelRatio || 1;
    const draw = (id, w, h, fn) => {
      const c = document.getElementById(id), cw = c.parentElement.clientWidth - 32, cs = Math.min(cw / w, 12);
      c.style.width = w * cs + "px"; c.style.height = h * cs + "px"; c.width = Math.round(w * cs * dpr); c.height = Math.round(h * cs * dpr);
      const g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false; fn(g, cs);
    };
    draw("s-south", W, H, (g, cs) => {
      g.fillStyle = "#cfe0ee"; g.fillRect(0, 0, W * cs, H * cs);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        let b = null, depth = 0;
        for (let z = D - 1; z >= 0; z--) { const v = L[y][z][x]; if (v && !(b === null && v === "White Stained Glass" && false)) { b = v; depth = D - 1 - z; break; } }
        if (!b) continue;
        g.drawImage(window.HB.tex(b).side, x * cs, (H - 1 - y) * cs, cs, cs);
        g.fillStyle = `rgba(0,0,0,${Math.min(0.25, depth / 80)})`; g.fillRect(x * cs, (H - 1 - y) * cs, cs, cs);
      }
    });
    const IN = new window.SANTA.Model(); P.teile.filter(t => t.id !== "huelle").forEach(t => IN.put(t.M, t.dx, 0, t.dz, t.k));
    const topView = (id, M, Bx, labels, ring) => {
      const w = Bx.x1 - Bx.x0 + 1, h = Bx.z1 - Bx.z0 + 1;
      draw(id, w, h, (g, cs) => {
        g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, w * cs, h * cs);
        const top = {}; M.each((x, y, z, b) => { const k = x + "," + z; if (!top[k] || top[k][0] < y) top[k] = [y, b]; });
        for (const k in top) { const [x, z] = k.split(",").map(Number); g.globalAlpha = top[k][0] === 0 && !ring ? 0.4 : 1; g.drawImage(window.HB.tex(top[k][1]).top, (x - Bx.x0) * cs, (z - Bx.z0) * cs, cs, cs); }
        g.globalAlpha = 1;
        if (!ring) P.ALL.each((x, y, z, b) => { if (y === 1 && (b === "White Stained Glass" || b === "Light Blue Terracotta")) { g.fillStyle = "rgba(60,70,110,.8)"; g.fillRect((x - Bx.x0) * cs, (z - Bx.z0) * cs, cs, cs); } });
        g.font = `700 ${Math.max(11, cs * 1.6)}px "Nunito Sans",sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
        labels.forEach(([lx, lz, txt]) => {
          const x = (lx - Bx.x0 + 0.5) * cs, z = (lz - Bx.z0 + 0.5) * cs;
          g.fillStyle = "rgba(0,0,0,.7)"; g.beginPath(); g.arc(x, z, Math.max(9, cs * 1.3), 0, 7); g.fill();
          g.fillStyle = "#fff"; g.fillText(txt, x, z + 1);
        });
      });
    };
    const inner = P.teile.filter(t => !["huelle", "boden"].includes(t.id));
    const center = (M, dx, dz) => { const bb = M.bounds(); return [dx + (bb.x0 + bb.x1) / 2, dz + (bb.z0 + bb.z1) / 2]; };
    topView("s-plan", IN, P.ALL.bounds(), inner.map((t, i) => [...center(t.M, t.dx, t.dz), String(i + 1)]), false);
    document.querySelector("#s-plan + .note").textContent = `Norden oben, Eingang im Süden. ${inner.map((t, i) => `${i + 1} ${t.name}`).join(" · ")}`;
    topView("s-site", P.SITE, P.SITE.bounds(), P.aussen.map((a, i) => [...center(a.M, a.dx, a.dz), String.fromCharCode(65 + i)]), true);
    document.querySelector("#s-site + .note").textContent = `Vorschlag, frei verschiebbar. ${P.aussen.map((a, i) => `${String.fromCharCode(65 + i)} ${a.name}`).join(" · ")}`;
  }
  function facts(){
    const cnt = P.ALL.count(), tot = Object.values(cnt).reduce((a, b) => a + b, 0), { B } = P.ALL.layers();
    const glas = cnt["White Stained Glass"] || 0;
    document.getElementById("s-facts").innerHTML = [
      ["Größe (B × T × H)", `${B.x1 - B.x0 + 1} × ${B.z1 - B.z0 + 1} × ${B.y1 - B.y0 + 1}`],
      ["Blöcke gesamt", de(tot)],
      ["Davon Glas", `${de(glas)} (${Math.ceil(glas / 1728 * 10) / 10} Shulker)`],
      ["Schichten", B.y1 - B.y0 + 1]
    ].map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("");
  }
  function mat(){
    const { esc } = window.HB, M = selModel(), cnt = M.count(), k = sel === "geschenke" ? P.teile.filter(t => t.id.startsWith("geschenk")).length : 1;
    document.getElementById("s-matname").textContent = sel === "alle" ? "(Kuppel komplett)" : sel === "site" ? "(mit Außenanlagen)" : k > 1 ? `(für alle ${k})` : "(dieses Teil)";
    const rows = Object.entries(cnt).map(([b, n]) => [b, n * k]).sort((a, b) => b[1] - a[1]);
    const extra = { maschine: [], computer: ["Cushion (grau)", 1], werkbank: ["Cushion (grau)", 1], pack: ["Spielzeug zum Hineinlegen", "nach Lust"] }[sel];
    document.getElementById("s-mat").innerHTML = `<table><tbody>${rows.map(([b, n]) => `<tr><td><i class="mi" style="background-image:url(${window.HB.icon(b)})"></i>${esc(b)}</td><td><small>${esc(INFO[b] || "")}</small></td><td class="n">${de(n)}</td><td class="n"><small>${n >= 64 ? stacks(n) : ""}</small></td></tr>`).join("")}
      ${sel === "alle" ? `<tr><td>Cushion (grau)</td><td><small>2 Hocker, neu in 26.3, aus 3 Wool Slabs</small></td><td class="n">2</td><td></td></tr>` : extra && extra.length ? `<tr><td>${esc(extra[0])}</td><td></td><td class="n">${esc(extra[1])}</td><td></td></tr>` : ""}</tbody></table>
      <p class="note">Aus dem Modell gezählt, ohne Reserve. Concrete aus Concrete Powder mit Wasser.</p>`;
  }
  function steps(){
    const R = P.d / 2, yb = Math.round(R * Math.sin(P.o.band)) - 1, ys = Math.round(R * Math.sin(P.o.schneeAb)) - 2;
    const S = [
      ["Platz", "alle", 0, "Fläche ebnen, Mitte markieren, F3-Koordinaten notieren. Kuppel steht am besten in Snowy Taiga, dann passt der Schnee drumherum."],
      ["Boden", "boden", 0, "Orange Concrete als Kreis, in der Mitte Sternwaage. Der Boden ist Schicht 1."],
      ["Kuppel bis zum Band", "huelle", 0, "Glas und Rahmen Schicht für Schicht. Die Sechseck-Rahmen entstehen von selbst, wenn du dem Plan folgst. Eingang im Süden offen lassen."],
      ["Band, Zacken, Punkte", "huelle", yb, "Ab dem Band wird es steiler. Innen hinter jedem Rahmenblock einen Purpur Block setzen. Scaffolding innen mitziehen."],
      ...(P.o.kappe ? [["Rundung bis zur Mitte", "huelle", 19, "Schicht 20 bis 22 setzen die Rundung fort statt einer flachen Fläche. Die Zackenspitzen aus Schicht 19 laufen als dunkle Rippen weiter, ganz oben ein kleines Kreuz als Schlussstein für den Mast der Schüssel."]] : []),
      ["Schnee drauf", "huelle", ys, "Erstmal nur Schneeschichten (Snow) auf die Kuppel, keine Snow Blocks. Snow schmilzt ab Blocklicht 12, Snow Blocks nicht. Die alte Schneehaube aus Snow Blocks kann später nachgerüstet werden."],
      ["Spielzeugmaschine", "maschine", 0, "Zuerst, weil sie am höchsten ist und Gerüst braucht. Tür nach Süden."],
      ["Tannen", "baum1", 0, "Vom Stamm aus nach oben, Girlanden während des Baus mitsetzen."],
      ["Computer, Werkbank, Packstation", "computer", 0, "Kleine Teile zum Schluss, dazu Cushions auf die Hocker. Danach Licht verteilen, etwa Froglights im Boden oder Lanterns, damit drinnen nichts spawnt."],
      ["Geschenke", "geschenke", 0, "Verteilen, wo noch Platz ist."]
    ];
    const ol = document.getElementById("s-steps");
    ol.innerHTML = S.map(([t, p, l, txt], i) => `<li><button class="linkbtn" data-go-part="${p}" data-go-l="${l}">${t}</button>: ${txt}</li>`).join("");
    ol.querySelectorAll("[data-go-part]").forEach(b => b.onclick = () => {
      sel = b.dataset.goPart; document.querySelectorAll("[data-part]").forEach(x => x.setAttribute("aria-current", x.dataset.part === sel));
      stop(); load(+b.dataset.goL); document.getElementById("s-grid").scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }
  return { view };
})();
