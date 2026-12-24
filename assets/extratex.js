/* Zusätzliche einfache Pixeltexturen (eigene Farbflächen mit Muster) für Blöcke ohne eigene Zeichnung.
   Läuft nach textures.js. Farben sind geschätzte Mittelwerte, keine Original-Spieldateien. */
(() => {
  const T = window.TEX.blocks;
  const C = {
    "Dark Oak Log": ["#3c2f1a", "log"], "Stripped Spruce Log": ["#745a36", "log"], "Dark Oak Planks": ["#432b14", "planks"], "Dark Oak Stairs": ["#4a3018", "planks"],
    "Polished Diorite Stairs": ["#dfe0e2", "snow"], "Cracked Stone Bricks": ["#767676", "crack"], "Mossy Stone Bricks": ["#737a68", "bricks"], "Andesite": ["#888888", "noise"],
    "Polished Andesite": ["#848786", "plain"], "Calcite": ["#e4e5e0", "plain"], "Smooth Stone": ["#a3a3a3", "plain"], "Smooth Stone Slab": ["#a3a3a3", "plain"],
    "Black Concrete": ["#14161b", "plain"], "Gray Concrete": ["#3b3e43", "plain"], "Lime Concrete": ["#5ea918", "plain"], "Green Concrete": ["#495b24", "plain"], "Blue Concrete": ["#2d2f8f", "plain"],
    "Blue Ice": ["#74a8fd", "ice"], "Granite": ["#9a6a55", "noise"], "Iron Bars": ["#9a9d9f", "bars"], "Anvil": ["#4a4a4a", "plain"], "Loom": ["#8e6d4a", "planks"], "Stonecutter": ["#7a7a7a", "noise"],
    "Block of Iron": ["#d8d8d8", "plain"], "Block of Redstone": ["#a81c0c", "noise"], "Redstone Lamp": ["#c27a3a", "lamp"], "Red Terracotta": ["#8f3d2e", "noise"],
    "White Terracotta": ["#d1b2a1", "noise"], "Brick Stairs": ["#966253", "bricks"], "Cobblestone Stairs": ["#7a7a7a", "noise"], "Green Wool": ["#546d1b", "noise"],
    "Stone Button": ["#8a8a8a", "plain"], "Brown Concrete": ["#603b1f", "plain"], "Cyan Concrete": ["#157788", "plain"], "Purple Wool": ["#7a2aad", "noise"],
    "Oak Boat": ["#a2834f", "planks"], "Mangrove Stairs": ["#7a3a33", "planks"], "Mangrove Planks": ["#763631", "planks"], "Smoker": ["#5a5450", "noise"], "Cauldron": ["#3c3c3c", "plain"], "Cyan Terracotta": ["#565b5b", "noise"], "Stripped Dark Oak Log": ["#5a4128", "log"], "Coarse Dirt": ["#77553b", "noise"], "Dark Oak Fence": ["#3f2a14", "planks"], "Dark Oak Slab": ["#432b14", "planks"], "Light Blue Terracotta": ["#716c89", "noise"], "Glowstone": ["#d9b35a", "lamp"], "Detector Rail": ["#8a6a50", "plain"], "Smooth Quartz": ["#ece6df", "plain"], "Quartz Stairs": ["#ece6df", "plain"],
    // Kirche
    "Chiseled Stone Bricks": ["#8a8a88", "ring"], "Polished Diorite": ["#c0c1c3", "plain"], "Tuff Bricks": ["#62675f", "bricks"], "Polished Deepslate": ["#48484a", "plain"], "Deepslate Tiles": ["#37373a", "bricks"],
    "Deepslate Tile Slab": ["#37373a", "bricks"], "Deepslate Brick Stairs": ["#474749", "bricks"], "Stone Brick Wall": ["#7b7b7a", "bricks"], "Cobblestone Wall": ["#7a7a7a", "noise"],
    "Dark Oak Door": ["#4a3018", "tuer"], "Iron Chain": ["#3a4150", "bars"], "Lightning Rod": ["#c26b4c", "plain"], "Chiseled Quartz Block": ["#e8e2d8", "ring"], "Gravel": ["#847f7e", "noise"],
    "Blue Stained Glass": ["#3444c0", "glas"], "Green Stained Glass": ["#4f7a2c", "glas"], "Lime Stained Glass": ["#7fc832", "glas"], "Orange Stained Glass": ["#e08030", "glas"],
    "Purple Stained Glass": ["#7a3db8", "glas"], "Magenta Stained Glass": ["#c050d8", "glas"],
    // Innenräume (Fabrikhalle, Geschenk-Shop, Kuppel)
    "Polished Blackstone Slab": ["#35313a", "band"], "Polished Blackstone Bricks": ["#302c33", "bricks"], "Waxed Block of Copper": ["#c06b4f", "plain"], "Waxed Cut Copper": ["#bf6a50", "cut"],
    "Waxed Copper Bulb": ["#e0a05a", "lamp"], "Copper Chest": ["#b5654b", "ring"], "Smithing Table": ["#3a3b48", "plain"], "Cartography Table": ["#6b5138", "planks"], "Fletching Table": ["#c9b482", "planks"],
    "Dark Oak Trapdoor": ["#4b3016", "tuer"], "Sticky Piston": ["#7f9a55", "ring"], "Red Wool Stairs": ["#a12722", "noise"], "Brown Wool Stairs": ["#724728", "noise"], "Green Carpet": ["#546d1b", "noise"], "Green Wool Slab": ["#546d1b", "noise"],
    "Bookshelf": ["#8a6a3e", "bricks"], "Spruce Door": ["#6b4f2f", "tuer"], "Birch Slab": ["#c0af79", "planks"], "Birch Stairs": ["#c0af79", "planks"], "Spruce Fence Gate": ["#6b4f2f", "bars"]
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  Object.entries(C).forEach(([k, [h, pat]], i) => {
    if (T[k]) return;
    const c = document.createElement("canvas"); c.width = c.height = 16; const g = c.getContext("2d"), [r, gg, b] = rgb(h);
    let s = i * 977 + 13; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const px = (x, y, f) => { g.fillStyle = `rgb(${Math.min(255, r * f) | 0},${Math.min(255, gg * f) | 0},${Math.min(255, b * f) | 0})`; g.fillRect(x, y, 1, 1); };
    if (pat === "bars") { g.fillStyle = h; [1, 5, 9, 13].forEach(x => g.fillRect(x, 0, 2, 16)); g.fillRect(0, 0, 16, 1); g.fillRect(0, 15, 16, 1); }
    else for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) px(x, y, 1 + (rnd() - 0.5) * (pat === "plain" ? 0.06 : pat === "noise" ? 0.25 : 0.14));
    g.fillStyle = "rgba(0,0,0,.24)";
    if (pat === "planks") [3, 7, 11, 15].forEach(y => g.fillRect(0, y, 16, 1));
    if (pat === "log") [2, 6, 10, 13].forEach(x => g.fillRect(x, 0, 1, 16));
    if (pat === "bricks" || pat === "crack") { [3, 7, 11, 15].forEach(y => g.fillRect(0, y, 16, 1)); [[3, 0], [11, 4], [3, 8], [11, 12]].forEach(([x, y]) => g.fillRect(x, y, 1, 4)); }
    if (pat === "crack") { [[5, 1], [6, 2], [6, 3], [9, 9], [10, 10], [10, 11]].forEach(([x, y]) => g.fillRect(x, y, 1, 1)); }
    if (pat === "snow") { g.fillStyle = "rgba(120,140,170,.18)"; g.fillRect(0, 12, 16, 4); }
    if (pat === "ice") { g.fillStyle = "rgba(255,255,255,.35)"; [[2, 3], [3, 2], [4, 1], [9, 12], [10, 11], [11, 10]].forEach(([x, y]) => g.fillRect(x, y, 2, 1)); }
    if (pat === "lamp") { g.fillStyle = "#5a3a1e"; for (let k = 0; k < 16; k++) { g.fillRect(k, 0, 1, 1); g.fillRect(0, k, 1, 1); g.fillRect(k, 15, 1, 1); g.fillRect(15, k, 1, 1); } g.fillRect(7, 2, 2, 12); g.fillRect(2, 7, 12, 2); }
    if (pat === "cut") { [7, 15].forEach(q => { g.fillRect(0, q, 16, 1); g.fillRect(q, 0, 1, 16); }); }
    if (pat === "band") { [3, 7, 11, 15].forEach(x => g.fillRect(x, 0, 1, 16)); }
    if (pat === "ring") { [2, 5].forEach(a => { g.fillRect(a, a, 16 - 2 * a, 1); g.fillRect(a, 15 - a, 16 - 2 * a, 1); g.fillRect(a, a, 1, 16 - 2 * a); g.fillRect(15 - a, a, 1, 16 - 2 * a); }); }
    if (pat === "tuer") { [0, 7, 15].forEach(x => g.fillRect(x, 0, 1, 16)); g.fillRect(0, 4, 16, 1); g.fillRect(0, 11, 16, 1); g.fillStyle = "#c9c9c9"; g.fillRect(12, 8, 2, 1); }
    if (pat === "glas") { for (let q = 0; q < 16; q++) { g.fillRect(q, 0, 1, 1); g.fillRect(q, 15, 1, 1); g.fillRect(0, q, 1, 1); g.fillRect(15, q, 1, 1); } g.fillStyle = "rgba(255,255,255,.6)"; [[3, 4], [4, 3], [5, 2]].forEach(([x, y]) => g.fillRect(x, y, 1, 1)); }
    T[k] = pat === "bars" ? { top: c, side: c, alpha: 0.9 } : pat === "glas" ? { top: c, side: c, alpha: 0.88 } : { top: c, side: c };
    if (/(Fence|Wall|Chain|Rod)$/.test(k)) T[k].post = true;      // schmal zeichnen
    if (/Slab$/.test(k)) T[k].half = true;
    if (/Carpet$/.test(k)) T[k].flat = true;
  });
})();
