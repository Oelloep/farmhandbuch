/* Eigene 16x16-Pixeltexturen, per Code gezeichnet (keine Original-Spieldateien).
   Jeder Block hat top, side und optional front (Blickrichtung) und back. */
window.TEX = (() => {
  const S = 16;
  let seed = 7;
  const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mk = draw => { const c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d"); draw((x, y, col, j = 0) => { const [r, gg, b] = hex(col); const f = 1 + (rnd() - 0.5) * j; g.fillStyle = `rgb(${r * f | 0},${gg * f | 0},${b * f | 0})`; g.fillRect(x, y, 1, 1); }, g); return c; };
  const fill = (p, col, j, x0 = 0, y0 = 0, x1 = S, y1 = S) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) p(x, y, col, j); };

  const stone = mk(p => { fill(p, "#8c8c88", 0.18); for (let x = 0; x < S; x++) { p(x, 3, "#5e5e5a"); p(x, 7, "#5e5e5a"); p(x, 11, "#5e5e5a"); p(x, 15, "#5e5e5a"); } for (let y = 0; y < S; y++) { const r = y >> 2; p(r % 2 ? 3 : 7, y, "#5e5e5a"); if (r % 2) p(11, y, "#5e5e5a"); else p(15, y, "#5e5e5a"); } });
  const mud = mk(p => { fill(p, "#4d3c33", 0.3); for (let i = 0; i < 14; i++) p(rnd() * S | 0, rnd() * S | 0, "#33271f"); });
  const water = mk(p => { fill(p, "#3768d8", 0.12); for (let i = 0; i < 6; i++) { const y = rnd() * S | 0, x = rnd() * 10 | 0; for (let k = 0; k < 5; k++) p(x + k, y, "#6f97ee"); } });
  const dirt = mk(p => { fill(p, "#86603e", 0.3); for (let i = 0; i < 12; i++) p(rnd() * S | 0, rnd() * S | 0, "#5e4027"); });

  const hopTop = mk(p => { fill(p, "#5a5a60", 0.15); fill(p, "#2e2e33", 0.1, 2, 2, 14, 14); fill(p, "#18181b", 0, 6, 6, 10, 10); for (let i = 0; i < S; i++) { p(i, 0, "#7a7a82"); p(0, i, "#7a7a82"); } });
  const hopSide = mk(p => { fill(p, "#55555b", 0.15, 0, 0, 16, 10); for (let i = 0; i < S; i++) p(i, 0, "#7a7a82"); fill(p, "#2e2e33", 0, 2, 2, 14, 4); fill(p, "#4a4a50", 0.15, 4, 10, 12, 13); fill(p, "#3f3f45", 0.15, 6, 13, 10, 16); });

  const chestSide = mk(p => { fill(p, "#a46a2c", 0.15); for (let i = 0; i < S; i++) { p(i, 0, "#4a2c10"); p(i, 15, "#4a2c10"); p(0, i, "#4a2c10"); p(15, i, "#4a2c10"); p(i, 5, "#4a2c10"); } fill(p, "#c9c9c9", 0, 7, 4, 9, 8); p(7, 7, "#6b6b6b"); p(8, 7, "#6b6b6b"); });
  const chestTop = mk(p => { fill(p, "#a46a2c", 0.15); for (let i = 0; i < S; i++) { p(i, 0, "#4a2c10"); p(i, 15, "#4a2c10"); p(0, i, "#4a2c10"); p(15, i, "#4a2c10"); } });

  const caneSide = mk(p => { [2, 7, 12].forEach((x, k) => { for (let y = 0; y < S; y++) { const joint = (y + k * 2) % 6 === 0; p(x, y, joint ? "#5f8f2c" : "#9ed15c", 0.1); p(x + 1, y, joint ? "#4b7322" : "#77aa3e", 0.1); } }); p(4, 5, "#9ed15c"); p(5, 4, "#9ed15c"); p(9, 10, "#9ed15c"); p(10, 9, "#9ed15c"); p(14, 3, "#9ed15c"); });
  const caneTop = mk(p => { [[2, 3], [9, 2], [6, 10], [12, 11]].forEach(([x, y]) => { p(x, y, "#9ed15c"); p(x + 1, y, "#77aa3e"); p(x, y + 1, "#77aa3e"); p(x + 1, y + 1, "#5f8f2c"); }); });

  // Piston: Seite mit Holzkopf oben (zeigt nach "oben" in der Textur)
  const pisSide = mk(p => { fill(p, "#7b7b77", 0.2, 0, 4, 16, 16); fill(p, "#bb9660", 0.12, 0, 0, 16, 4); for (let i = 0; i < S; i++) { p(i, 3, "#6d5530"); p(0, i, "#55554f"); p(15, i, "#55554f"); p(i, 15, "#55554f"); } fill(p, "#5f5f5b", 0, 6, 4, 10, 12); });
  const pisFront = mk(p => { fill(p, "#bb9660", 0.12); for (let i = 0; i < S; i++) { p(i, 0, "#6d5530"); p(i, 15, "#6d5530"); p(0, i, "#6d5530"); p(15, i, "#6d5530"); p(i, 5, "#8d7041"); p(i, 10, "#8d7041"); } fill(p, "#7b7b77", 0, 6, 6, 10, 10); });
  const pisBack = mk(p => { fill(p, "#7b7b77", 0.22); fill(p, "#55554f", 0.1, 4, 4, 12, 12); fill(p, "#3d3d39", 0, 6, 6, 10, 10); });

  // Observer: Gesicht mit Schlitz, Rückseite mit rotem Punkt
  const obsFront = mk(p => { fill(p, "#5b5d62", 0.15); fill(p, "#3a3c40", 0, 1, 1, 15, 4); fill(p, "#1f2023", 0, 2, 7, 14, 10); fill(p, "#8a8d93", 0, 3, 8, 6, 9); fill(p, "#8a8d93", 0, 10, 8, 13, 9); });
  const obsSide = mk(p => { fill(p, "#5b5d62", 0.15); for (let y = 2; y < 14; y++) p(7, y, "#3a3c40"), p(8, y, "#3a3c40"); p(6, 4, "#3a3c40"); p(9, 4, "#3a3c40"); p(5, 5, "#3a3c40"); p(10, 5, "#3a3c40"); });
  const obsBack = mk(p => { fill(p, "#5b5d62", 0.15); fill(p, "#3a3c40", 0, 5, 5, 11, 11); fill(p, "#b32b22", 0, 7, 7, 9, 9); });

  const grassTop = mk(p => { fill(p, "#5f9e3a", 0.22); for (let i = 0; i < 18; i++) p(rnd() * S | 0, rnd() * S | 0, "#4b8a2c"); });
  const grassSide = mk(p => { fill(p, "#86603e", 0.3); for (let x = 0; x < S; x++) { const h = 3 + (rnd() * 2 | 0); for (let y = 0; y < h; y++) p(x, y, "#5f9e3a", 0.2); } });
  const glass = mk((p, g) => { g.fillStyle = "rgba(190,225,238,.35)"; g.fillRect(0, 0, S, S); for (let i = 0; i < S; i++) { p(i, 0, "#dff1f6"); p(i, 15, "#a9cdd8"); p(0, i, "#dff1f6"); p(15, i, "#a9cdd8"); } [[3, 4], [4, 3], [5, 2], [10, 12], [11, 11]].forEach(([x, y]) => p(x, y, "#f4fbfd")); });
  const rail = mk(p => { [1, 5, 9, 13].forEach(y => { fill(p, "#7a5a36", 0.1, 1, y, 15, y + 2); }); for (let y = 0; y < S; y++) { p(3, y, "#b9b9b9"); p(4, y, "#8a8a8a"); p(11, y, "#b9b9b9"); p(12, y, "#8a8a8a"); } });
  const dust = mk(p => { for (let i = 1; i < 15; i++) { p(i, 7, "#d42a1f", 0.2); p(i, 8, "#a3160f", 0.2); p(7, i, "#d42a1f", 0.2); p(8, i, "#a3160f", 0.2); } fill(p, "#ff4a36", 0, 6, 6, 10, 10); });
  const cobble = mk(p => { fill(p, "#7d7d79", 0.25); for (let i = 0; i < 20; i++) p(rnd() * S | 0, rnd() * S | 0, "#5a5a56"); });
  const dispFront = mk(p => { fill(p, "#7d7d79", 0.25); fill(p, "#4a4a46", 0, 4, 4, 12, 12); fill(p, "#1e1e1c", 0, 5, 5, 11, 11); fill(p, "#3a3a37", 0, 7, 7, 9, 9); });
  const frame = (p, col) => { for (let i = 0; i < S; i++) { p(i, 0, col); p(i, 15, col); p(0, i, col); p(15, i, col); } };
  const planks = (base, line) => mk(p => { fill(p, base, 0.12); [3, 7, 11, 15].forEach(y => { for (let x = 0; x < S; x++) p(x, y, line); }); [[5, 0], [12, 4], [2, 8], [9, 12]].forEach(([x, y]) => { for (let k = 0; k < 3; k++) p(x, y + k, line); }); });
  const stoneT = mk(p => { fill(p, "#7f7f7c", 0.16); for (let i = 0; i < 16; i++) p(rnd() * S | 0, rnd() * S | 0, "#6a6a67"); });
  const sand = mk(p => { fill(p, "#dccf9a", 0.1); for (let i = 0; i < 14; i++) p(rnd() * S | 0, rnd() * S | 0, "#c4b47e"); });
  const moss = mk(p => { fill(p, "#5a7a2c", 0.25); for (let i = 0; i < 20; i++) p(rnd() * S | 0, rnd() * S | 0, "#4a6a22"); });
  const oak = planks("#b08a52", "#8a6a3c"), spruce = planks("#6e4f30", "#553a22");
  const compSide = mk(p => { fill(p, "#9a7340", 0.12); frame(p, "#5e4422"); for (let y = 1; y < 15; y++) { p(5, y, "#5e4422"); p(10, y, "#5e4422"); } });
  const compTop = mk(p => { fill(p, "#9a7340", 0.12); frame(p, "#5e4422"); fill(p, "#3e2c18", 0.15, 2, 2, 14, 14); });
  const ctTop = mk(p => { fill(p, "#a77d48", 0.12); frame(p, "#5e4422"); for (let i = 2; i < 14; i++) { p(i, 7, "#5e4422"); p(7, i, "#5e4422"); } });
  const ctSide = mk(p => { fill(p, "#8f6a3c", 0.12); fill(p, "#a77d48", 0.1, 0, 0, 16, 3); fill(p, "#7a7a7a", 0, 3, 6, 6, 12); fill(p, "#9b6a3a", 0, 10, 5, 13, 12); });
  const trap = mk(p => { fill(p, "#6e4f30", 0.12); frame(p, "#45301c"); for (let i = 1; i < 15; i++) p(i, 7, "#45301c"); fill(p, "#2a1d10", 0, 4, 3, 7, 6); fill(p, "#2a1d10", 0, 9, 3, 12, 6); fill(p, "#2a1d10", 0, 4, 10, 7, 13); fill(p, "#2a1d10", 0, 9, 10, 12, 13); });
  const slab = mk(p => { fill(p, "#8c8c88", 0.18); for (let x = 0; x < S; x++) { p(x, 7, "#5e5e5a"); p(x, 15, "#5e5e5a"); } p(7, 3, "#5e5e5a"); p(3, 11, "#5e5e5a"); });
  const kelp = mk(p => { for (let y = 0; y < S; y++) { const x = 7 + ((y >> 2) % 2 ? 1 : 0); p(x, y, "#4f8a2a", 0.15); p(x + 1, y, "#3d6e20", 0.15); if (y % 5 === 2) { p(x - 1, y, "#5d9a32"); p(x - 2, y - 1, "#5d9a32"); p(x + 2, y + 1, "#5d9a32"); p(x + 3, y + 2, "#5d9a32"); } } });
  const farmland = mk(p => { fill(p, "#5a3c22", 0.2); for (let y = 1; y < S; y += 4) for (let x = 0; x < S; x++) p(x, y, "#3f2914"); });
  const carrots = mk(p => { [3, 8, 12].forEach((x, k) => { for (let y = 6; y < 16; y++) p(x + (y % 3 === 0 ? 1 : 0), y, "#4f9a2a", 0.15); p(x - 1, 8 + k, "#62b236"); p(x + 1, 10, "#62b236"); p(x, 15, "#e07a1f"); }); });
  const fence = mk(p => { fill(p, "#b08a52", 0.12, 6, 0, 10, 16); for (let y = 0; y < S; y++) p(6, y, "#8a6a3c"); });
  const campTop = mk(p => { fill(p, "#5a4630", 0.2); fill(p, "#ff9a2a", 0.2, 4, 4, 12, 12); fill(p, "#ffd34a", 0.1, 6, 6, 10, 10); });
  const campSide = mk(p => { fill(p, "#6b5236", 0.15, 0, 8, 16, 16); for (let x = 0; x < S; x++) p(x, 12, "#3e2c18"); fill(p, "#ff9a2a", 0.25, 3, 0, 13, 8); fill(p, "#ffd34a", 0.2, 6, 2, 10, 8); });
  const bedTop = mk(p => { fill(p, "#b3262a", 0.12); fill(p, "#eeeeee", 0.05, 2, 1, 14, 6); frame(p, "#7e1a1d"); });
  const bedSide = mk(p => { fill(p, "#b3262a", 0.12, 0, 0, 16, 9); fill(p, "#8a6a3c", 0.1, 0, 9, 16, 16); });
  const lecTop = mk(p => { fill(p, "#9a7340", 0.12); fill(p, "#e8e2cf", 0.05, 2, 3, 14, 13); for (let y = 3; y < 13; y++) p(7, y, "#8a7a5a"); });
  const lecSide = mk(p => { fill(p, "#9a7340", 0.12); frame(p, "#5e4422"); fill(p, "#5e4422", 0, 6, 2, 10, 14); });
  const hiveFront = mk(p => { fill(p, "#d6a64a", 0.12); [3, 7, 11].forEach(y => { for (let x = 0; x < S; x++) p(x, y, "#a8792a"); }); fill(p, "#3a2a12", 0, 6, 8, 10, 11); });
  const hiveTop = mk(p => { fill(p, "#d6a64a", 0.12); frame(p, "#a8792a"); fill(p, "#c08f3a", 0.1, 4, 4, 12, 12); });
  const poppy = mk(p => { for (let y = 7; y < 16; y++) p(7, y, "#3d7a22"); p(6, 11, "#4f9a2a"); p(8, 12, "#4f9a2a"); fill(p, "#d1271c", 0.1, 5, 2, 10, 7); fill(p, "#2b1a14", 0, 7, 4, 8, 5); });
  // Weihnachtsdorf
  const tglass = (tint, edge, a) => mk((p, g) => { g.fillStyle = tint; g.fillRect(0, 0, S, S); for (let i = 0; i < S; i++) { p(i, 0, edge); p(i, 15, edge); p(0, i, edge); p(15, i, edge); } [[3, 4], [4, 3], [5, 2]].forEach(([x, y]) => p(x, y, "#ffffff")); });
  const wGlass = tglass("rgba(245,248,250,.55)", "#e6edf0"), lbGlass = tglass("rgba(120,180,230,.5)", "#8ec3ea");
  const snowB = mk(p => { fill(p, "#f3f7f8", 0.04); for (let i = 0; i < 14; i++) p(rnd() * S | 0, rnd() * S | 0, "#dfe8ec"); });
  const pIce = mk(p => { fill(p, "#8db4f0", 0.08); for (let i = 0; i < 10; i++) { const x = rnd() * S | 0, y = rnd() * S | 0; p(x, y, "#b9d2f7"); p(x + 1, y, "#b9d2f7"); } });
  const qtz = mk(p => { fill(p, "#ece6dc", 0.04); for (let i = 0; i < 8; i++) p(rnd() * S | 0, rnd() * S | 0, "#d9d1c4"); });
  const ice = mk(p => { fill(p, "#9cc3f5", 0.06); for (let i = 0; i < 5; i++) { const x = rnd() * 12 | 0, y = rnd() * 12 | 0; for (let k = 0; k < 4; k++) p(x + k, y + k, "#d4e6fb"); } });
  const lava = mk(p => { fill(p, "#d9661a", 0.12); for (let i = 0; i < 14; i++) p(rnd() * S | 0, rnd() * S | 0, "#f5b13a"); });
  const furSide = mk(p => { fill(p, "#7d7d79", 0.2); frame(p, "#5a5a56"); });
  const furFront = mk(p => { fill(p, "#7d7d79", 0.2); frame(p, "#5a5a56"); fill(p, "#2a2a2a", 0, 4, 9, 12, 14); fill(p, "#e0782a", 0.2, 5, 11, 11, 13); fill(p, "#5a5a56", 0, 3, 3, 13, 5); });
  const prail = mk(p => { [1, 5, 9, 13].forEach(y => { fill(p, "#5a3d22", 0.1, 1, y, 15, y + 2); }); for (let y = 0; y < S; y++) { p(3, y, "#e8c040"); p(4, y, "#b08a20"); p(11, y, "#e8c040"); p(12, y, "#b08a20"); if (y % 4 === 2) { p(7, y, "#d22"); p(8, y, "#d22"); } } });
  const ladder = mk(p => { for (let y = 0; y < S; y++) { p(2, y, "#8a6a3c"); p(3, y, "#6e5230"); p(12, y, "#8a6a3c"); p(13, y, "#6e5230"); } [2, 6, 10, 14].forEach(y => fill(p, "#9a7a48", 0.1, 2, y, 14, y + 1)); });
  const yGlass = tglass("rgba(250,210,60,.5)", "#e8b820");
  const cakeT = mk(p => { fill(p, "#f4efe8", 0.04); for (let i = 0; i < 6; i++) p(3 + i * 2, 3 + (i % 3) * 4, "#d22"); });
  const cakeS = mk(p => { fill(p, "#b5763a", 0.1); fill(p, "#f4efe8", 0.04, 0, 0, 16, 4); fill(p, "#d9a05a", 0.05, 0, 8, 16, 9); });
  const bellT = mk(p => { fill(p, "#e0b52c", 0.08, 3, 3, 13, 13); fill(p, "#b38a18", 0, 5, 5, 11, 11); });
  const bellS = mk(p => { fill(p, "#e0b52c", 0.08, 4, 2, 12, 13); fill(p, "#e8c040", 0, 3, 12, 13, 14); fill(p, "#5a3d22", 0, 7, 0, 9, 2); });
  const hayT = mk(p => { fill(p, "#c9a227", 0.15); for (let i = 0; i < S; i++) { p(i, 0, "#8a6a12"); p(i, 15, "#8a6a12"); } });
  const hayS = mk(p => { fill(p, "#c9a227", 0.2); [4, 11].forEach(y => fill(p, "#7a3a12", 0, 0, y, 16, y + 1)); });
  const solid = (col, j = 0.08, extra) => mk(p => { fill(p, col, j); if (extra) extra(p); });
  const specks = (col) => p => { for (let i = 0; i < 12; i++) p(rnd() * S | 0, rnd() * S | 0, col); };
  const purpur = solid("#a77ca7", 0.06, p => { for (let i = 0; i < S; i++) { p(i, 0, "#8a5f8a"); p(0, i, "#8a5f8a"); p(i, 8, "#8a5f8a"); p(8, i, "#8a5f8a"); } });
  const lbTerra = solid("#716c89", 0.08), oConc = solid("#e06101", 0.03), yConc = solid("#f0af15", 0.03), gTerra = solid("#4c532a", 0.08);
  const rConc = solid("#8e2121", 0.03), pConc = solid("#d6658f", 0.03), lbConc = solid("#2389c7", 0.03), puConc = solid("#64209c", 0.03), lgConc = solid("#7d7d73", 0.03);
  const ochre = solid("#f5e6a0", 0.05, p => { for (let i = 0; i < S; i++) { p(i, 0, "#d9b75a"); p(0, i, "#d9b75a"); p(i, 15, "#d9b75a"); p(15, i, "#d9b75a"); } });
  const core = solid("#4a4a55", 0.1, specks("#6a6a78"));
  const birch = planks("#d7c185", "#b8a466"), wool = c => solid(c, 0.07);
  const wWool = wool("#e9ecec"), yWool = wool("#f8c527"), rWool = wool("#a12722");
  const logSide = solid("#3b2a17", 0.15, p => { for (let y = 0; y < S; y++) { p(4, y, "#2a1d10"); p(11, y, "#2a1d10"); } });
  const logTop = solid("#6e4f30", 0.08, p => { for (let i = 3; i < 13; i++) { p(i, 3, "#3b2a17"); p(i, 12, "#3b2a17"); p(3, i, "#3b2a17"); p(12, i, "#3b2a17"); } });
  const leaves = mk(p => { fill(p, "#3e5e3a", 0.25); for (let i = 0; i < 26; i++) p(rnd() * S | 0, rnd() * S | 0, "#2c4529"); });
  const gold = solid("#f6d03c", 0.06, p => { for (let i = 0; i < S; i++) { p(i, 0, "#fff0a0"); p(0, i, "#fff0a0"); p(i, 15, "#c9a227"); p(15, i, "#c9a227"); } });
  const lgGlass = tglass("rgba(150,150,150,.5)", "#b0b0b0");
  const shelfT = planks("#6e4f30", "#553a22"), shelfS = mk(p => { fill(p, "#6e4f30", 0.1); for (let x = 0; x < S; x++) { p(x, 0, "#45301c"); p(x, 7, "#45301c"); p(x, 8, "#45301c"); p(x, 15, "#45301c"); } fill(p, "#2a1d10", 0, 1, 1, 15, 7); fill(p, "#2a1d10", 0, 1, 9, 15, 15); });
  const lever = mk(p => { fill(p, "#7d7d79", 0.1, 5, 10, 11, 16); for (let y = 2; y < 11; y++) { p(7, y, "#8a6a3c"); p(8, y, "#6b5230"); } });
  const brick = mk(p => { fill(p, "#9a4f3c", 0.12); for (let y = 0; y < S; y += 4) for (let x = 0; x < S; x++) p(x, y, "#c9c2b8"); for (let y = 0; y < S; y++) { const o = (y >> 2) % 2 ? 4 : 0; p((o) % S, y, "#c9c2b8"); p((o + 8) % S, y, "#c9c2b8"); } });
  const terra = solid("#985e43", 0.06), bTerra = solid("#4d3323", 0.08), wConc = solid("#cfd5d6", 0.03), coalB = solid("#161616", 0.15), oTerra = solid("#a1531f", 0.06);
  const bWool = wool("#141519"), brWool = wool("#724728"), limeW = wool("#70b919"), lbW = wool("#3aafd9"), pkW = wool("#ed8dac");
  const candle = mk(p => { fill(p, "#e8e2cf", 0.05, 6, 6, 10, 16); p(8, 4, "#333"); p(8, 2, "#ffb43a"); p(8, 3, "#ffd34a"); });
  const fl = (c, e) => solid(c, 0.05, p => { for (let i = 0; i < S; i++) { p(i, 0, e); p(0, i, e); p(i, 15, e); p(15, i, e); } });
  const pearl = fl("#f2d6e6", "#c99ab5"), verd = fl("#d6f0c0", "#8cbf6a"), lgC = solid("#9b9b94", 0.03);
  const barrelS = planks("#7a5632", "#5a3d22"), barrelT = solid("#7a5632", 0.08, p => { for (let i = 3; i < 13; i++) { p(i, 3, "#3e2a16"); p(i, 12, "#3e2a16"); p(3, i, "#3e2a16"); p(12, i, "#3e2a16"); } });
  const chis = mk(p => { fill(p, "#a77d48", 0.1); for (let x = 0; x < S; x++) { p(x, 0, "#5e4422"); p(x, 7, "#5e4422"); p(x, 8, "#5e4422"); p(x, 15, "#5e4422"); } [[2, 1], [7, 1], [11, 9], [3, 9]].forEach(([x, y]) => fill(p, ["#7a2a2a", "#2a4a7a", "#2a6a3a", "#6a5a2a"][x % 4], 0.1, x, y, x + 3, y + 6)); });
  const lant = (glow) => mk(p => { fill(p, "#3a3a44", 0.1, 4, 3, 12, 15); fill(p, glow, 0.1, 5, 5, 11, 13); fill(p, "#3a3a44", 0, 6, 1, 10, 3); });
  const lantern = lant("#ffc04a"), soulLantern = lant("#6fe3e8");
  const blocks = {
    "Pearlescent Froglight": { top: pearl, side: pearl },
    "Verdant Froglight": { top: verd, side: verd },
    "Light Gray Concrete": { top: lgC, side: lgC },
    "Red Wool Slab": { top: rWool, side: rWool, half: true },
    "Barrel": { top: barrelT, side: barrelS },
    "Chiseled Bookshelf": { top: barrelT, side: chis, icon: chis },
    "Lantern": { top: lantern, side: lantern, plant: true, icon: lantern },
    "Soul Lantern": { top: soulLantern, side: soulLantern, plant: true, icon: soulLantern },
    "Bricks": { top: brick, side: brick },
    "Terracotta": { top: terra, side: terra },
    "Brown Terracotta": { top: bTerra, side: bTerra },
    "Orange Terracotta": { top: oTerra, side: oTerra },
    "White Concrete": { top: wConc, side: wConc },
    "White Concrete Stairs": { top: wConc, side: wConc },
    "Block of Coal": { top: coalB, side: coalB },
    "Black Wool": { top: bWool, side: bWool },
    "Brown Wool": { top: brWool, side: brWool },
    "Lime Wool": { top: limeW, side: limeW },
    "Light Blue Wool": { top: lbW, side: lbW },
    "Pink Wool": { top: pkW, side: pkW },
    "Spruce Fence": { top: spruce, side: spruce, post: true, icon: spruce },
    "Candle": { top: candle, side: candle, plant: true, icon: candle },
    "Purpur Block": { top: purpur, side: purpur },
    "Light Blue Terracotta": { top: lbTerra, side: lbTerra },
    "Orange Concrete": { top: oConc, side: oConc },
    "Orange Concrete Stairs": { top: oConc, side: oConc },
    "Yellow Concrete": { top: yConc, side: yConc },
    "Yellow Concrete Slab": { top: yConc, side: yConc, half: true },
    "Green Terracotta": { top: gTerra, side: gTerra },
    "Red Concrete": { top: rConc, side: rConc },
    "Pink Concrete": { top: pConc, side: pConc },
    "Pink Concrete Slab": { top: pConc, side: pConc, half: true },
    "Light Blue Concrete": { top: lbConc, side: lbConc },
    "Light Blue Concrete Stairs": { top: lbConc, side: lbConc },
    "Purple Concrete": { top: puConc, side: puConc },
    "Light Gray Concrete Slab": { top: lgConc, side: lgConc, half: true },
    "Ochre Froglight": { top: ochre, side: ochre },
    "Heavy Core": { top: core, side: core, h: 0.5, icon: core },
    "Birch Fence": { top: birch, side: birch, post: true, icon: birch },
    "Birch Planks": { top: birch, side: birch },
    "White Wool": { top: wWool, side: wWool },
    "Yellow Wool": { top: yWool, side: yWool },
    "Red Wool": { top: rWool, side: rWool },
    "White Carpet": { top: wWool, side: wWool, flat: true },
    "Red Carpet": { top: rWool, side: rWool, flat: true },
    "Yellow Carpet": { top: yWool, side: yWool, flat: true },
    "Spruce Log": { top: logTop, side: logSide },
    "Spruce Leaves": { top: leaves, side: leaves },
    "Block of Gold": { top: gold, side: gold },
    "Light Gray Stained Glass": { top: lgGlass, side: lgGlass, alpha: 0.85 },
    "Spruce Shelf": { top: shelfT, side: shelfS, icon: shelfS },
    "Lever": { top: lever, side: lever, plant: true, icon: lever },
    "White Stained Glass": { top: wGlass, side: wGlass, alpha: 0.85 },
    "Light Blue Stained Glass": { top: lbGlass, side: lbGlass, alpha: 0.85 },
    "Snow Block": { top: snowB, side: snowB },
    "Packed Ice": { top: pIce, side: pIce },
    "Block of Quartz": { top: qtz, side: qtz },
    "Spruce Planks": { top: spruce, side: spruce },
    "Oak Planks": { top: oak, side: oak },
    "Stone": { top: stoneT, side: stoneT },
    "Sand": { top: sand, side: sand },
    "Moss Block": { top: moss, side: moss },
    "Composter": { top: compTop, side: compSide },
    "Crafting Table": { top: ctTop, side: ctSide, icon: ctTop },
    "Spruce Trapdoor": { top: trap, side: trap, flat: true },
    "Stone Brick Slab": { top: slab, side: slab, half: true },
    "Kelp": { top: kelp, side: kelp, plant: true, icon: kelp },
    "Farmland": { top: farmland, side: dirt, h: 0.94 },
    "Carrots": { top: carrots, side: carrots, plant: true, icon: carrots },
    "Oak Fence": { top: fence, side: fence, post: true, icon: fence },
    "Campfire": { top: campTop, side: campSide, half: true, icon: campSide },
    "Red Bed": { top: bedTop, side: bedSide, h: 0.56, icon: bedTop },
    "Lectern": { top: lecTop, side: lecSide },
    "Beehive": { top: hiveTop, side: hiveFront, icon: hiveFront },
    "Poppy": { top: poppy, side: poppy, plant: true, icon: poppy },
    "Grass Block": { top: grassTop, side: grassSide },
    "Glass": { top: glass, side: glass },
    "Rail": { top: rail, side: rail, flat: true },
    "Redstone Dust": { top: dust, side: dust, flat: true },
    "Dispenser": { top: cobble, side: cobble, front: dispFront, back: cobble, icon: dispFront },
    "Stone Bricks": { top: stone, side: stone },
    "Powered Rail": { top: prail, side: prail, flat: true },
    "Ladder": { top: ladder, side: ladder, icon: ladder },
    "Yellow Stained Glass": { top: yGlass, side: yGlass, alpha: 0.85 },
    "Spruce Stairs": { top: spruce, side: spruce },
    "Stone Brick Stairs": { top: stone, side: stone },
    "Cake": { top: cakeT, side: cakeS, h: 0.5, icon: cakeS },
    "Bell": { top: bellT, side: bellS, plant: true, icon: bellS },
    "Hay Bale": { top: hayT, side: hayS },
    "Black Carpet": { top: bWool, side: bWool, flat: true },
    "Blue Wool": { top: solid("#35399d", 0.1), side: solid("#35399d", 0.1) },
    "Red Stained Glass": { top: tglass("rgba(200,40,40,.5)", "#a82020"), side: tglass("rgba(200,40,40,.5)", "#a82020"), alpha: 0.85 },
    "Ice": { top: ice, side: ice, alpha: 0.85 },
    "Lava": { top: lava, side: lava },
    "Cobblestone": { top: cobble, side: cobble },
    "Furnace": { top: furSide, side: furSide, front: furFront, back: furSide, icon: furFront },
    "Spruce Slab": { top: spruce, side: spruce, half: true },
    "Dirt": { top: dirt, side: dirt },
    "Mud": { top: mud, side: mud },
    "Water": { top: water, side: water, alpha: 0.65 },
    "Hopper": { top: hopTop, side: hopSide },
    "Chest": { top: chestTop, side: chestSide },
    "Sugar Cane": { top: caneTop, side: caneSide, plant: true, icon: caneSide },
    "Piston": { top: pisSide, side: pisSide, front: pisFront, back: pisBack, icon: pisSide, rotIcon: true },
    "Observer": { top: obsSide, side: obsSide, front: obsFront, back: obsBack, icon: obsFront }
  };
  const urls = new Map();
  const url = c => { if (!urls.has(c)) urls.set(c, c.toDataURL()); return urls.get(c); };
  return { blocks, url, size: S };
})();
