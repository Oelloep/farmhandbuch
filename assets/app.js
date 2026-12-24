/* Farm-Handbuch: Darstellung. Inhalte kommen aus data/farms.js und data/tipps.js. */
{
const D = window.FARM_DATA, TIPPS = window.TIPPS || [], T = window.TEX;
const main = document.getElementById("main");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ARROW = {N:"↑", S:"↓", O:"→", W:"←"}, ROT = {N:0, O:90, S:180, W:270}, DV = {N:[0,0,-1], S:[0,0,1], O:[1,0,0], W:[-1,0,0]};
const DIRNAME = {N:"Nord", S:"Süd", O:"Ost", W:"West"};
const KAT = ["Farben & Deko", "Ressourcen", "Mobs", "Villager", "Essen"];

let F = null, FL = null, E = [], layer = 0, step = 0, full = false, filter = "", onlyNeed = false;

function tex(name){ return T.blocks[name] || T.blocks["Stone Bricks"]; }
function icon(name){ const t = tex(name); return T.url(t.icon || t.top); }
const vidBox = f => f.video ? `<a class="vid" href="${esc(f.video.url)}" target="_blank" rel="noopener"><span class="play" aria-hidden="true"></span><span><small>Erklärvideo auf YouTube · ${esc(f.video.kanal)}</small><strong>${esc(f.video.titel)}</strong><em>${esc(f.video.hinweis || "Aufbau kann von unserem Plan abweichen, das Prinzip ist gleich.")}</em></span></a>` : `<p class="vid none">Noch kein geprüftes Erklärvideo für Java 26.x gefunden.</p>`;
const srcList = q => `<ul class="mh">${(q || []).map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.text)}</a></li>`).join("")}</ul>`;
const unkBox = f => f.ungeprueft && f.ungeprueft.length ? `<div class="unk"><h3>Ungeprüft, vor dem Nachbau im Creative testen</h3><ul>${f.ungeprueft.map(u => `<li>${esc(u)}</li>`).join("")}</ul></div>` : "";
const backFarm = `<a class="back" href="#farmen">← Alle Farmen</a>`, back = backFarm;

/* ---------- Farmübersicht ---------- */
function farmCard(f){
  const art = f.typ === "info" ? "Kurzinfo" : "Bauplan";
  const blocks = f.legende ? [...new Set(Object.values(f.legende).map(l => l.block))].slice(0, 5) : [];
  return `<a class="card" href="#farm-${esc(f.id)}">
    ${f.ebenen ? `<canvas class="th" data-th="farm:${esc(f.id)}" aria-hidden="true"></canvas>` : `<span class="th none" aria-hidden="true">${blocks.length ? "" : "ⓘ"}</span>`}
    ${blocks.length ? `<span class="ic">${blocks.map(b => `<i style="background-image:url(${icon(b)})" title="${esc(b)}"></i>`).join("")}</span>` : ""}
    <h3>${esc(f.name)}</h3><p>${esc(f.kurz)}</p>
    <span class="row">${f.schwierigkeit ? (n => `<span class="badge lv lv${n}">${["", "Einsteiger", "Fortgeschritten", "Profi"][n]}</span>`)(/^einfach/i.test(f.schwierigkeit) ? 1 : /^mittel/i.test(f.schwierigkeit) ? 2 : 3) : ""}${f.ebenen ? "" : `<span class="badge">${art}</span>`}${f.geprueft ? '<span class="badge">geprüft</span>' : ""}${f.brauchen ? '<span class="badge">brauchen wir</span>' : ""}${f.video ? '<span class="badge yt">▶ Video</span>' : ""}</span></a>`;
}
function viewFarmen(){
  main.innerHTML = `<div class="head"><div><h2>Farmen</h2><p>Jede Farm mit Schritt-für-Schritt-Anleitung, drehbarem 3D-Modell und Materialliste.</p></div></div><div class="tools"><input type="search" id="q" placeholder="Farm suchen, z. B. Wolle oder Slime" value="${esc(filter)}" aria-label="Farm suchen"><label><input type="checkbox" id="need" ${onlyNeed ? "checked" : ""}> Nur was wir brauchen</label></div><div id="list"></div>`;
  const list = document.getElementById("list");
  const draw = () => {
    const q = filter.trim().toLowerCase();
    const hit = D.farms.filter(f => (!onlyNeed || f.brauchen) && (!q || (f.name + " " + f.kurz + " " + (f.kategorie || "")).toLowerCase().includes(q)));
    const cats = [...KAT, ...new Set(hit.map(f => f.kategorie).filter(k => !KAT.includes(k)))];
    list.innerHTML = cats.map(k => { const fs = hit.filter(f => (f.kategorie || "Ressourcen") === k); return fs.length ? `<h2 class="sec">${esc(k)}</h2><div class="cards">${fs.map(farmCard).join("")}</div>` : ""; }).join("") || `<p>Keine Farm gefunden.</p>`;
    window.THUMB && window.THUMB.scan(list);
  };
  document.getElementById("q").oninput = e => { filter = e.target.value; draw(); };
  document.getElementById("need").onchange = e => { onlyNeed = e.target.checked; draw(); };
  draw();
}

/* ---------- Kurzinfo ---------- */
function viewInfo(f){
  main.innerHTML = `${back}
  <div class="head"><div><h2>${esc(f.name)}</h2><p>${esc(f.kurz)}</p></div>
    <div class="badges"><span class="badge">Kurzinfo</span><span class="badge">${esc(f.version)}</span></div></div>
  <p class="fazit"><strong>Fazit:</strong> ${esc(f.fazit)}</p>
  ${vidBox(f)}
  ${unkBox(f)}
  <div class="cols">${(f.abschnitte || []).map(a => `<div class="panel"><h3>${esc(a.titel)}</h3><ul class="mh">${a.punkte.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}
    <div class="panel"><h3>Quellen</h3>${srcList(f.quellen)}<p class="note">Mechanik im Minecraft Wiki nachgelesen, nichts davon im Spiel getestet.</p></div>
  </div>`;
}

/* ---------- Bauplan ---------- */
function buildLayers(){
  const a = F.ausbau;
  if (!full || !a) return F.ebenen;
  return F.ebenen.map(e => ({ name: e.name, raster: e.raster.map(r => { let o = r; for (let i = 1; i < a.anzahl; i++) o += r.slice(a.ueberlappung || 0); return o; }) }));
}
function counts(){
  const c = {}, k = full && F.ausbau ? F.ausbau.anzahl : 1;
  E.forEach(e => e.raster.forEach(r => [...r].forEach(ch => {
    const l = F.legende[ch]; if (!l || l.wachstum || l.umgebung) return;
    const b = D.blocks[l.block]; if (b && b.item) return;
    c[l.block] = (c[l.block] || 0) + 1;
  })));
  (F.extras || []).forEach(x => c[x.item] = (c[x.item] || 0) + x.anzahl * k);
  return c;
}
function raw(c){
  const r = {};
  const add = (k, n) => { const rec = D.recipes[k]; if (rec) Object.entries(rec).forEach(([a, m]) => add(a, m * n)); else r[k] = (r[k] || 0) + n; };
  Object.entries(c).forEach(([k, n]) => { if (D.recipes[k]) add(k, n); });
  return r;
}
function viewBau(f){
  const back = f.zurueck ? `<a class="back" href="#${esc(f.zurueck.hash)}">← ${esc(f.zurueck.text)}</a>` : backFarm;
  E = buildLayers();
  const used = [...new Set(Object.values(f.legende).map(l => l.block))];
  main.innerHTML = `${back}
  <div class="head"><div><h2>${esc(f.name)}</h2><p>${esc(f.kurz)}</p></div>
    <div class="badges">${f.geprueft ? '<span class="badge">geprüft</span>' : '<span class="badge no">ungeprüft</span>'}<span class="badge">${esc(f.version)}</span></div></div>
  <div class="facts">
    <div><span>Größe</span><strong>${esc(f.groesse)}</strong></div>
    <div><span>Ertrag${f.rate && f.rate.geprueft ? "" : " (ungeprüft)"}</span><strong>${esc(f.rate ? f.rate.text : "–")}</strong></div>
    <div><span>Schwierigkeit</span><strong>${esc(f.schwierigkeit || "–")}</strong></div>
    <div><span>Ebenen</span><strong>${f.ebenen.length}</strong></div>
  </div>
  <div class="viewer">
    <div class="panel">
      ${f.ausbau ? `<div class="seg" role="group" aria-label="Umfang"><button id="m1" aria-pressed="${!full}">Ein Modul</button><button id="m2" aria-pressed="${full}">${esc(f.ausbau.label)}</button></div>${full ? `<p class="note">${esc(f.ausbau.text)}</p>` : ""}` : ""}
      <div class="views${full ? " one" : ""}">
        <div><p class="lbl">Draufsicht dieser Ebene (Norden oben, blass = Ebene darunter)</p><div class="gridwrap"><div class="grid${full ? " wide" : ""}" id="grid"></div></div></div>
        <div><p class="lbl">3D-Modell: ziehen dreht, Mausrad zoomt, rechte Maustaste verschiebt</p><div id="v3"></div></div>
      </div>
      <div class="lay" id="layname"></div>
      <div class="pick" id="pick">Block antippen für Details.</div>
      <div class="ctrl">
        <button class="btn" id="dn" aria-label="Ebene runter">▼</button>
        <input type="range" id="rng" min="0" max="${E.length - 1}" value="0" aria-label="Ebene">
        <button class="btn" id="up" aria-label="Ebene hoch">▲</button>
      </div>
      <div class="legend">${used.map(b => `<span><i style="background-image:url(${icon(b)})"></i>${esc(b)}</span>`).join("")}${(w => w.length ? `<span>Blass: ${esc(w.join(", "))} kommt von selbst, nicht setzen</span>` : "")([...new Set(Object.values(f.legende).filter(l => l.wachstum).map(l => l.block))])}</div>
    </div>
    <div class="panel">
      <h3>Schritt für Schritt</h3>
      <ol class="steps" id="steps">${f.schritte.map(s => `<li><h3>${esc(s.titel)}</h3><p>${esc(s.text)}</p></li>`).join("")}</ol>
      <div class="ctrl"><button class="btn" id="prev">Zurück</button><button class="btn pri" id="next">Weiter</button></div>
    </div>
  </div>
  <div style="margin-top:18px">${vidBox(f)}${unkBox(f)}</div>
  <div class="cols" id="mat"></div>`;
  const $ = id => document.getElementById(id);
  $("rng").oninput = () => setLayer(+$("rng").value);
  $("up").onclick = () => setLayer(Math.min(layer + 1, E.length - 1));
  $("dn").onclick = () => setLayer(Math.max(layer - 1, 0));
  $("prev").onclick = () => setStep(step - 1);
  $("next").onclick = () => setStep(step + 1);
  if (f.ausbau) { $("m1").onclick = () => { full = false; viewBau(f); }; $("m2").onclick = () => { full = true; viewBau(f); }; }
  document.querySelectorAll("#steps li").forEach((li, i) => li.onclick = () => setStep(i));
  drawMat();
  setStep(Math.min(step, f.schritte.length - 1));
}
function drawMat(){
  const f = F, c = counts(), r = raw(c);
  const info = Object.fromEntries(Object.values(f.legende).filter(l => !l.wachstum).map(l => [l.block, l.info]));
  (f.extras || []).forEach(x => info[x.item] = x.info);
  document.getElementById("mat").innerHTML = `
    <div class="panel"><h3>Materialliste${full ? " (ganze Farm)" : ""}</h3>
      <table><thead><tr><th>Item</th><th></th><th style="text-align:right">Anzahl</th></tr></thead><tbody>
      ${Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<tr><td>${esc(k)}</td><td><small>${esc(info[k] || "")}</small></td><td class="n">${n}</td></tr>`).join("")}
      </tbody></table><p class="note">Aus den Ebenen gezählt. ${full ? "" : esc(f.hinweis || "")}</p></div>
    <div class="panel"><h3>Rohstoffe für die gecrafteten Teile</h3>
      <table><tbody>${Object.entries(r).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<tr><td>${esc(k)}</td><td class="n">${n}</td></tr>`).join("")}</tbody></table>
      <p class="note">Nach Standard-Rezepten gerechnet, vor dem Bau gegen die Server-Version prüfen.</p></div>
    <div class="panel"><h3>Must-haves</h3><ul class="mh">${(f.musthaves || []).map(m => `<li>${esc(m)}</li>`).join("")}</ul>
      <h3 style="margin-top:18px">Quellen</h3>${srcList(f.quellen)}
      ${f.rate ? `<p class="note">Ertrag: ${esc(f.rate.quelle)}</p>` : ""}</div>`;
}
function setStep(i){
  step = Math.max(0, Math.min(i, F.schritte.length - 1));
  document.querySelectorAll("#steps li").forEach((li, k) => { li.className = k === step ? "on" : k < step ? "done" : ""; });
  setLayer(F.schritte[step].ebene);
}
function setLayer(l){
  layer = Math.max(0, Math.min(l, E.length - 1));
  document.getElementById("rng").value = layer;
  document.getElementById("layname").textContent = `Ebene ${layer + 1} von ${E.length}: ${E[layer].name}`;
  document.getElementById("pick").textContent = "Block antippen für Details.";
  drawGrid(); isoFarm();
}
const cellAt = (l, x, z) => E[l]?.raster[z]?.[x] ?? ".";
function drawGrid(){
  const e = E[layer], w = e.raster[0].length, g = document.getElementById("grid");
  g.style.gridTemplateColumns = `repeat(${w},minmax(0,1fr))`;
  let h = "";
  e.raster.forEach((row, z) => [...row].forEach((ch, x) => {
    let l = F.legende[ch], ghost = false;
    if (!l && layer > 0) { l = F.legende[cellAt(layer - 1, x, z)]; ghost = !!l; }
    const t = l ? tex(l.block) : null, rot = t && t.rotIcon && l.dir ? ROT[l.dir] : 0;
    const cls = ["cell", ghost || (l && l.umgebung) ? "ghost" : "", l && l.wachstum && !ghost ? "grow" : "", t && t.plant ? "plant" : ""].join(" ");
    h += `<button class="${cls}" data-x="${x}" data-z="${z}" aria-label="${l && !ghost ? esc(l.block) : "Luft"}">${t ? `<i style="background-image:url(${icon(l.block)});transform:rotate(${rot}deg)"></i>` : ""}${l && !ghost && l.dir ? `<b>${ARROW[l.dir]}</b>` : ""}</button>`;
  }));
  g.innerHTML = h;
  g.querySelectorAll(".cell").forEach(c => c.onclick = () => {
    const l = F.legende[cellAt(layer, +c.dataset.x, +c.dataset.z)];
    document.getElementById("pick").textContent = l ? `${l.block}${l.info ? ", " + l.info : ""}${l.dir ? " (Richtung " + DIRNAME[l.dir] + ")" : ""}` : "Luft, hier nichts bauen";
    g.querySelectorAll(".sel").forEach(s => s.classList.remove("sel")); c.classList.add("sel");
  });
}
function drawIso(cv, M){
  if (!cv || !M || !M.E.length) return;
  const E = M.E, layer = M.layer, turn = M.turn, LEG = M.leg;
  const W = cv.clientWidth || 300, nz0 = E[0].raster.length, nx0 = E[0].raster[0].length, ny = E.length;
  const nx = turn % 2 ? nz0 : nx0, nz = turn % 2 ? nx0 : nz0;
  const rot = (x, z) => { for (let k = 0; k < turn; k++) [x, z] = [(k % 2 ? nx0 : nz0) - 1 - z, x]; return [x, z]; };
  const rotV = v => { let a = v[0], b = v[2]; for (let k = 0; k < turn; k++) [a, b] = [-b, a]; return [a, 0, b]; };
  const cx = Math.cos(Math.PI / 6), hOf = s => (nx + nz) * s * 0.5 + ny * s + s;
  let s = W / ((nx + nz) * cx + 1), H = hOf(s);
  if (M.maxH && H > M.maxH) { s *= M.maxH / H; H = M.maxH; }
  if (M.fixH) H = M.fixH;
  const dpr = window.devicePixelRatio || 1;
  cv.style.height = H + "px"; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const ctx = cv.getContext("2d");
  const ox = nz * s * cx + s * 0.5 + (W - ((nx + nz) * cx + 1) * s) / 2, oy = ny * s + s * 0.5 + (H - hOf(s)) / 2;
  const P = ([x, y, z]) => [(ox + (x - z) * s * cx) * dpr, (oy + (x + z) * s * 0.5 - y * s) * dpr];
  const face = (img, C, shade, alpha) => {
    const a = P(C[0]), b = P(C[1]), d = P(C[3]);
    ctx.setTransform(b[0] - a[0], b[1] - a[1], d[0] - a[0], d[1] - a[1], a[0], a[1]);
    ctx.globalAlpha = alpha; ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, -0.02, -0.02, 1.04, 1.04);
    if (shade) { ctx.fillStyle = `rgba(0,0,0,${shade})`; ctx.fillRect(-0.02, -0.02, 1.04, 1.04); }
  };
  const orient = (C, d) => { let best = C, bv = -9; for (let r = 0; r < 4; r++) { const R = [0, 1, 2, 3].map(i => C[(i + r) % 4]); const v = (R[0][0] + R[1][0]) * d[0] + (R[0][2] + R[1][2]) * d[2]; if (v > bv) { bv = v; best = R; } } return best; };
  const cubes = [];
  for (let y = 0; y <= layer; y++) E[y].raster.forEach((row, z0) => [...row].forEach((ch, x0) => { const l = LEG[ch]; if (l) { const [x, z] = rot(x0, z0); cubes.push({x, y, z, l}); } }));
  const solid = M.cull ? new Set(cubes.map(c => c.x + "," + c.y + "," + c.z)) : null;
  cubes.sort((a, b) => a.y - b.y || (a.x + a.z) - (b.x + b.z));
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
  cubes.forEach(({x, y, z, l}) => {
    const t = tex(l.block), dim = y === layer ? 0 : 0.15, al = l.umgebung ? 0.1 : (t.alpha ?? 1) * (l.wachstum ? 0.8 : 1);
    if (t.flat) { const h = y + 0.07; face(t.top, [[x, h, z], [x + 1, h, z], [x + 1, h, z + 1], [x, h, z + 1]], dim, al); return; }
    if (t.plant) {
      face(t.side, [[x, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1], [x, y, z]], 0, al);
      face(t.side, [[x + 1, y + 1, z], [x, y + 1, z + 1], [x, y, z + 1], [x + 1, y, z]], 0, al);
      return;
    }
    const d = l.dir ? rotV(DV[l.dir]) : null;
    const in_ = t.post ? 0.375 : 0, X0 = x + in_, X1 = x + 1 - in_, Z0 = z + in_, Z1 = z + 1 - in_, Y1 = y + (t.h || (t.half ? 0.5 : 1));
    [
      { n: [0, 1, 0], C: [[X0, Y1, Z0], [X1, Y1, Z0], [X1, Y1, Z1], [X0, Y1, Z1]], sh: 0 },
      { n: [0, 0, 1], C: [[X0, Y1, Z1], [X1, Y1, Z1], [X1, y, Z1], [X0, y, Z1]], sh: 0.18 },
      { n: [1, 0, 0], C: [[X1, Y1, Z1], [X1, Y1, Z0], [X1, y, Z0], [X1, y, Z1]], sh: 0.34 }
    ].forEach(fc => {
      if (solid && solid.has((x + fc.n[0]) + "," + (y + fc.n[1]) + "," + (z + fc.n[2]))) return;
      const dot = d ? fc.n[0] * d[0] + fc.n[2] * d[2] : 0;
      const img = dot === 1 && t.front ? t.front : dot === -1 && t.back ? t.back : fc.n[1] ? t.top : t.side;
      face(img, d && t.rotIcon && !dot ? orient(fc.C, d) : fc.C, fc.sh + dim, al);
    });
  });
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
}
const isoFarm = () => F && window.V3.show("v3", { E, leg: F.legende, layer, onLayer: setLayer });
let isoRedraw = null;
const isoObs = new ResizeObserver(() => isoRedraw && isoRedraw());

