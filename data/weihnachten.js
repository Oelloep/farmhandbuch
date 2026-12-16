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
    { id: "xmas-kuppel", th: "kuppel", name: "Kuppel-Generator", kurz: "Kuppel, Kugel, Schneekugel, Kreis oder Turm: Durchmesser eingeben, Schichtplan und Materialliste bekommen.", status: "fertig", icon: "Light Blue Stained Glass" },
    { id: "", name: "Dach-Generator", kurz: "Steile Satteldächer mit Stairs und Slabs, passend zu euren hohen Dächern.", status: "kommt", icon: "Spruce Planks" },
    { id: "", name: "Materialrechner", kurz: "Stacks, Shulker Boxes und Rohstoffe für ganze Projekte.", status: "kommt", icon: "Chest" }
  ],
  bereiche: [
    { id: "xmas-deko", th: "deko:schneemann", name: "Deko-Baupläne", kurz: "Schneemann, Rentier, Schlitten, Lebkuchenhaus, Kamin und Tannenbaum mit wählbarer Höhe.", status: "fertig, ungetestet" },
    
    { name: "Dorfhäuser", kurz: "Diagonalhaus, Bäckerei, Toy Shop, Taverne: Schicht für Schicht.", status: "kommt" },
    
    
    
  ],
  tipps: [
    { kategorie: "Schnee und Eis", eintraege: [
      { titel: "Licht schmilzt Schnee und Eis", text: "Hat ein Block direkt neben einer Schneeschicht (Snow) oder Ice ein Blocklicht von 12 oder mehr, schmilzt sie. Sonnenlicht zählt nicht. Lantern und Torches deshalb nicht direkt an Schnee oder Eis setzen.", quelle: { text: "Minecraft Wiki: Ice", url: "https://minecraft.wiki/w/Ice" } },
      { titel: "Diese Lichter sind sicher", text: "Soul Lantern (Licht 10) schmilzt nichts. Candles geben 3 Licht pro Kerze, also höchstens 3 auf einem Block. Sea Pickles leuchten nur unter Wasser.", quelle: { text: "Minecraft Wiki: Soul Lantern", url: "https://minecraft.wiki/w/Soul_Lantern" } },
      { titel: "Was nie schmilzt", text: "Snow Block und Packed Ice schmelzen nicht, auch nicht neben Lanterns. Ideal für Dächer, Schneehauben und die Eisbahn.", quelle: { text: "Minecraft Wiki: Snow Block", url: "https://minecraft.wiki/w/Snow_Block" } },
      { titel: "Eisbahn aus Packed Ice", text: "Ice ohne Silk Touch abgebaut wird zu Wasser, wenn darunter ein Block ist. 9 Ice ergeben 1 Packed Ice. Achtung: In 26.3 kann man auf Packed Ice noch keine Schneeschicht setzen, das geht erst ab 26.4.", quelle: { text: "Minecraft Wiki: Snow", url: "https://minecraft.wiki/w/Snow" } },
      { titel: "Echter Schneemann", text: "Snow Golem: 2 Snow Blocks übereinander, Carved Pumpkin zuletzt drauf. Er zieht eine Schneespur, wirft Schneebälle und nimmt im Regen Schaden. Mit Shears nimmt man ihm den Kürbis ab.", quelle: { text: "Minecraft Wiki: Snow Golem", url: "https://minecraft.wiki/w/Snow_Golem" } }
    ] },
    { kategorie: "Licht und Deko", eintraege: [
      { titel: "Laternen an Ketten", text: "Eine Lantern unter eine Chain gehängt sieht wie ein Stück aus. Gut für Marktstände und die Kirche, aber nicht über Eis.", quelle: { text: "Minecraft Wiki: Lantern", url: "https://minecraft.wiki/w/Lantern" } },
      { titel: "Kamin mit Campfire", text: "Campfire-Feuer breitet sich nie aus. Wer drauftritt, nimmt Schaden. Der Rauch steigt etwa 10 Blöcke, mit Hay Bale darunter etwa 24, gut für einen rauchenden Schornstein.", quelle: { text: "Minecraft Wiki: Campfire", url: "https://minecraft.wiki/w/Campfire" } },
      { titel: "Tannen, die bleiben", text: "Selbst gesetzte Leaves verrotten nie, auch ohne Stamm. Deko-Tannen kann man also frei formen.", quelle: { text: "Minecraft Wiki: Leaves", url: "https://minecraft.wiki/w/Leaves" } },
      { titel: "Weihnachtsfarben", text: "Rot, Weiß, Gold und Tannengrün, dazu warmes Licht. Pro Haus ein Akzent reicht: rote Fensterläden oder goldene Laternen, nicht beides." },
      { titel: "Schnee auf Dächern", text: "Snow Blocks oder White Concrete Stairs auf die Dachkante, unregelmäßig verteilt. Sieht nach Schneelast aus, schmilzt nie." }
    ] },
    { kategorie: "Neu in 26.3", eintraege: [
      { titel: "Concrete Stairs und Slabs", text: "Jede Concrete-Farbe hat jetzt Stairs und Slabs, auch im Stonecutter. Perfekt für Zuckerguss-Dächer (White) und bunte Lebkuchenhäuser.", quelle: { text: "Patch-Notes 26.3 (patchbot)", url: "https://patchbot.io/games/minecraft/articles/1436-java-edition-263" } },
      { titel: "Wool Stairs und Slabs", text: "Auch Wool hat jetzt Stairs und Slabs in allen Farben. Gut für Weihnachtsmann-Mütze, Schals und weiche Dachkanten.", quelle: { text: "Patch-Notes 26.3 (patchbot)", url: "https://patchbot.io/games/minecraft/articles/1436-java-edition-263" } },
      { titel: "Cushions zum Sitzen", text: "Aus 3 Wool Slabs einer Farbe. Man kann darauf sitzen, sie haben keine Kollision und liegen auf jeder flachen Fläche. Ideal als Hocker für die Elfen.", quelle: { text: "Patch-Notes 26.3 (patchbot)", url: "https://patchbot.io/games/minecraft/articles/1436-java-edition-263" } }
    ] }
  ],
  bauten: []
};
