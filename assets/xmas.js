/* Weihnachtsdorf: Übersicht und Kuppel-Generator. Nutzt GEO (assets/geo.js) und die 3D-Ansicht aus app.js (window.HB). */
window.XMAS_VIEW = (() => {
  const X = window.XMAS_DATA;
  const MAT = {
    "Glass": { roh: n => ({ "Sand": n, "Coal (Brennstoff)": Math.ceil(n / 8) }), hint: "Sand im Furnace schmelzen. 1 Coal reicht für 8 Items." },
    "White Stained Glass": { roh: n => { const b = Math.ceil(n / 8); return { "Sand": b * 8, "White Dye": b, "Coal (Brennstoff)": b }; }, hint: "8 Glass + 1 Dye ergeben 8 Stained Glass." },
    "Light Blue Stained Glass": { roh: n => { const b = Math.ceil(n / 8); return { "Sand": b * 8, "Light Blue Dye": b, "Coal (Brennstoff)": b }; }, hint: "8 Glass + 1 Dye ergeben 8 Stained Glass." },
    "Snow Block": { roh: n => ({ "Snowball": n * 4 }), hint: "4 Snowballs ergeben 1 Snow Block. Ein Snow Golem in einer Snowy Taiga liefert Snowballs." },
    "Packed Ice": { roh: n => ({ "Ice": n * 9 }), hint: "9 Ice ergeben 1 Packed Ice. Ice nur mit Silk Touch abbauen." },
    "Block of Quartz": { roh: n => ({ "Nether Quartz": n * 4 }), hint: "4 Nether Quartz ergeben 1 Block of Quartz." },
    "Spruce Planks": { roh: n => ({ "Spruce Log": Math.ceil(n / 4) }), hint: "1 Log ergibt 4 Planks." },
    "Stone Bricks": { roh: n => ({ "Cobblestone": n, "Coal (Brennstoff)": Math.ceil(n / 8) }), hint: "Cobblestone zu Stone schmelzen, dann im Stonecutter 1 zu 1 in Stone Bricks." }
  };
  const FORMS = [
    { id: "kuppel", name: "Kuppel" }, { id: "kugel", name: "Kugel / Schneekugel" }, { id: "kreis", name: "Kreis" }, { id: "turm", name: "Turm" }
  ];
  const PRESETS = [
    { name: "Weihnachtsmann-Kuppel Ø 61", o: { form: "kuppel", d: 61, h: 31, dicke: 1, gefuellt: false, mat: "Light Blue Stained Glass" } },
    { name: "Base-Glaskuppel Ø 29", o: { form: "kuppel", d: 29, h: 15, dicke: 1, gefuellt: false, mat: "Glass" } },
    { name: "Schneekugel Ø 15", o: { form: "kugel", d: 15, cut: 3, dicke: 1, gefuellt: false, mat: "Glass" } },
    { name: "Iglu Ø 9", o: { form: "kuppel", d: 9, h: 5, dicke: 1, gefuellt: false, mat: "Snow Block" } },
    { name: "Leuchtturm Ø 9", o: { form: "turm", d: 9, h: 20, dicke: 1, gefuellt: false, mat: "Stone Bricks" } },
    { name: "Eisbahn Ø 21", o: { form: "kreis", d: 21, dicke: 1, gefuellt: true, mat: "Packed Ice" } }
  ];
  const ISO_MAX = 40000;
  let S = { ...PRESETS[0].o }, R = null, layer = 0, turn = 0, play = null;

  const stacks = n => { const s = Math.floor(n / 64), r = n % 64; return s ? `${s} Stacks${r ? " + " + r : ""}` : `${n}`; };
  const shulker = n => (n / 1728).toFixed(n > 1728 ? 1 : 2).replace(".", ",");
  const half = v => { const a = Math.abs(v), s = Number.isInteger(a) ? String(a) : (a - 0.5 ? Math.floor(a) + "½" : "½"); return s; };

  /* ---------- Übersicht ---------- */
  function hub(){
    const { esc, icon, main } = window.HB;
    main.innerHTML = `
    <div class="xhero"><div class="snow" aria-hidden="true"></div>
      <h2>Weihnachtsdorf</h2><p>${esc(X.intro)}</p></div>
    <h2 class="sec">So könnte das Dorf aussehen</h2>
    <div class="panel dorfplan">${window.DORFPLAN ? window.DORFPLAN.svg() : ""}<p class="note">Grobe Idee, nicht maßstäblich. Gebäude mit Bauplan sind anklickbar. Lage nach eurer Planung: Markt in der Mitte, Hafen im Osten, Kirche erhöht.</p></div>
    <h2 class="sec">Großprojekt</h2>
    <div class="cards">${(X.projekte || []).map(w => `<a href="#${esc(w.id)}" class="card big"><canvas class="th" data-th="santa" aria-hidden="true"></canvas><span class="ic"><i style="background-image:url(${icon(w.icon)})"></i><i style="background-image:url(${icon("White Stained Glass")})"></i><i style="background-image:url(${icon("Snow Block")})"></i></span><h3>${esc(w.name)}</h3><p>${esc(w.kurz)}</p><span class="row"><span class="badge no">${esc(w.status)}</span></span></a>`).join("")}</div>
    <h2 class="sec">Dorfgebäude</h2>
    <div class="cards">${(window.DEKO_VIEW ? window.DEKO_VIEW.ITEMS : []).filter(d => d.kind === "haus").map(d => `<a class="card" href="#deko-${esc(d.id)}"><canvas class="th" data-th="deko:${esc(d.id)}" aria-hidden="true"></canvas><h3>${esc(d.name)}</h3><p>${esc(d.kurz)}</p><span class="row"><span class="badge">Bauplan</span><span class="badge no">ungeprüft</span></span></a>`).join("")}</div>
    <h2 class="sec">Weihnachts-Deko</h2>
    <div class="cards">${(window.DEKO_VIEW ? window.DEKO_VIEW.ITEMS : []).filter(d => d.kind !== "haus").map(d => `<a class="card" href="#deko-${esc(d.id)}"><canvas class="th" data-th="deko:${esc(d.id)}" aria-hidden="true"></canvas><h3>${esc(d.name)}</h3><p>${esc(d.kurz)}</p><span class="row"><span class="badge">Bauplan</span><span class="badge no">ungeprüft</span></span></a>`).join("")}</div>
    <h2 class="sec">Werkzeuge</h2>
    <div class="cards">${X.werkzeuge.map(w => `<${w.id ? `a href="#${esc(w.id)}"` : "div"} class="card${w.id ? "" : " off"}">
      ${w.th ? `<canvas class="th" data-th="${esc(w.th)}" aria-hidden="true"></canvas>` : `<span class="th none" aria-hidden="true"><i style="background-image:url(${icon(w.icon)})"></i></span>`}
      <h3>${esc(w.name)}</h3><p>${esc(w.kurz)}</p>
      <span class="row"><span class="badge${w.status === "fertig" ? "" : " no"}">${esc(w.status)}</span></span></${w.id ? "a" : "div"}>`).join("")}</div>
    <h2 class="sec">Bauanleitungen und Ideen</h2>
    <div class="cards">${X.bereiche.map(b => `<${b.id ? `a href="#${esc(b.id)}"` : "div"} class="card${b.id ? "" : " off"}">${b.th ? `<canvas class="th" data-th="${esc(b.th)}" aria-hidden="true"></canvas>` : ""}<h3>${esc(b.name)}</h3><p>${esc(b.kurz)}</p><span class="row"><span class="badge no">${esc(b.status)}</span></span></${b.id ? "a" : "div"}>`).join("")}
      ${X.bauten.map(f => `<a class="card" href="#bau-${esc(f.id)}"><h3>${esc(f.name)}</h3><p>${esc(f.kurz)}</p><span class="row"><span class="badge">Bauplan</span><span class="badge no">ungeprüft</span></span></a>`).join("")}</div>
    ${(X.tipps || []).map((k, ci) => `<h2 class="sec">${esc(k.kategorie)}</h2><div class="tips">${k.eintraege.map(t => window.WIKI_VIEW.tipCard(t, null, ci)).join("")}</div>`).join("")}
    <h2 class="sec">Dorf-Steckbrief</h2>
    <div class="panel"><table><tbody>${X.steckbrief.map(s => `<tr><td style="width:9em"><strong>${esc(s.k)}</strong></td><td>${esc(s.v)}</td></tr>`).join("")}</tbody></table>
      <p class="note">Stand der Planung vom 14.12.2026. Maße sind Vorschläge.</p></div>`;
  }

  /* ---------- Kuppel-Generator ---------- */
  function kuppel(){
    const { esc, main } = window.HB;
    const num = (id, label, v, min, max, hint) => `<label class="fld"><span>${label}</span><span class="numrow"><button class="btn sm" data-step="${id}" data-d="-1" aria-label="${label} kleiner">−</button><input type="number" id="${id}" min="${min}" max="${max}" value="${v}" inputmode="numeric"><button class="btn sm" data-step="${id}" data-d="1" aria-label="${label} größer">+</button></span>${hint ? `<small>${hint}</small>` : ""}</label>`;
    main.innerHTML = `<a class="back" href="#weihnachtsdorf">← Weihnachtsdorf</a>
    <div class="head"><div><h2>Kuppel-Generator</h2><p>Form und Durchmesser wählen. Du bekommst jede Schicht von unten nach oben, eine 3D-Vorschau und die Materialliste.</p></div>
      <div class="badges"><span class="badge">Werkzeug</span><span class="badge">Java 26.3</span></div></div>
    <div class="chips" role="group" aria-label="Vorlagen">${PRESETS.map((p, i) => `<button class="chip" data-pre="${i}">${esc(p.name)}</button>`).join("")}</div>
    <div class="gen">
      <div class="panel ctlp">
        <div class="seg" role="group" aria-label="Form">${FORMS.map(f => `<button data-form="${f.id}" aria-pressed="${S.form === f.id}">${esc(f.name)}</button>`).join("")}</div>
        <div class="flds">
          ${num("g-d", "Durchmesser", S.d, 3, 99, "3 bis 99 Blöcke")}
          <div id="g-hw">${num("g-h", "Höhe", S.h ?? Math.ceil(S.d / 2), 2, 99, "")}</div>
          <div id="g-cw">${num("g-cut", "Unten abschneiden", S.cut ?? 0, 0, 97, "Schichten, für Schneekugeln")}</div>
          ${num("g-t", "Wanddicke", S.dicke, 1, 5, "")}
          <label class="fld"><span>Material</span><select id="g-mat">${Object.keys(MAT).map(m => `<option${m === S.mat ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label>
          <label class="chk"><input type="checkbox" id="g-fill" ${S.gefuellt ? "checked" : ""}> Gefüllt statt hohl</label>
        </div>
        <p class="note" id="g-formnote"></p>
      </div>
      <div class="facts" id="g-facts"></div>
    </div>
    <div class="panel">
        <div class="gviews">
          <div><p class="lbl">Schicht von oben (Norden oben). Blass = Schicht darunter, rote Linien = Mitte</p><div class="gridwrap"><canvas id="g-grid" class="lgrid" role="img" aria-label="Schichtplan"></canvas></div></div>
          <div><p class="lbl">3D bis zu dieser Schicht <button class="btn sm" id="g-turn">Drehen ↻</button></p><canvas id="iso" role="img" aria-label="3D-Vorschau"></canvas><p class="note" id="g-isonote"></p></div>
        </div>
        <div class="lay" id="g-layname"></div>
        <div class="pick" id="g-pick">Block antippen: zeigt Spalte, Reihe und Abstand zur Mitte.</div>
        <div class="ctrl">
          <button class="btn" id="g-dn" aria-label="Schicht runter">▼</button>
          <input type="range" id="g-rng" min="0" value="0" aria-label="Schicht">
          <button class="btn" id="g-up" aria-label="Schicht hoch">▲</button>
          <button class="btn pri" id="g-play">▶ Aufbau abspielen</button>
        </div>
        <details class="rows"><summary>Diese Schicht als Text, Reihe für Reihe</summary><div id="g-rows"></div></details>
    </div>
    <div class="cols" id="g-mat-out"></div>
    <div class="cols">
      <div class="panel">
        <h3>So überträgst du den Plan</h3>
        <ol class="howto">
          <li>Mitte festlegen und mit einem Wegwerfblock markieren. Mit F3 die Koordinaten notieren.</li>
          <li>Ungerader Durchmesser: Die Mitte ist genau ein Block. Gerade: Die Mitte liegt zwischen 4 Blöcken, dann ist der Plan um einen halben Block verschoben.</li>
          <li>Erste Schicht: von der Mitte aus nach Norden, Süden, Osten und Westen den Radius abzählen, das sind die 4 Außenpunkte. Dann die Viertel nach Plan auffüllen. Alle 4 Viertel sind gespiegelt gleich.</li>
          <li>Jede weitere Schicht direkt auf die darunter setzen. Weiter oben rückt die Wand nach innen, der blasse Ring zeigt die Schicht darunter.</li>
          <li>Ab etwa Schicht 3 ein Gerüst innen mitziehen (Scaffolding), die oberen Schichten hängen sonst in der Luft.</li>
        </ol></div>
      <div class="panel"><div class="unk" style="margin:0"><h3>Ehrlich gesagt</h3><ul>
          <li>Die Formen sind gerechnet und automatisch auf Lücken geprüft, aber nicht im Spiel nachgebaut.</li>
          <li>Kreise in Minecraft sind immer Treppenstufen. Andere Generatoren runden etwas anders, dann weicht eine Reihe um 1 Block ab. Beides ist richtig.</li>
        </ul></div></div>
    </div>`;
    const $ = id => document.getElementById(id);
    const read = () => {
      S.d = +$("g-d").value; S.h = +$("g-h").value; S.cut = +$("g-cut").value; S.dicke = +$("g-t").value;
      S.mat = $("g-mat").value; S.gefuellt = $("g-fill").checked;
    };
    const sync = () => {
      $("g-d").value = S.d; $("g-h").value = S.h ?? Math.ceil(S.d / 2); $("g-cut").value = S.cut ?? 0; $("g-t").value = S.dicke;
      $("g-mat").value = S.mat; $("g-fill").checked = S.gefuellt;
      document.querySelectorAll("[data-form]").forEach(b => b.setAttribute("aria-pressed", b.dataset.form === S.form));
      $("g-hw").hidden = !(S.form === "kuppel" || S.form === "turm");
      $("g-cw").hidden = S.form !== "kugel";
      $("g-formnote").textContent = {
        kuppel: "Halbkugel auf dem Boden, ohne Boden gezählt. Höhe = Radius ergibt eine runde Kuppel, kleiner = flacher, größer = spitzer.",
        kugel: "Ganze Kugel. Mit „Unten abschneiden“ wird sie zur Schneekugel, die Schnittfläche ist als Boden mitgezählt.",
        kreis: "Eine einzige Schicht. Hohl = Ring, gefüllt = Scheibe, etwa für Eisbahn oder Platz.",
        turm: "Senkrechte Röhre ohne Boden und Dach, etwa für Leuchtturm oder Kirchturm."
      }[S.form];
    };
    const recalc = (keepLayer) => {
      stop();
      R = window.GEO.build(S);
      S.d = R.d; S.dicke = R.dicke; if (S.form === "kugel") S.cut = R.cut; if (S.form === "kuppel" || S.form === "turm") S.h = R.h;
      sync();
      layer = keepLayer ? Math.min(layer, R.layers.length - 1) : 0;
      $("g-rng").max = R.layers.length - 1;
      facts(); mat(); setL(layer);
    };
    const onInput = () => {
      const oldD = S.d, oldH = S.h; read();
      if (S.form === "kuppel" && oldH === Math.ceil(oldD / 2) && S.h === oldH && S.d !== oldD) S.h = Math.ceil(S.d / 2);
      recalc(true);
    };
    ["g-d", "g-h", "g-cut", "g-t"].forEach(id => $(id).onchange = onInput);
    $("g-mat").onchange = () => { read(); recalc(true); };
    $("g-fill").onchange = onInput;
    document.querySelectorAll("[data-step]").forEach(b => b.onclick = () => { const i = $(b.dataset.step); i.value = Math.max(+i.min, Math.min(+i.max, +i.value + +b.dataset.d)); onInput(); });
    document.querySelectorAll("[data-form]").forEach(b => b.onclick = () => { S.form = b.dataset.form; if (S.form === "kuppel" || S.form === "turm") S.h = S.form === "kuppel" ? Math.ceil(S.d / 2) : Math.max(S.h || 0, 10); recalc(false); });
    document.querySelectorAll("[data-pre]").forEach(b => b.onclick = () => { S = { ...PRESETS[+b.dataset.pre].o }; recalc(false); });
    $("g-rng").oninput = () => { stop(); setL(+$("g-rng").value); };
    $("g-up").onclick = () => { stop(); setL(layer + 1); };
    $("g-dn").onclick = () => { stop(); setL(layer - 1); };
    $("g-turn").onclick = () => { turn = (turn + 1) % 4; iso(); };
    $("g-play").onclick = () => {
      if (play) return stop();
      let l = layer >= R.layers.length - 1 ? 0 : layer;
      setL(l); $("g-play").textContent = "■ Stopp";
      play = setInterval(() => { if (l >= R.layers.length - 1) return stop(); setL(++l); }, Math.max(120, 2400 / R.layers.length));
    };
    $("g-grid").onclick = e => {
      const c = $("g-grid"), r = c.getBoundingClientRect(), cs = r.width / R.d;
      const x = Math.floor((e.clientX - r.left) / cs), z = Math.floor((e.clientY - r.top) / cs);
      if (x < 0 || z < 0 || x >= R.d || z >= R.d) return;
      const on = R.layers[layer].grid[z][x], m = R.d / 2, ox = x + 0.5 - m, oz = z + 0.5 - m;
      const dir = (v, a, b) => v === 0 ? "Mitte" : `${half(v)} nach ${v > 0 ? a : b}`;
      $("g-pick").textContent = `Spalte ${x + 1}, Reihe ${z + 1}: ${on ? S.mat : "frei lassen"}. Von der Mitte ${dir(ox, "Osten", "Westen")}, ${dir(oz, "Süden", "Norden")}.`;
      grid(x, z);
    };
    window.HB.isoObserve($("iso"), iso);
    recalc(false);
  }
  function stop(){ if (play) { clearInterval(play); play = null; const b = document.getElementById("g-play"); if (b) b.textContent = "▶ Aufbau abspielen"; } }
  function facts(){
    const top = R.layers.length;
    document.getElementById("g-facts").innerHTML = [
      ["Blöcke gesamt", R.total.toLocaleString("de-DE")],
      ["In Stacks", stacks(R.total)],
      ["Shulker Boxes", `${shulker(R.total)} (je 1.728)`],
      ["Größe (B × T × H)", `${R.d} × ${R.d} × ${top}`]
    ].map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("");
  }
  function mat(){
    const { esc } = window.HB, m = MAT[S.mat], roh = m.roh(R.total);
    document.getElementById("g-mat-out").innerHTML = `
      <div class="panel"><h3>Materialliste</h3><table><tbody>
        <tr><td>${esc(S.mat)}</td><td class="n">${R.total.toLocaleString("de-DE")}</td></tr>
        <tr><td><small>Plus 10 % Reserve für Fehlgriffe</small></td><td class="n">${Math.ceil(R.total * 1.1).toLocaleString("de-DE")}</td></tr>
        <tr><td>Scaffolding fürs Gerüst (Schätzung)</td><td class="n">${Math.max(0, R.layers.length - 2) * 4}</td></tr>
      </tbody></table><p class="note">Gerüst grob: 4 Türme bis unter die Decke. Scaffolding kann man wieder abbauen.</p></div>
      <div class="panel"><h3>Rohstoffe</h3><table><tbody>${Object.entries(roh).map(([k, n]) => `<tr><td>${esc(k)}</td><td class="n">${n.toLocaleString("de-DE")}</td></tr>`).join("")}</tbody></table>
        <p class="note">${esc(m.hint)} Standard-Rezepte laut Minecraft Wiki, ohne Reserve.</p></div>
      <div class="panel"><h3>Pro Schicht</h3><div class="perlayer">${R.layers.map((l, i) => `<button class="chip sm" data-l="${i}">${i + 1}: <b>${l.n}</b></button>`).join("")}</div>
        <p class="note">Antippen springt zur Schicht. Praktisch, um pro Abend eine Ladung mitzunehmen.</p></div>`;
    document.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { stop(); setL(+b.dataset.l); document.getElementById("g-grid").scrollIntoView({ block: "center", behavior: "smooth" }); });
  }
  function setL(l){
    layer = Math.max(0, Math.min(l, R.layers.length - 1));
    const $ = id => document.getElementById(id);
    $("g-rng").value = layer;
    $("g-layname").textContent = `Schicht ${layer + 1} von ${R.layers.length}: ${R.layers[layer].n} Blöcke`;
    rows(); grid(); iso();
  }
  function rows(){
    const { esc } = window.HB, rs = window.GEO.runs(R.layers[layer].grid), by = {};
    rs.forEach(r => (by[r.z] = by[r.z] || []).push(r.von === r.bis ? `${r.von}` : `${r.von} bis ${r.bis}`));
    document.getElementById("g-rows").innerHTML = `<p class="note">Reihe = von Norden gezählt, Zahlen = Spalten von Westen gezählt.</p><ul class="mh">${Object.entries(by).map(([z, a]) => `<li>Reihe ${z}: ${esc(a.join(", "))}</li>`).join("")}</ul>`;
  }
  function grid(sx, sz){
    const c = document.getElementById("g-grid"); if (!c) return;
    const d = R.d, W = Math.max(c.parentElement.clientWidth, d * 5), cs = W / d, dpr = window.devicePixelRatio || 1;
    c.style.width = W + "px"; c.style.height = W + "px"; c.width = Math.round(W * dpr); c.height = Math.round(W * dpr);
    const g = c.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.imageSmoothingEnabled = false;
    const dark = matchMedia("(prefers-color-scheme: dark)").matches && document.documentElement.dataset.theme !== "light";
    g.fillStyle = dark ? "#1a1713" : "#f4f1ea"; g.fillRect(0, 0, W, W);
    const t = window.HB.tex(S.mat).top, cur = R.layers[layer].grid, below = layer > 0 ? R.layers[layer - 1].grid : null;
    for (let z = 0; z < d; z++) for (let x = 0; x < d; x++) {
      if (cur[z][x]) { g.globalAlpha = 1; g.fillStyle = dark ? "#3a4a5a" : "#9fb8cc"; g.fillRect(x * cs, z * cs, cs, cs); g.drawImage(t, x * cs, z * cs, cs, cs); }
      else if (below && below[z][x]) { g.globalAlpha = 0.25; g.drawImage(t, x * cs, z * cs, cs, cs); }
    }
    g.globalAlpha = 1;
    if (cs >= 5) for (let i = 0; i <= d; i++) {
      g.strokeStyle = i % 5 === 0 ? (dark ? "rgba(255,255,255,.35)" : "rgba(0,0,0,.35)") : (dark ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.1)");
      g.lineWidth = 1; g.beginPath(); g.moveTo(i * cs, 0); g.lineTo(i * cs, W); g.moveTo(0, i * cs); g.lineTo(W, i * cs); g.stroke();
    }
    g.strokeStyle = "#d12a2a"; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, W); g.moveTo(0, W / 2); g.lineTo(W, W / 2); g.stroke();
    if (sx !== undefined) { g.strokeStyle = "#f2c230"; g.lineWidth = 3; g.strokeRect(sx * cs + 1, sz * cs + 1, cs - 2, cs - 2); }
  }
  function iso(){
    const cv = document.getElementById("iso"); if (!cv || !R) return;
    let n = 0; for (let y = 0; y <= layer; y++) n += R.layers[y].n;
    const note = document.getElementById("g-isonote");
    if (n > ISO_MAX) { cv.style.height = "0px"; note.textContent = `3D bei über ${ISO_MAX.toLocaleString("de-DE")} Blöcken ausgeblendet, damit die Seite flüssig bleibt. Die Schichten stimmen trotzdem.`; return; }
    note.textContent = "";
    const E = R.layers.map((l, i) => ({ name: "Schicht " + (i + 1), raster: l.grid.map(r => r.map(v => v ? "#" : ".").join("")) }));
    window.HB.drawIso(cv, { E, leg: { "#": { block: S.mat } }, layer, turn, cull: true });
  }
  return { hub, kuppel };
})();
