/* TIPPS. Kategorien und Einträge frei erweiterbar.
   Mechanik-Tipps mit quelle (Link). Gestaltungstipps sind Geschmack, keine Quelle nötig. */
window.TIPPS = [
  {
    kategorie: "Bauen",
    eintraege: [
      { titel: "Keine flachen Wände", text: "Rahmen aus Logs oder Stone Bricks einen Block vorziehen, Fenster einen Block zurücksetzen. Schon ein Block Tiefe macht eine Wand lebendig." },
      { titel: "Palette aus 3 bis 5 Blöcken", text: "Eine Hauptfarbe, eine Nebenfarbe, ein Akzent. Für euer Elben-Wald-Thema etwa Spruce, Stripped Oak, Moss und etwas Glass." },
      { titel: "Verläufe statt Flächen", text: "Böden und Wände von unten nach oben mischen, etwa Cobblestone, Stone, Andesite. Wirkt gealtert statt gestempelt." },
      { titel: "Dächer mit Überstand", text: "Dach 1 Block über die Wand ziehen und mit Stairs und Slabs abschließen. Steile Dächer wirken mit Stairs im Zickzack weniger klobig." },
      { titel: "Erst Umriss, dann Details", text: "Grobform mit Wolle oder einem Wegwerfblock abstecken, anschauen, dann erst echtes Material verbauen. Spart Abbauen." }
    ]
  },
  {
    kategorie: "Interieur",
    eintraege: [
      { titel: "Möbel aus Stairs und Trapdoors", text: "Stair mit Trapdoors an den Seiten wird zum Sessel, Trapdoors auf Fence zum Tisch. Barrels und Smokers als Küchenzeile." },
      { titel: "Licht einbauen statt hinstellen", text: "Lantern an Chains von der Decke, Shroomlight oder Glowstone in Laub oder hinter Trapdoors. Sieht wärmer aus als Torches an der Wand." },
      { titel: "Lager, das gut aussieht", text: "Chests hinter Trapdoors oder als Barrels in die Wand. Item Frames mit dem Inhalt davor, dann findet man alles auf einen Blick." },
      { titel: "Kleine Ebenen", text: "Ein Raum wirkt größer, wenn der Boden um eine Slab-Stufe springt, etwa eine Leseecke erhöht oder versenkt." }
    ]
  },
  {
    kategorie: "Lifehacks",
    eintraege: [
      { titel: "Chunk-Grenzen anzeigen", text: "F3 + G zeigt Chunk-Grenzen. Hilft beim Planen von Farmen, die vollständig in geladenen Chunks liegen sollen.", quelle: { text: "Minecraft Wiki: Debug hotkey", url: "https://minecraft.wiki/w/Debug_hotkey" } },
      { titel: "Biom und Koordinaten", text: "F3 zeigt Biom und Koordinaten. Wichtig für Blumen-Farmen (Flower Forest, Plains) und Slime Chunks.", quelle: { text: "Minecraft Wiki: Debug screen", url: "https://minecraft.wiki/w/Debug_screen" } },
      { titel: "Hitboxen sehen", text: "F3 + B blendet Hitboxen ein. Praktisch, um zu sehen, wohin Items in einer Farm fallen.", quelle: { text: "Minecraft Wiki: Debug hotkey", url: "https://minecraft.wiki/w/Debug_hotkey" } },
      { titel: "Hopper mit Strom ist gesperrt", text: "Liegt Redstone-Signal an einem Hopper an, schiebt er nichts mehr weiter. Häufiger Grund, wenn eine Farm plötzlich nichts liefert.", quelle: { text: "Minecraft Wiki: Hopper", url: "https://minecraft.wiki/w/Hopper" } },
      { titel: "Dispenser statt Dropper", text: "Nur ein Dispenser benutzt Items (Bone Meal, Shears, Buckets). Ein Dropper wirft sie nur als Item raus.", quelle: { text: "Minecraft Wiki: Dispenser", url: "https://minecraft.wiki/w/Dispenser" } },
      { titel: "Farmen laufen nur in der Nähe", text: "Farmen arbeiten nur innerhalb der Simulation Distance eines Spielers. Wer weit weg ist, bekommt keinen Ertrag.", quelle: { text: "Minecraft Wiki: Chunk", url: "https://minecraft.wiki/w/Chunk" } }
    ]
  }
];
