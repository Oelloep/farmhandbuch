/* Suche über das ganze Wiki: Farmen, Baupläne, Seiten, Hotkeys, Tipps, Begriffe, Paletten.
   Taste "/" springt ins Suchfeld, Pfeiltasten wählen, Enter öffnet. */
window.SUCHE = (() => {
  const fold = s => (s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
  let IDX = null;
  function build(){
    const I = [], add = (t, d, h, typ, extra = "") => I.push({ t, d: d || "", h, typ, s: fold(t + " " + (d || "") + " " + extra) });
    [["start", "Start", "Überblick, Einstieg für neue Spieler"], ["farmen", "Farmen", "Alle Farmen mit Bauplan, Suche und Filter"], ["top10", "Top 10 Farmen", "Welche Farmen sich zuerst lohnen"],
     ["server", "Server", "Regeln, wichtige Orte, Koordinaten, erlaubte Mods, Version"], ["projekte", "Projekte", "Was gerade gebaut wird: Weihnachtsdorf, Base"], ["bauen", "Bau-Tipps", "Werkzeuge und Gestaltung"], ["xmas-kuppel", "Kuppel-Generator", "Kuppel, Kugel, Kreis, Turm berechnen"], ["paletten", "Block-Paletten", "Passende Blöcke zu einer Farbe"],
     ["weihnachtsdorf", "Weihnachtsdorf", "Dorfplan und alle Bauanleitungen"], ["xmas-santa", "Weihnachtsmann-Kuppel", "Glaskuppel mit Interior, Weihnachtsmann & Co. KG"], ["xmas-dorf", "Dorf in 3D", "Ganzes Weihnachtsdorf als 3D-Modell, Lageplan, fertig oder geplant"],
     ["wissen", "Wissen", "Hotkeys, Begriffe, Alltagshilfen, Mechanik"]].forEach(([h, t, d]) => add(t, d, h, "Seite"));
    (window.FARM_DATA?.farms || []).forEach(f => add(f.name, f.kurz, "farm-" + f.id, "Farm", (f.kategorie || "") + " " + (f.legende ? Object.values(f.legende).map(l => l.block).join(" ") : "")));
    const cats = window.DEKO_VIEW?.CATS || [];
    (window.DEKO_VIEW?.ITEMS || []).forEach(i => add(i.name, i.kurz, "deko-" + i.id, (cats.find(c => c.id === i.kat) || {}).name || "Bauplan", (i.schritte || []).join(" ")));
    cats.forEach(c => add(c.name, c.d, "xmas-deko/" + c.id, "Bereich"));
    const W = window.WIKI || {};
    (W.hotkeys || []).forEach(k => add(k.k, k.t, "wissen", "Hotkey"));
    (W.f3 || []).forEach(k => add("F3 + " + k.k, k.t, "wissen", "Hotkey"));
    (W.begriffe || []).forEach(k => add(k.k, k.t, "wissen/begriffe", "Begriff"));
    (window.SERVER?.regeln || []).forEach(r => add(r.titel, r.text, "server/regeln", "Regel"));
    (window.SERVER?.orte || []).forEach(o => add(o.name, [o.art, o.dim, o.info].filter(Boolean).join(", "), "server/orte", "Ort"));
    (W.bautipps || []).forEach(t => add(t.titel, t.text, "bauen", "Bau-Tipp"));
    (W.alltag || []).forEach(t => add(t.titel, t.text, "wissen/alltag", "Tipp"));
    (window.TIPPS || []).forEach(k => (k.eintraege || []).forEach(t => t && add(t.titel, t.text, k.kategorie === "Lifehacks" ? "wissen/mechanik" : "bauen", "Tipp")));
    (window.PAL_VIEW?.PAL || []).forEach(p => add("Palette " + p.name, p.d, "paletten", "Palette", p.b.join(" ")));
    return I;
  }
  function find(q){
    IDX = IDX || build();
    const w = fold(q).split(/\s+/).filter(Boolean); if (!w.length) return [];
    const ws = (txt, x) => new RegExp("(^|[^a-z0-9])" + x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(txt);
    return IDX.map(e => { const t = fold(e.t); return { e, sc: w.every(x => e.s.includes(x)) ? w.reduce((a, x) => a + (ws(t, x) ? 6 : t.includes(x) ? 2 : ws(e.s, x) ? 1 : 0.3), 0) : 0 }; })
      .filter(r => r.sc).sort((a, b) => b.sc - a.sc).slice(0, 12).map(r => r.e);
  }
  function init(){
    const box = document.getElementById("suche"), inp = document.getElementById("q-all"), out = document.getElementById("q-res");
    if (!box) return;
    const { esc } = window.HB; let sel = 0, res = [];
    const draw = () => {
      res = find(inp.value); sel = Math.min(sel, Math.max(0, res.length - 1));
      out.hidden = !inp.value.trim();
      out.innerHTML = res.length ? res.map((r, i) => `<a href="#${esc(r.h)}" role="option" aria-selected="${i === sel}" class="${i === sel ? "on" : ""}"><span class="qt">${esc(r.typ)}</span><strong>${esc(r.t)}</strong><small>${esc(r.d.slice(0, 110))}${r.d.length > 110 ? " …" : ""}</small></a>`).join("") : `<p class="qnone">Nichts gefunden. Probier ein anderes Wort, zum Beispiel „Eis“, „Wolle“ oder „Kirche“.</p>`;
    };
    const close = () => { out.hidden = true; inp.value = ""; inp.blur(); };
    inp.oninput = () => { sel = 0; draw(); };
    inp.onkeydown = e => {
      if (e.key === "ArrowDown") { sel = Math.min(sel + 1, res.length - 1); draw(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
      else if (e.key === "Enter" && res[sel]) { location.hash = res[sel].h; close(); }
      else if (e.key === "Escape") close();
    };
    out.onclick = e => { if (e.target.closest("a")) setTimeout(close, 0); };
    document.addEventListener("click", e => { if (!box.contains(e.target)) out.hidden = true; });
    document.addEventListener("keydown", e => { if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); inp.focus(); } });
  }
  return { init, find };
})();
