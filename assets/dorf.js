/* Weihnachtsdorf als Ganzes: setzt alle Bauprojekte nach data/dorf.js zusammen.
   Liefert die Welt für die Draufsicht-Karte (DORFPLAN) und das 3D-Dorf (#xmas-dorf, dorf3d.js). */
window.DORF_WELT = (() => {
  let W = null;
  const hash = (x, z) => { let h = (x * 374761393 + z * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const LS = "dorf-status";
  const lokal = () => { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { return {}; } };
  const keyOf = g => `${g.id}@${g.x},${g.z}`;
  function setStatus(t, s){ const o = lokal(); if (s === t.statusDaten) delete o[t.key]; else o[t.key] = s; try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) {} t.status = s; }

  // Platzhalter für Öllöps fertiges Haus (echte Form unbekannt)
  function platzhalter(){
    const M = new window.SANTA.Model(), { box, ring } = window.HAUS.h, md = window.MEDIEVAL;
    box(M, 0, 0, 0, 21, 0, 11, "Stone Bricks"); box(M, 12, 0, 11, 21, 0, 19, "Stone Bricks");
    ring(M, 0, 0, 21, 11, 1, 7, "Spruce Planks"); ring(M, 12, 11, 21, 19, 1, 7, "Spruce Planks"); box(M, 13, 1, 11, 20, 7, 11, null);
    if (md) { md.dach(M, 0, 21, 0, 11, 8, { axis: "x", schnee: 0.6, giebel: "Spruce Planks" }); md.dach(M, 12, 21, 10, 19, 8, { axis: "z", schnee: 0.6, giebel: "Spruce Planks" }); }
    return M;
  }

  // Farbe je Block aus den eigenen Texturen (Mittelwert der Pixel)
  const FARBE = new Map();
  function farbe(b, seite){
    const k = b + (seite ? "|s" : "|t");
    if (FARBE.has(k)) return FARBE.get(k);
    const T = window.TEX && window.TEX.blocks[b], c = T && (seite ? T.side : T.top);
    let f = [200, 60, 200, 1];
    if (c && c.getContext) {
      const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let r = 0, g = 0, bl = 0, n = 0, a = 0;
      for (let i = 0; i < d.length; i += 4) { a += d[i + 3]; if (d[i + 3] > 40) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; n++; } }
      if (n) f = [r / n, g / n, bl / n, Math.min(1, T.alpha ?? (a / (d.length / 4) / 255))];
    }
    FARBE.set(k, f); return f;
  }

  function quelle(g){
    if (g.id === "kuppel") { const S = window.SANTA.build(41); return { m: S.ALL, name: "Weihnachtsmann & Co. KG (Kuppel Ø41)", href: "#xmas-santa", kurz: "Glaskuppel mit Interior, Spielzeugmaschine, Sternwaage, Satellitenschüssel." }; }
    if (g.id === "oelloep-haus") return { m: platzhalter(), name: g.name, href: "", kurz: g.info };
    const it = window.DEKO_VIEW && window.DEKO_VIEW.ITEMS.find(i => i.id === g.id);
    if (!it || !it.m) return null;
    return { m: it.m(), name: it.name, href: "#deko-" + it.id, kurz: it.kurz, item: it };
  }

  function kueste(z){
    const K = window.DORF.kueste;
    if (z <= K[0][1]) return K[0][0];
    for (let i = 1; i < K.length; i++) if (z <= K[i][1]) { const [x0, z0] = K[i - 1], [x1, z1] = K[i]; return x0 + (x1 - x0) * (z - z0) / (z1 - z0); }
    return K[K.length - 1][0];
  }

  function bauen(){
    if (W) return W;
    const D = window.DORF, lok = lokal(), teile = [];
    D.gebaeude.forEach((g, gi) => {
      const q = quelle(g); if (!q) return;
      const vox = [];
      q.m.each((x, y, z, b) => { if (b === "Water" || y <= 0 && g.id !== "segelschiff" && (b === "Snow Block" || b === "Packed Ice")) return; let X = x, Z = z; for (let i = 0; i < (g.k || 0); i++) [X, Z] = [-Z, X]; vox.push([X, y, Z, b]); });
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y1 = -1e9;
      vox.forEach(([x, y, z]) => { if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; if (y > y1) y1 = y; });
      const dx = Math.round(g.x - (x0 + x1) / 2), dz = Math.round(g.z - (z0 + z1) / 2);
      vox.forEach(v => { v[0] += dx; v[2] += dz; });
      const key = keyOf(g), statusDaten = g.status || "geplant";
      teile.push({ i: gi, id: g.id, key, name: g.name || q.name, href: q.href, kurz: q.kurz, platzhalter: !!g.platzhalter, statusDaten, status: lok[key] || statusDaten,
        vox, b: { x0: x0 + dx, x1: x1 + dx, z0: z0 + dz, z1: z1 + dz, y1 }, gross: !/^(stand-|marktstand|lichterbogen|eislaufbahn)/.test(g.id) });
    });
    // doppelte Namen (zwei Stege) nummerieren
    const n = {}; teile.forEach(t => n[t.name] = (n[t.name] || 0) + 1);
    const c = {}; teile.forEach(t => { if (n[t.name] > 1) { c[t.name] = (c[t.name] || 0) + 1; t.name += " " + c[t.name]; } });
    // Weltgrenzen
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    teile.forEach(t => { x0 = Math.min(x0, t.b.x0); x1 = Math.max(x1, t.b.x1); z0 = Math.min(z0, t.b.z0); z1 = Math.max(z1, t.b.z1); });
    x0 -= 16; z0 -= 16; x1 += 40; z1 += 16;
    W = { teile, x0, z0, x1, z1, w: x1 - x0 + 1, h: z1 - z0 + 1, kueste, farbe, setStatus };
    W.boden = boden(W);
    return W;
  }

  // Boden: Schnee, Wege, Kai und Meer, 1 Pixel pro Block
  function boden(W){
    const c = document.createElement("canvas"); c.width = W.w; c.height = W.h; const g = c.getContext("2d"), img = g.createImageData(W.w, W.h), d = img.data;
    const art = new Uint8Array(W.w * W.h);   // 0 Schnee, 1 Weg, 2 Kai, 3 Meer
    for (let z = 0; z < W.h; z++) for (let x = 0; x < W.w; x++) if (x + W.x0 > kueste(z + W.z0) + 4) art[z * W.w + x] = 3;
    const seg = (a, b, r, typ) => {
      const [ax, az] = a, [bx, bz] = b, L = Math.hypot(bx - ax, bz - az) || 1;
      for (let s = 0; s <= L; s += 0.5) { const px = ax + (bx - ax) * s / L, pz = az + (bz - az) * s / L;
        for (let oz = -r; oz <= r; oz++) for (let ox = -r; ox <= r; ox++) { if (ox * ox + oz * oz > r * r + 0.5) continue;
          const X = Math.round(px + ox) - W.x0, Z = Math.round(pz + oz) - W.z0; if (X < 0 || Z < 0 || X >= W.w || Z >= W.h) continue;
          const i = Z * W.w + X; if (art[i] !== 3 || typ === 2) art[i] = typ; } }
    };
    window.DORF.wege.forEach(w => { for (let i = 1; i < w.pts.length; i++) seg(w.pts[i - 1], w.pts[i], (w.b - 1) / 2, w.kai ? 2 : 1); });
    // Kaikante: Streifen direkt an der Küste
    for (let z = 0; z < W.h; z++) { const k = Math.round(kueste(z + W.z0)) - W.x0; for (let x = k - 1; x <= k + 4; x++) if (x >= 0 && x < W.w) art[z * W.w + x] = 2; }
    for (let z = 0; z < W.h; z++) for (let x = 0; x < W.w; x++) {
      const i = z * W.w + x, r = hash(x + W.x0, z + W.z0); let f;
      if (art[i] === 3) f = r < 0.015 ? [214, 232, 246] : r < 0.06 ? [72, 124, 182] : [62, 112, 170];
      else if (art[i] === 2) f = r < 0.5 ? [142, 142, 138] : [122, 122, 118];
      else if (art[i] === 1) f = r < 0.45 ? [128, 126, 120] : r < 0.75 ? [148, 146, 140] : [228, 232, 238];
      else f = r < 0.05 ? [230, 236, 244] : r < 0.07 ? [222, 230, 238] : [243, 246, 249];
      d.set([f[0], f[1], f[2], 255], i * 4);
    }
    g.putImageData(img, 0, 0);
    return { canvas: c, art };
  }

  // Draufsicht: oberster Block je Säule, nach Höhe schattiert
  function karte(){
    const W = bauen();
    if (W.karte) return W.karte;
    const c = document.createElement("canvas"); c.width = W.w; c.height = W.h; const g = c.getContext("2d");
    g.drawImage(W.boden.canvas, 0, 0);
    const img = g.getImageData(0, 0, W.w, W.h), d = img.data, H = new Int16Array(W.w * W.h).fill(-99), B = new Array(W.w * W.h);
    W.teile.forEach(t => t.vox.forEach(([x, y, z, b]) => { const X = x - W.x0, Z = z - W.z0; if (X < 0 || Z < 0 || X >= W.w || Z >= W.h) return; const i = Z * W.w + X;
      if (y > H[i] && farbe(b).at(3) > 0.3) { H[i] = y; B[i] = b; } }));
    for (let z = 0; z < W.h; z++) for (let x = 0; x < W.w; x++) {
      const i = z * W.w + x; if (!B[i] || H[i] < 0) continue;
      const f = farbe(B[i]), nw = z > 0 && x > 0 ? H[i - W.w - 1] : -99, k = 0.82 + Math.min(0.28, H[i] / 70) + (nw > H[i] + 1 ? -0.18 : nw < H[i] - 1 ? 0.08 : 0);
      d.set([Math.min(255, f[0] * k), Math.min(255, f[1] * k), Math.min(255, f[2] * k), 255], i * 4);
    }
    g.putImageData(img, 0, 0);
    W.karte = c.toDataURL();
    return W.karte;
  }

  const KURZ = { achterbahn: "Achterbahn", startbahn: "Startbahn", taverne: "Taverne", toyshop: "Toy Shop + Fabrik", fischerei: "Fischerhaus", segelschiff: "Segelschiff", kuppel: "Weihnachtsmann & Co. KG", rennbahn: "Ice-Racing", steg: "Steg", speicher: "Speicherstadt", "oelloep-haus": "Öllöps Haus", "lebkuchen-haus": "Lebkuchenhaus", "wohn-klein": "Wohnhaus klein", "wohn-mittel": "Wohnhaus mittel", "wohn-gross": "Wohnhaus groß", eislaufbahn: "" };
  const kurzName = t => t.id in KURZ ? KURZ[t.id] : t.name.replace(/ \(.*\)$/, "");
  const FARBEN = { fertig: "#2e9e4a", "im Bau": "#e0a020", geplant: "#8a94a0" };
  return { bauen, karte, kueste, FARBEN, lokal, kurzName };
})();

