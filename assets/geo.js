/* Formen-Rechner für den Kuppel-Generator. Reine Mathematik, keine Darstellung.
   Ergebnis: Ebenen von unten nach oben, je Ebene ein Raster [z][x] mit true = Block.
   Ein Block zählt als "innen", wenn seine Mitte in der Form liegt.
   Hohl = innen UND innerhalb von "dicke" Schritten (Flächennachbarn) von außen. */
(function (root) {
  const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(+v || lo)));

  function inside(form, p, x, y, z) {
    const d = p.d, r = d / 2, dx = (x + 0.5 - r) / r, dz = (z + 0.5 - r) / r;
    if (form === "kreis" || form === "turm") return dx * dx + dz * dz <= 1;
    if (form === "kuppel") { const dy = (y + 0.5) / p.h; return dx * dx + dz * dz + dy * dy <= 1; }
    if (form === "kugel") { const dy = (y + p.cut + 0.5 - r) / r; return dx * dx + dz * dz + dy * dy <= 1; }
    return false;
  }

  function build(opt) {
    const form = opt.form;
    const d = clampInt(opt.d, 3, 99);
    const p = { d, h: clampInt(opt.h ?? Math.ceil(d / 2), 2, 99), cut: 0 };
    let ny;
    if (form === "kreis") ny = 1;
    else if (form === "turm") ny = p.h;
    else if (form === "kuppel") ny = Math.ceil(p.h);
    else { p.cut = clampInt(opt.cut ?? 0, 0, d - 2); ny = d - p.cut; }
    const t = clampInt(opt.dicke ?? 1, 1, 10), filled = !!opt.gefuellt;
    const vertical = form === "kuppel" || form === "kugel";
    // Innen-Maske
    const In = (x, y, z) => {
      if (x < 0 || z < 0 || x >= d || z >= d) return false;
      if (y < 0) return form === "kuppel" ? inside(form, p, x, 0, z) : false; // Kuppel steht auf dem Boden: unten nicht "außen"
      if (y >= ny) return form === "turm" ? inside(form, p, x, ny - 1, z) : false; // Turm: oben offen weiterdenken
      return inside(form, p, x, y, z);
    };
    // Abstand nach außen per Breitensuche (Flächennachbarn), nur so weit wie nötig
    const N = d * d * ny, dist = new Int16Array(N).fill(-1), idx = (x, y, z) => (y * d + z) * d + x;
    let front = [];
    for (let y = 0; y < ny; y++) for (let z = 0; z < d; z++) for (let x = 0; x < d; x++) {
      if (!In(x, y, z)) continue;
      const nb = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
      if (vertical) nb.push([0, 1, 0], [0, -1, 0]);
      if (nb.some(([a, b, c]) => !In(x + a, y + b, z + c))) { dist[idx(x, y, z)] = 1; front.push([x, y, z]); }
    }
    for (let k = 2; k <= t && front.length; k++) {
      const next = [];
      for (const [x, y, z] of front) {
        const nb = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
        if (vertical) nb.push([0, 1, 0], [0, -1, 0]);
        for (const [a, b, c] of nb) {
          const X = x + a, Y = y + b, Z = z + c;
          if (Y < 0 || Y >= ny || !In(X, Y, Z) || dist[idx(X, Y, Z)] !== -1) continue;
          dist[idx(X, Y, Z)] = k; next.push([X, Y, Z]);
        }
      }
      front = next;
    }
    const layers = [];
    let total = 0;
    for (let y = 0; y < ny; y++) {
      const g = [];
      let n = 0;
      for (let z = 0; z < d; z++) {
        const row = [];
        for (let x = 0; x < d; x++) {
          const v = In(x, y, z) && (filled || dist[idx(x, y, z)] !== -1);
          row.push(v); if (v) n++;
        }
        g.push(row);
      }
      layers.push({ grid: g, n }); total += n;
    }
    // Leere Ebenen oben abschneiden (kann bei sehr flachen Kuppeln vorkommen)
    while (layers.length > 1 && !layers[layers.length - 1].n) layers.pop();
    return { form, d, h: p.h, cut: p.cut, dicke: t, gefuellt: filled, layers, total };
  }

  // Reihen als Strecken: [{z, von, bis}] mit 1-basierten Spalten
  function runs(grid) {
    const out = [];
    grid.forEach((row, z) => {
      let s = -1;
      row.forEach((v, x) => {
        if (v && s < 0) s = x;
        if ((!v || x === row.length - 1) && s >= 0) { out.push({ z: z + 1, von: s + 1, bis: v ? x + 1 : x }); s = -1; }
      });
    });
    return out;
  }

  const api = { build, runs };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.GEO = api;
})(typeof window !== "undefined" ? window : globalThis);