/* ---------- Top 10 ---------- */
function viewTop(){
  const L = D.top10 || [];
  main.innerHTML = `<div class="head"><div><h2>Top 10 Farmen</h2><p>Die Farmen, die auf fast jeder Survival-Base stehen. ${esc(D.top10Hinweis || "")}</p></div></div>
  <div class="panel"><table class="top10 stack"><thead><tr><th>#</th><th>Farm</th><th>Wofür</th><th>Aufwand</th><th>Lag</th><th>Bei uns</th></tr></thead><tbody>
  ${L.map(t => `<tr><td class="r">${esc(t.rang)}</td><td><strong>${esc(t.name)}</strong><small>${esc(t.ressourcen)}</small></td><td>${esc(t.nutzen)}</td><td>${esc(t.aufwand)}</td><td>${esc(t.lag)}</td><td>${esc(t.server)}</td></tr>`).join("")}
  </tbody></table>
  <p class="note">Quellen: ${(D.top10Quellen || []).map(q => `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q.text)}</a>`).join(" · ")}</p></div>`;
  for (const c of main.querySelectorAll(".stack td")) c.dataset.l = c.closest("table").rows[0].cells[c.cellIndex]?.textContent || "";
}
/* ---------- Leiste, Theme, Routen ---------- */
const $ = id => document.getElementById(id), root = document.documentElement, NAV = window.NAV;
const dark = () => root.dataset.theme !== "light";
// Ebenen [y][z][x] mit Blocknamen in das Raster-Format der 3D-Ansicht bringen
function raster(L){
  const ch = {}, leg = {}; let i = 0;
  const E = L.map(l => ({ raster: l.map(r => r.map(b => { if (!b) return "."; if (!ch[b]) { ch[b] = String.fromCharCode(48 + i++); leg[ch[b]] = { block: b }; } return ch[b]; }).join("")) }));
  return { E, leg };
}
function menu(on){ $("side").classList.toggle("auf", on); $("scrim").hidden = !on; $("menu").setAttribute("aria-expanded", on); }
function shell(){
  $("logo").style.backgroundImage = `url(${T.url(tex("Grass Block").side)})`;
  $("side").innerHTML = NAV.map(g => `<div class="navg"><p><i style="background-image:url(${icon(g.b)})" aria-hidden="true"></i>${esc(g.t)}</p><ul>${g.e.map(e => `<li><a href="#${esc(e.h)}">${esc(e.t)}</a></li>`).join("")}</ul></div>`).join("");
  $("side").onclick = e => { if (e.target.closest("a")) menu(false); };
  $("menu").onclick = () => menu(!$("side").classList.contains("auf")); $("scrim").onclick = () => menu(false);
  $("skip").onclick = e => { e.preventDefault(); main.focus(); };
  $("theme").onclick = () => { root.dataset.theme = dark() ? "light" : "dark"; try { localStorage.setItem("wiki-theme", root.dataset.theme); } catch (e) {} route(); };
}
// Seite -> [Eintrag in der Leiste, Titel, Darstellung]
const dorfTitel = t => t + " · Weihnachtsdorf";
const SEITEN = {
  start: ["start", "", () => window.WIKI_VIEW.start()],
  server: ["server", "Server", () => window.WIKI_VIEW.server()],
  projekte: ["projekte", "Projekte", () => window.WIKI_VIEW.projekte()],
  farmen: ["farmen", "Farmen", viewFarmen], top10: ["top10", "Top 10 Farmen", viewTop],
  bauen: ["bauen", "Bau-Tipps", () => window.WIKI_VIEW.bauen()],
  wissen: ["wissen", "Wissen", () => window.WIKI_VIEW.wissen()],
  paletten: ["paletten", "Block-Paletten", () => window.PAL_VIEW.view()],
  "xmas-kuppel": ["xmas-kuppel", "Kuppel-Generator", () => window.XMAS_VIEW.kuppel()],
  weihnachtsdorf: ["weihnachtsdorf", "Weihnachtsdorf", () => window.XMAS_VIEW.hub()],
  "xmas-dorf": ["xmas-dorf", dorfTitel("3D-Dorf"), () => window.DORF_VIEW.view()],
  "xmas-deko": ["xmas-deko", dorfTitel("Bauanleitungen"), () => window.DEKO_VIEW.list()],
  "xmas-santa": ["xmas-santa", dorfTitel("Weihnachtsmann-Kuppel"), () => window.SANTA_VIEW.view()]
};
const ALT = { tipps: "wissen", base: "projekte" };   // alte Links
let lastH = "";
function route(){
  let [h, ab] = (decodeURIComponent(location.hash.slice(1)) || "start").split("/"); h = ALT[h] || h;
  isoObs.disconnect(); isoRedraw = null; F = null;
  let nav = h, titel = "", zeig;
  const plan = (f, n) => { nav = n; titel = f.name; zeig = () => { if (f !== FL) { FL = f; step = 0; layer = 0; full = false; } F = f; f.typ === "info" ? viewInfo(f) : viewBau(f); }; };
  if (h.startsWith("bau-")) { const f = (window.XMAS_DATA?.bauten || []).find(x => x.id === h.slice(4)); if (f) plan(f, "xmas-deko"); }
  else if (h.startsWith("farm-")) { const f = D.farms.find(x => x.id === h.slice(5)); if (f) plan(f, "farmen"); }
  else if (h.startsWith("deko-")) { const it = window.DEKO_VIEW.ITEMS.find(i => i.id === h.slice(5)); if (it) { nav = (it.zu || []).includes("xmas-santa") ? "xmas-santa" : "xmas-deko"; titel = it.name; zeig = () => window.DEKO_VIEW.view(it.id); } }
  else if (SEITEN[h]) [nav, titel, zeig] = SEITEN[h];
  if (!zeig) { nav = ""; titel = "Nicht gefunden"; zeig = () => { main.innerHTML = `<div class="head"><div><h2>Seite nicht gefunden</h2><p>Der Link ist falsch oder die Seite wurde umbenannt. Nutze die Suche oder geh zurück zur <a href="#start">Startseite</a>.</p></div></div>`; }; }
  document.title = titel ? titel + " · Server-Wiki" : "Server-Wiki";
  $("side").querySelectorAll("a").forEach(a => { const x = a.getAttribute("href").slice(1); x === (ab ? nav + "/" + ab : nav) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
  zeig();
  if (window.THUMB) window.THUMB.scan(main);
  const z = ab && document.getElementById("s-" + ab);
  if (z) z.scrollIntoView(); else if (h !== lastH) window.scrollTo(0, 0);
  lastH = h;
}
main.addEventListener("click", e => { const b = e.target.closest("[data-gross]"); if (b) b.textContent = b.closest(".gviews").classList.toggle("gross") ? "Plan kleiner" : "Plan größer"; });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") menu(false);
  if (!F || F.typ === "info" || root.classList.contains("v3voll") || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (e.key === "ArrowRight") setStep(step + 1);
  if (e.key === "ArrowLeft") setStep(step - 1);
});
window.HB = { esc, tex, icon, main, dark, raster, drawIso, isoObserve: (el, fn) => { isoRedraw = fn; isoObs.disconnect(); isoObs.observe(el); } };
window.addEventListener("hashchange", route);
shell(); route();
if (window.SUCHE) window.SUCHE.init();
}
