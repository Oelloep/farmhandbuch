/* Vorschau-Animationen für Karten: baut das Modell Schicht für Schicht auf und dreht es dann.
   Läuft nur, solange die Karte sichtbar ist. Bei "weniger Bewegung" nur ein Standbild. */
window.THUMB = (() => {
  const cache = new Map(), live = new Map();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toE = L => { const names = [...new Set(L.flat(2).filter(Boolean))], ch = {}, leg = {}; names.forEach((b, i) => { const k = String.fromCharCode(48 + i); ch[b] = k; leg[k] = { block: b }; }); return { E: L.map(l => ({ raster: l.map(r => r.map(b => b ? ch[b] : ".").join("")) })), leg }; };
  const SRC = {
    farm: id => { const f = window.FARM_DATA.farms.find(x => x.id === id); return f && f.ebenen ? { E: f.ebenen, leg: f.legende } : null; },
    santa: () => ({ ...toE(window.SANTA.build(41).ALL.layers().L), cull: true }),
    kuppel: () => { const R = window.GEO.build({ form: "kuppel", d: 15, dicke: 1 }); return { E: R.layers.map(l => ({ raster: l.grid.map(r => r.map(v => v ? "#" : ".").join("")) })), leg: { "#": { block: "Light Blue Stained Glass" } }, cull: true }; },
    deko: id => { const it = window.DEKO_VIEW.ITEMS.find(x => x.id === id); const M = id === "tanne" ? window.SANTA.tanne(12) : it.m(); return toE(M.layers().L); },
    pal: id => window.PAL_VIEW.thumb(id),
    aussen: id => { const a = window.SANTA.build(41).aussen.find(x => x.id === id); return a ? toE(a.M.layers().L) : null; }
  };
  function model(key){
    if (!cache.has(key)) { const [t, id] = key.split(":"); let m = null; try { m = SRC[t] ? SRC[t](id) : null; } catch (e) { m = null; } cache.set(key, m); }
    return cache.get(key);
  }
  function draw(cv, st){
    const m = model(cv.dataset.th); if (!m) return;
    window.HB.drawIso(cv, { E: m.E, leg: m.leg, layer: Math.min(st.layer, m.E.length - 1), turn: st.turn, cull: !!m.cull, maxH: cv.clientHeight || 150, fixH: cv.clientHeight || 150 });
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    const cv = e.target;
    if (e.isIntersecting) start(cv); else stop(cv);
  }), { rootMargin: "60px" }) : null;
  function start(cv){
    const m = model(cv.dataset.th); if (!m) return;
    const n = m.E.length, st = { layer: still ? n - 1 : 0, turn: 0, hold: 0 };
    draw(cv, st);
    if (still || live.has(cv)) return;
    const step = Math.max(90, Math.min(260, 2400 / n));
    live.set(cv, setInterval(() => {
      if (!cv.isConnected) return stop(cv);
      if (st.layer < n - 1) st.layer++;
      else if (++st.hold > Math.round(1500 / step)) { st.hold = 0; st.turn = (st.turn + 1) % 4; if (st.turn === 0) st.layer = 0; }
      draw(cv, st);
    }, step));
  }
  function stop(cv){ clearInterval(live.get(cv)); live.delete(cv); }
  function scan(root){
    live.forEach((t, cv) => { if (!cv.isConnected) stop(cv); });
    root.querySelectorAll("canvas[data-th]").forEach(cv => { if (io) io.observe(cv); else start(cv); });
  }
  return { scan };
})();
