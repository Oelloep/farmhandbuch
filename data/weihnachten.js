/* WEIHNACHTSDORF. Hier pflegt ihr Inhalte des Reiters Weihnachtsdorf. Aufbau siehe README.md.
   bauten: Baupläne im selben Format wie die Farmen (legende, ebenen, schritte). Erscheinen unter #bau-<id>.
   Alles ungetestet, bis es im Spiel gebaut wurde (geprueft: false). Stand 16.12.2026, Java 26.3. */
window.XMAS_DATA = {
  intro: "Alles fürs Weihnachtsdorf: Werkzeuge zum Planen, Baupläne Schicht für Schicht und Deko-Ideen. Einfach gehalten, mit Bildern statt langen Texten.",
  steckbrief: [
    { k: "Lage", v: "Frozen Ocean, Snowy Taiga und Taiga, ca. 15 bis 20 min per Boot von der Base" },
    { k: "Mitte", v: "Markt, großer Tannenbaum, Eisbahn" },
    { k: "Stil", v: "Kompakt und verwinkelt, 2 bis 3 Geschosse, sehr hohe Dächer, Wände 2 Blöcke dick" },
    { k: "Palette", v: "Spruce und Stone Bricks, Akzente nach Haus" },
    { k: "Geplant", v: "Hafen mit Stegen, Kirche erhöht, Taverne mit Durchgang, Bäckerei, Toy Shop, Schmiede, Fischerei, festgefrorenes Segelschiff" },
    { k: "Großprojekt", v: "Weihnachtsmann-Kuppel, angelehnt an „Weihnachtsmann & Co. KG“" }
  ],
  projekte: [
    { id: "xmas-santa", name: "Weihnachtsmann-Kuppel", kurz: "Großprojekt nach „Weihnachtsmann & Co. KG“: Glaskuppel mit Rahmenmuster und Schneehaube, drinnen Spielzeugmaschine, Computer, Werkbank, Packstation, Tannen und Sternwaage.", status: "Schichtplan fertig, ungetestet", icon: "Light Blue Terracotta" }
  ],
  werkzeuge: [
    { id: "xmas-kuppel", name: "Kuppel-Generator", kurz: "Kuppel, Kugel, Schneekugel, Kreis oder Turm: Durchmesser eingeben, Schichtplan und Materialliste bekommen.", status: "fertig", icon: "Light Blue Stained Glass" },
    { id: "", name: "Dach-Generator", kurz: "Steile Satteldächer mit Stairs und Slabs, passend zu euren hohen Dächern.", status: "kommt", icon: "Spruce Planks" },
    { id: "", name: "Materialrechner", kurz: "Stacks, Shulker Boxes und Rohstoffe für ganze Projekte.", status: "kommt", icon: "Chest" }
  ],
  bereiche: [
    
    { name: "Dorfhäuser", kurz: "Diagonalhaus, Bäckerei, Toy Shop, Taverne: Schicht für Schicht.", status: "kommt" },
    { name: "Tannenbäume", kurz: "Drei Größen, von 9 bis 30 Blöcke hoch, mit Lichtern.", status: "kommt" },
    { name: "Deko", kurz: "Schlitten, Rentiere, Schneemänner, Geschenke, Lebkuchenhaus, Kamine, Lichterketten.", status: "kommt" },
    { name: "Tipps und Tricks", kurz: "Schnee und Eis, Licht ohne Schmelzen, neue Blöcke aus 26.3.", status: "kommt" }
  ],
  bauten: []
};