/* Dorfplan als Draufsicht-Karte (ersetzt die alte Skizze). Gebäude anklickbar, Status als Punkt. */
window.DORFPLAN = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function svg(){
    const DW = window.DORF_WELT; if (!window.DORF || !DW) return "";
    let W; try { W = DW.bauen(); } catch (e) { console.error(e); return ""; }
    const url = DW.karte(), F = DW.FARBEN;
    const flakes = Array.from({ length: 36 }, (_, i) => `<circle class="fl" cx="${W.x0 + (i * 97) % W.w}" cy="${W.z0 - 6}" r="${1.4 + (i % 3)}" style="animation-delay:${(i * 0.37) % 6}s;animation-duration:${6 + (i % 5)}s"/>`).join("");
    const spots = W.teile.map(t => { const { x0, x1, z0, z1 } = t.b, w = x1 - x0 + 1, h = z1 - z0 + 1;
      const kn = DW.kurzName(t), lab = t.gross && kn ? `<circle cx="${(x0 + x1) / 2 - kn.length * 2.3 - 5}" cy="${z0 - 6.8}" r="3" fill="${F[t.status] || F.geplant}" stroke="#fff" stroke-width="1"/><text x="${(x0 + x1) / 2}" y="${z0 - 4}" class="dl">${esc(kn)}</text>` : "";
      const body = `<rect class="hot" x="${x0}" y="${z0}" width="${w}" height="${h}" rx="2"/><title>${esc(t.name)} · ${esc(t.status)}</title>${lab}`;
      return t.href ? `<a href="${t.href}">${body}</a>` : `<g>${body}</g>`; }).join("");
    const kx = W.kueste(0) + 40;
    return `<svg viewBox="${W.x0} ${W.z0 - 14} ${W.w} ${W.h + 14}" class="dorfsvg karte" role="img" aria-label="Lageplan Weihnachtsdorf von oben: Markt in der Mitte, Speicherstadt und Taverne am Hafen im Osten, Toy Shop im Süden, Kirche nördlich in zweiter Reihe mit der Längsseite zum Markt">
      <rect x="${W.x0}" y="${W.z0 - 14}" width="${W.w}" height="${W.h + 14}" fill="#f2f5f8"/>
      <image href="${url}" x="${W.x0}" y="${W.z0}" width="${W.w}" height="${W.h}" style="image-rendering:pixelated"/>
      <text x="${kx + 14}" y="150" class="dl sea big">Meer</text>
      <text x="0" y="-26" class="dl big">Marktplatz</text>
      <text x="${W.kueste(-120) + 6}" y="-150" class="dl sea">Hafen</text>
      ${spots}
      <g class="snowfx">${flakes}</g>
      <g class="compass"><circle cx="${W.x0 + 22}" cy="${W.z1 - 22}" r="14" fill="#fff" opacity=".85"/><path d="M${W.x0 + 22} ${W.z1 - 34} l-5 13 5-4 5 4z" fill="#c0392b"/><text x="${W.x0 + 22}" y="${W.z1 - 10}" class="dl">N</text></g>
    </svg>`;
  }
  function legende(){
    const F = window.DORF_WELT ? window.DORF_WELT.FARBEN : {};
    return `<span class="dlegende">${Object.entries(F).map(([k, c]) => `<span><i style="background:${c}"></i>${k}</span>`).join("")}</span>`;
  }
  return { svg, legende };
})();

