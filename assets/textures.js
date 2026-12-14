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
  const blocks = {
    "Grass Block": { top: grassTop, side: grassSide },
    "Glass": { top: glass, side: glass },
    "Rail": { top: rail, side: rail, flat: true },
    "Redstone Dust": { top: dust, side: dust, flat: true },
    "Dispenser": { top: cobble, side: cobble, front: dispFront, back: cobble, icon: dispFront },
    "Stone Bricks": { top: stone, side: stone },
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
