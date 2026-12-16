/* Grober Dorfplan des Weihnachtsdorfs als animierte SVG-Karte. Nicht maßstäblich, nur eine Idee.
   Lage laut Planung: Markt in der Mitte, Hafen im Osten, Kirche erhöht an Land. */
window.DORFPLAN = (() => {
  const H = (x, y, w, h, roof, wall, label, href, d, lx = 0, ly = 0) => {
    const r = `<polygon points="${x - 3},${y} ${x + w / 2},${y - h * 0.75} ${x + w + 3},${y}" fill="${roof}"/>`;
    const body = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}" rx="1.5"/><rect x="${x + w / 2 - 3}" y="${y + h - 9}" width="6" height="9" fill="#5a3d22"/>`;
    const snow = `<polyline points="${x - 3},${y} ${x + w / 2},${y - h * 0.75} ${x + w + 3},${y}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/>`;
    const t = `<text x="${x + w / 2 + lx}" y="${y + h + 15 + ly}" class="dl">${label}</text>`;
    const g = `<g class="pop" style="animation-delay:${d}s;transform-origin:${x + w / 2}px ${y + h}px">${r}${snow}${body}${t}</g>`;
    return href ? `<a href="${href}">${g}</a>` : g;
  };
  function svg(){
    const flakes = Array.from({ length: 40 }, (_, i) => `<circle class="fl" cx="${(i * 97) % 800}" cy="-10" r="${1 + (i % 3) * 0.7}" style="animation-delay:${(i * 0.37) % 6}s;animation-duration:${5 + (i % 5)}s"/>`).join("");
    return `<svg viewBox="0 0 800 460" class="dorfsvg" role="img" aria-label="Grober Dorfplan: Markt in der Mitte, Hafen im Osten, Kirche erhöht im Nordwesten">
      <defs><radialGradient id="dpH" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#dfe8e1"/><stop offset="1" stop-color="#eef3f6"/></radialGradient></defs>
      <rect width="800" height="460" fill="#eef3f6"/>
      <path d="M610 0 C590 90 640 160 600 230 C570 300 630 380 600 460 L800 460 L800 0Z" fill="#a9cbe8"/>
      <g fill="#dcebf7" opacity=".9"><ellipse cx="700" cy="60" rx="22" ry="8"/><ellipse cx="740" cy="380" rx="30" ry="9"/><ellipse cx="660" cy="420" rx="16" ry="6"/></g>
      <text x="720" y="30" class="dl sea">Frozen Ocean</text>
      <ellipse cx="190" cy="120" rx="120" ry="70" fill="url(#dpH)"/><ellipse cx="190" cy="120" rx="80" ry="45" fill="none" stroke="#c9d6cc" stroke-dasharray="4 4"/>
      <g class="trees">${[[40, 60], [110, 420], [560, 440], [30, 160], [520, 30], [330, 40]].map(([x, y]) => `<polygon points="${x},${y - 22} ${x - 10},${y} ${x + 10},${y}" fill="#2f5d3a"/><polygon points="${x},${y - 22} ${x - 6},${y - 10} ${x + 6},${y - 10}" fill="#fff" opacity=".8"/>`).join("")}</g>
      <path class="road" d="M0 250 C120 250 200 240 300 235 C360 232 400 232 460 236 C540 240 580 240 620 238"/>
      <path class="road" d="M380 235 C370 190 300 150 230 130"/>
      <path class="road" d="M400 235 C420 300 440 340 470 380"/>
      <g class="pop" style="animation-delay:.2s;transform-origin:385px 230px">
        <ellipse cx="385" cy="232" rx="88" ry="52" fill="#d8d2c4"/>
        <ellipse cx="385" cy="232" rx="78" ry="44" fill="#cfe6f7" stroke="#9cc3e6" stroke-width="2"/>
        <g class="skate"><circle r="2.6" fill="#c0392b"><animateMotion dur="5s" repeatCount="indefinite" path="M430 232 a40 26 0 1 1 -0.1 0"/></circle><circle r="2.6" fill="#2a7fb8"><animateMotion dur="7s" repeatCount="indefinite" path="M392 250 a26 16 0 1 0 0.1 0"/></circle></g>
        <ellipse cx="372" cy="230" rx="24" ry="12" fill="#f4f7f9" stroke="#c9d6cc"/>
        <rect x="300" y="236" width="50" height="8" rx="2" fill="#7a5a36" transform="rotate(-6 325 240)"/><rect x="395" y="228" width="68" height="8" rx="2" fill="#7a5a36" transform="rotate(4 429 232)"/>
        <polygon points="372,185 352,232 392,232" fill="#2f5d3a"/><polygon points="372,198 357,222 387,222" fill="#3b7a48"/>
        <g class="tw"><circle cx="365" cy="212" r="2.4" fill="#e8c040"/><circle cx="378" cy="220" r="2.4" fill="#c0392b"/><circle cx="370" cy="226" r="2.4" fill="#2a7fb8"/></g>
        <polygon class="star" points="372,176 375,183 382,183 376,187 378,194 372,190 366,194 368,187 362,183 369,183" fill="#f2c230"/>
        ${[[310, 176, "#c0392b"], [430, 172, "#2e7d32"], [462, 262, "#c0392b"], [318, 286, "#2e7d32"]].map(([x, y, c]) => `<a href="#xmas-deko"><rect x="${x}" y="${y}" width="16" height="9" fill="#fff"/><rect x="${x}" y="${y - 5}" width="16" height="5" fill="${c}"/></a>`).join("")}
        <text x="385" y="162" class="dl big">Marktplatz am Eisteich</text></g>
      ${H(160, 95, 36, 26, "#6b7280", "#a3a3a0", "Kirche (erhöht)", "#deko-kirche", 0.5)}
      <g class="pop" style="animation-delay:.55s;transform-origin:204px 121px"><rect x="198" y="70" width="12" height="50" fill="#8f8f8b"/><polygon points="196,70 204,48 212,70" fill="#6e4f30"/><circle cx="204" cy="45" r="2.5" fill="#f2c230"/></g>
      ${H(472, 196, 56, 30, "#8e2121", "#b0563e", "Spielzeugfabrik + Toy Shop", "#deko-toyshop", 0.8)}
      ${H(60, 190, 20, 16, "#4a3422", "#e6dccb", "", "#deko-wohn-klein", 1.05)}${H(88, 186, 26, 20, "#4a3422", "#e6dccb", "Wohnhäuser", "#deko-wohn-mittel", 1.1, 2)}${H(122, 190, 30, 22, "#4a3422", "#e6dccb", "", "#deko-wohn-gross", 1.15)}
      ${H(440, 92, 26, 20, "#4a2a1a", "#b0703e", "Lebkuchenhaus", "#deko-lebkuchen-haus", 1.25)}
      ${H(282, 262, 30, 24, "#6e4f30", "#e3c9a0", "Bäckerei", "#deko-baeckerei", 1.0)}
      ${H(418, 300, 40, 26, "#5a3d22", "#b9a07a", "Taverne mit Turm", "#deko-taverne", 1.2)}
      ${H(240, 330, 30, 22, "#3a3a3a", "#8f8f8b", "Schmiede", "#deko-schmiede", 1.35)}
      ${H(520, 92, 22, 36, "#6e4f30", "#9a6a4a", "", null, 1.5)}${H(546, 92, 22, 36, "#6e4f30", "#9a6a4a", "Speicher", "#deko-speicher", 1.55, -12)}
      ${H(548, 330, 28, 20, "#2a5a7a", "#c9b38a", "Fischerhaus", "#deko-fischerei", 1.7)}
      <a href="#deko-steg"><g class="pop" style="animation-delay:1.9s;transform-origin:620px 240px">${[[600, 190, 70], [600, 238, 90], [600, 286, 60]].map(([x, y, l]) => `<rect x="${x}" y="${y}" width="${l}" height="7" fill="#6e4f30"/>${Array.from({ length: Math.floor(l / 18) }, (_, k) => `<rect x="${x + 8 + k * 18}" y="${y + 7}" width="3" height="6" fill="#553a22"/>`).join("")}`).join("")}<text x="640" y="315" class="dl">Hafen mit Stegen</text></g></a>
      <g class="pop" style="animation-delay:2.1s;transform-origin:720px 250px"><g class="bob"><path d="M690 255 L750 255 L740 270 L700 270Z" fill="#6e4f30"/><rect x="718" y="205" width="3" height="50" fill="#553a22"/><polygon points="721,208 745,240 721,240" fill="#f4f1ea"/><polygon points="718,212 698,240 718,240" fill="#e8e2cf"/></g><text x="720" y="290" class="dl">festgefrorenes Segelschiff</text></g>
      <a href="#deko-leuchtturm"><g class="pop" style="animation-delay:2.3s;transform-origin:735px 110px"><polygon points="728,120 742,120 739,75 731,75" fill="#f4f1ea" stroke="#c0392b" stroke-width="3" stroke-dasharray="6 6"/><rect x="729" y="66" width="12" height="9" fill="#f2c230"/><polygon class="beam" points="735,70 800,50 800,90" fill="#f2c230" opacity=".35" style="transform-origin:735px 70px"/><text x="735" y="136" class="dl">Leuchtturm</text></g></a>
      <a href="#xmas-santa"><g class="pop" style="animation-delay:2.5s;transform-origin:110px 360px"><path d="M70 380 A40 34 0 0 1 150 380Z" fill="#b9d8f0" stroke="#5a6a8a" stroke-width="2"/><path d="M84 356 A40 34 0 0 1 136 356" fill="none" stroke="#fff" stroke-width="5"/><text x="110" y="398" class="dl">Weihnachtsmann-Kuppel (Ort offen)</text></g></a>
      <a href="#deko-rennbahn"><g class="pop" style="animation-delay:2.7s;transform-origin:280px 415px"><path id="dpRace" d="M215 400 C230 380 300 385 330 395 C355 404 350 435 320 438 C290 441 280 420 255 428 C230 436 200 420 215 400Z" fill="none" stroke="#9cc6f2" stroke-width="9" stroke-linejoin="round"/><path d="M215 400 C230 380 300 385 330 395 C355 404 350 435 320 438 C290 441 280 420 255 428 C230 436 200 420 215 400Z" fill="none" stroke="#c0392b" stroke-width="1.2" stroke-dasharray="4 4"/>${[["#c0392b", 4], ["#2a7fb8", 4.6], ["#2e7d32", 5.3]].map(([c, t]) => `<circle r="3" fill="${c}"><animateMotion dur="${t}s" repeatCount="indefinite"><mpath href="#dpRace"/></animateMotion></circle>`).join("")}<text x="282" y="456" class="dl">Ice-Racing-Strecke</text></g></a>
      <a href="#deko-achterbahn"><g class="pop" style="animation-delay:2.9s;transform-origin:95px 300px"><path id="dpCoaster" d="M45 300 L60 270 L80 270 L100 315 L120 300 L135 285 L150 312" fill="none" stroke="#c0392b" stroke-width="3" stroke-linejoin="round"/>${[60, 80, 100, 120, 135].map(x => `<line x1="${x}" y1="${x === 100 ? 315 : x === 135 ? 285 : x === 120 ? 300 : 270}" x2="${x}" y2="322" stroke="#6e4f30" stroke-width="1.5"/>`).join("")}<rect r="0" width="7" height="5" fill="#f2c230"><animateMotion dur="4s" repeatCount="indefinite" rotate="auto"><mpath href="#dpCoaster"/></animateMotion></rect><text x="98" y="262" class="dl">Achterbahn</text></g></a>
      <g class="snowfx">${flakes}</g>
      <g class="compass"><circle cx="40" cy="420" r="16" fill="#fff" opacity=".8"/><path d="M40 406 L35 420 L40 416 L45 420Z" fill="#c0392b"/><text x="40" y="432" class="dl">N</text></g>
    </svg>`;
  }
  return { svg };
})();