/* Seite #xmas-dorf: 3D-Dorf mit Status, Filtern und Liste */
window.DORF_VIEW = (() => {
  let V = null;
  const opt = { fertig: true, geplant: true, geist: false, namen: true };
  function view(){
    const { esc, main } = window.HB, DW = window.DORF_WELT, F = DW.FARBEN;
    if (V) { try { V.stop(); } catch (e) {} V = null; }
    document.title = "3D-Dorf · Weihnachtsdorf";
    let W; try { W = DW.bauen(); } catch (e) { main.innerHTML = `<p>Das Dorf konnte nicht gebaut werden.</p>`; console.error(e); return; }
    const chip = (k, t) => `<label class="chip"><input type="checkbox" data-opt="${k}" ${opt[k] ? "checked" : ""}> ${t}</label>`;
    const n = s => W.teile.filter(t => t.status === s).length;
    main.innerHTML = `<div id="d3page"><a class="back" href="#weihnachtsdorf">← Weihnachtsdorf</a>
      <div class="head"><div><h2>Das Weihnachtsdorf in 3D</h2><p>Alle Bauprojekte an ihrem Platz nach eurer Skizze. Drehen, zoomen, Gebäude anklicken und direkt zur Bauanleitung springen. Fertig: <strong>${n("fertig")}</strong> · im Bau: <strong>${n("im Bau")}</strong> · geplant: <strong>${n("geplant")}</strong></p></div></div>
      <div class="d3bar">${chip("fertig", "Fertige")}${chip("geplant", "Geplante")}${chip("geist", "Geplantes durchsichtig")}${chip("namen", "Namen")}
        <button class="btn sm" data-ans="oben">Von oben</button><button class="btn sm" data-ans="schraeg">Schräg</button> ${window.DORFPLAN.legende()}</div>
      <div class="d3box" id="d3box"><p class="d3load">3D-Dorf lädt …</p></div>
      <div class="panel d3info" id="d3info"><p class="note">Tipp: Gebäude oder Namen anklicken. Maus: links ziehen dreht, rechts ziehen verschiebt, Rad zoomt. Handy: ein Finger dreht, zwei Finger zoomen und verschieben.</p></div>
      <h2 class="sec">Alle Gebäude</h2>
      <div class="panel"><table class="d3list"><thead><tr><th>Gebäude</th><th>Status</th><th></th></tr></thead><tbody>
      ${W.teile.map((t, i) => `<tr><td><strong>${esc(t.name)}</strong>${t.platzhalter ? ' <span class="badge no">Platzhalter</span>' : ""}</td>
        <td><select data-st="${i}" aria-label="Status ${esc(t.name)}">${["geplant", "im Bau", "fertig"].map(s => `<option${s === t.status ? " selected" : ""}>${s}</option>`).join("")}</select></td>
        <td class="d3act"><button class="btn sm" data-zeig="${i}">Zeigen</button>${t.href ? ` <a class="btn sm" href="${t.href}">Anleitung</a>` : ""}</td></tr>`).join("")}</tbody></table>
      <p class="note">Status ändern speichert nur in diesem Browser. Für alle gilt, was in <code>data/dorf.js</code> steht. Lage und Drehung sind Vorschläge nach eurer Skizze, nicht vermessen. Öllöps fertiges Haus ist nur als Platzhalter-Form drin.</p></div></div>`;
    const pg = document.getElementById("d3page");
    const ui = { opt, FARBEN: F, auswahl(t){
      const el = document.getElementById("d3info"); if (!el) return;
      el.innerHTML = t ? `<div class="d3sel"><span class="dot" style="background:${F[t.status]}"></span><div><h3>${esc(t.name)}</h3><p>${esc(t.kurz || "")}</p>
        <p class="note">Status: <strong>${esc(t.status)}</strong> · Grundfläche ${t.b.x1 - t.b.x0 + 1} × ${t.b.z1 - t.b.z0 + 1}, ${t.vox.length} Blöcke im Modell</p>
        <div class="row">${t.href ? `<a class="btn" href="${t.href}">Zur Bauanleitung</a>` : ""}<button class="btn sm" data-fertig="${W.teile.indexOf(t)}">${t.status === "fertig" ? "Doch nicht fertig" : "Als fertig markieren"}</button></div></div></div>`
        : `<p class="note">Nichts ausgewählt. Gebäude anklicken.</p>`;
    } };
    const box = document.getElementById("d3box");
    const sync = i => { const s = main.querySelector(`[data-st="${i}"]`); if (s) s.value = W.teile[i].status; };
    pg.addEventListener("change", e => {
      const o = e.target.dataset.opt; if (o) { opt[o] = e.target.checked; V && V.anwenden(); }
      const st = e.target.dataset.st; if (st != null) { const t = W.teile[+st]; W.setStatus(t, e.target.value); V && V.anwenden(); }
    });
    pg.addEventListener("click", e => {
      const z = e.target.closest("[data-zeig]"); if (z && V) { V.waehle(W.teile[+z.dataset.zeig], true); box.scrollIntoView({ behavior: "smooth", block: "center" }); }
      const a = e.target.closest("[data-ans]"); if (a && V) V.ansicht(a.dataset.ans);
      const f = e.target.closest("[data-fertig]"); if (f) { const i = +f.dataset.fertig, t = W.teile[i]; W.setStatus(t, t.status === "fertig" ? t.statusDaten === "fertig" ? "geplant" : t.statusDaten : "fertig"); sync(i); if (V) { V.anwenden(); ui.auswahl(t); } }
    });
    const gl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();
    if (!gl) { box.innerHTML = `<p class="d3load">Dein Browser kann kein WebGL, deshalb gibt es hier nur den Lageplan.</p>${window.DORFPLAN.svg()}`; return; }
    window.V3.lib().then(() => window.DORF3D || window.V3.script("dorf3d.js")).then(() => window.DORF3D).then(mod => {
      if (!box.isConnected) return;
      box.querySelector(".d3load")?.remove();
      V = mod.start(box, W, ui);
    }).catch(e => { console.error(e); box.innerHTML = `<p class="d3load">3D konnte nicht geladen werden: ${esc(e.message)}</p>`; });
  }
  return { view };
})();
