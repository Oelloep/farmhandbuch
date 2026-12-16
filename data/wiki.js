/* WIKI-INHALTE: Startseite, Hotkeys, Bau-Tipps, Alltagshilfen. Hier pflegen.
   quelle = Link für Mechanik. Ohne quelle = Geschmack oder Erfahrung, nicht belegt. Stand 16.12.2026, Java 26.3. */
window.WIKI = {
  start: {
    titel: "Unser Server-Wiki",
    text: "Alles, was man auf unserem Server wissen muss: Farmen mit Bauplänen, Bau-Tipps, Hotkeys und unsere Projekte wie das Weihnachtsdorf.",
    // Von Öllöp auszufüllen. Leere Werte werden als „fehlt noch“ angezeigt.
    server: [
      { k: "Version", v: "Java 26.3 (Vanilla-Server)" },
      { k: "Mods", v: "Bei Öllöp laufen Sodium, Voxy, Litematica (nur Client, Server ist Vanilla). Was erlaubt ist, fehlt noch." },
      { k: "Simulation Distance", v: "Planung mit 10 Chunks (Server-Wert nicht bestätigt)" },
      { k: "Regeln", v: "" },
      { k: "Wichtige Orte", v: "" }
    ]
  },
  hotkeys: [
    { k: "F1", t: "HUD ausblenden, gut für Screenshots", g: "Ansicht" },
    { k: "F2", t: "Screenshot", g: "Ansicht" },
    { k: "F5", t: "Kamera: 1. Person, von hinten, von vorne", g: "Ansicht" },
    { k: "F11", t: "Vollbild an/aus", g: "Ansicht" },
    { k: "Q", t: "Item fallen lassen. Mit Ctrl: ganzer Stack", g: "Items" },
    { k: "F", t: "Item in die zweite Hand tauschen", g: "Items" },
    { k: "1-9", t: "Hotbar-Platz wählen. Im Inventar: Item unter der Maus in diesen Platz legen", g: "Items" },
    { k: "Mittlere Maustaste", t: "Pick Block: angeschauten Block in die Hand nehmen", g: "Bauen" },
    { k: "Shift", t: "Schleichen. Auch: Block an Chest oder Crafting Table setzen, ohne sie zu öffnen", g: "Bauen" },
    { k: "Ctrl / doppelt W", t: "Sprinten", g: "Bewegen" },
    { k: "Shift + Klick", t: "Im Inventar: Stack direkt in die Kiste oder zurück schieben", g: "Inventar" },
    { k: "Doppelklick", t: "Alle gleichen Items auf einen Stack sammeln. Mit Shift: alle gleichen verschieben", g: "Inventar" },
    { k: "Linksklick ziehen", t: "Stack gleichmäßig auf mehrere Plätze verteilen", g: "Inventar" },
    { k: "Rechtsklick ziehen", t: "Je 1 Item pro Platz legen", g: "Inventar" }
  ],
  f3: [
    { k: "G", t: "Chunk-Grenzen anzeigen (Farmen planen)" },
    { k: "B", t: "Hitboxen anzeigen (wohin fallen Items?)" },
    { k: "H", t: "Erweiterte Tooltips: IDs und Haltbarkeit" },
    { k: "C", t: "Position als Befehl kopieren. Nicht 10 Sekunden halten, das crasht das Spiel absichtlich" },
    { k: "A", t: "Alle Chunks neu laden, hilft bei Grafikfehlern" },
    { k: "D", t: "Chat leeren" },
    { k: "T", t: "Resource Packs neu laden" },
    { k: "P", t: "Automatische Pause bei Fensterwechsel an/aus" },
    { k: "X", t: "Verbesserte Transparenz an/aus (neu in 26.3)" },
    { k: "F6", t: "Debug-Optionen (früher F3 + F5)" },
    { k: "I", t: "Block- oder Entity-Daten kopieren" }
  ],
  hotkeyQuellen: [
    { text: "Minecraft Wiki: Debug hotkey", url: "https://minecraft.wiki/w/Debug_hotkey" },
    { text: "Minecraft Wiki: Controls", url: "https://minecraft.wiki/w/Controls" }
  ],
  mac: "Auf dem Mac lösen F-Tasten oft Systemfunktionen aus. Dann fn gedrückt halten, also fn + F3 + G. F3 + Q (Hilfeliste) gibt es seit 1.21.11 nicht mehr.",
  // Begriffe für Einsteiger (Wissen-Seite und Suche). Quelle: Minecraft Wiki (Java).
  begriffe: [
    { k: "Chunk", t: "Feld von 16 × 16 Blöcken über die ganze Höhe. Die Welt wird in Chunks geladen. F3 + G zeigt die Grenzen." },
    { k: "Simulation Distance", t: "So viele Chunks um dich herum sind aktiv: Mobs bewegen sich, Pflanzen wachsen, Redstone läuft. Farmen arbeiten nur in diesem Bereich." },
    { k: "Tick", t: "Das Spiel rechnet 20 Ticks pro Sekunde. Ein Redstone-Tick sind 2 Spiel-Ticks, also 0,1 Sekunden." },
    { k: "Redstone-Signal", t: "Stärke 0 bis 15. Redstone Dust verliert pro Block 1, ein Repeater frischt es wieder auf 15 auf." },
    { k: "Silk Touch", t: "Verzauberung, mit der Blöcke als sie selbst abgebaut werden, zum Beispiel Ice, Packed Ice und Glass. Ohne Silk Touch sind sie weg." },
    { k: "Stack", t: "64 Stück in einem Slot. Manche Items stapeln nur bis 16 (Snowball, Egg, Ender Pearl) oder gar nicht (Werkzeuge)." },
    { k: "Shulker Box", t: "Tragbare Kiste mit 27 Slots, behält den Inhalt beim Abbauen. Voll mit Blöcken: 27 × 64 = 1.728 Stück." },
    { k: "Schichtplan", t: "Bauplan von oben gesehen, eine Ebene nach der anderen. Schicht 1 ist die unterste, Norden ist oben." },
    { k: "Spawn-Proofing", t: "Flächen so bauen, dass keine Monster spawnen: Licht, untere Slabs, Carpet oder Glas. Monster spawnen in Java nur bei Blocklicht 0." },
    { k: "AFK-Platz", t: "Stelle, an der man stehen bleibt, damit eine Farm im aktiven Bereich liegt und läuft." },
    { k: "Mob-Cap", t: "Obergrenze für Mobs um die Spieler. Volle unbeleuchtete Höhlen in der Nähe bremsen Mob-Farmen." },
    { k: "Despawn", t: "Monster weiter als 128 Blöcke vom nächsten Spieler verschwinden sofort, ab 32 Blöcken nach und nach. Mit Namensschild nie." },
    { k: "Litematica", t: "Client-Mod, die einen Bauplan als Geisterblöcke in die Welt projiziert. Ob sie auf dem Server erlaubt ist, steht noch nicht fest." }
  ],
  bautipps: [
    { titel: "Slabs oben oder unten", text: "Wo du den Block anklickst, entscheidet: obere Hälfte angeklickt = Slab sitzt oben, untere = unten. Gleiches gilt für Stairs und Trapdoors.", bild: "slab", quelle: { text: "Minecraft Wiki: Slab", url: "https://minecraft.wiki/w/Slab" } },
    { titel: "Stairs zeigen von dir weg", text: "Die hohe Seite der Stairs zeigt beim Setzen weg von dir. Für ein Dach also vom First aus nach außen schauen und setzen.", bild: "stairs", quelle: { text: "Minecraft Wiki: Stairs", url: "https://minecraft.wiki/w/Stairs" } },
    { titel: "Tiefe statt flacher Wand", text: "Rahmen 1 Block vor, Fenster 1 Block zurück. Schon ein Block Tiefe macht eine Wand lebendig.", bild: "tiefe" },
    { titel: "Erst Umriss, dann Material", text: "Grobform mit Wolle oder Erde abstecken, von außen anschauen, dann erst echtes Material verbauen." },
    { titel: "Palette aus 3 bis 5 Blöcken", text: "Eine Hauptfarbe, eine Nebenfarbe, ein Akzent. Fürs Weihnachtsdorf Spruce und Stone Bricks, Akzent Rot oder Gold." },
    { titel: "Scaffolding als Gerüst", text: "Scaffolding stapelt sich nach oben, man klettert mit Leertaste hoch und mit Shift runter. Unten abbauen bricht den ganzen Turm.", quelle: { text: "Minecraft Wiki: Scaffolding", url: "https://minecraft.wiki/w/Scaffolding" } },
    { titel: "Litematica nutzen", text: "Litematica zeigt einen Bauplan als Geisterbild, genau dort, wo jeder Block hin muss. Ob es auf dem Server erlaubt ist, gehört in die Regeln (fehlen noch). Baupläne hier auf der Seite gibt es bisher nur als Schichtplan." },
    { titel: "Licht gegen Monster", text: "Monster wie Zombies spawnen nur bei Licht 0. Große Hallen und Kuppeln innen gleichmäßig beleuchten.", quelle: { text: "Minecraft Wiki: Zombie", url: "https://minecraft.wiki/w/Zombie" } }
  ],
  alltag: [
    { titel: "Shulker Box", text: "Kiste zum Mitnehmen: behält ihren Inhalt, wenn man sie abbaut. 27 Plätze im Inventarplatz.", quelle: { text: "Minecraft Wiki: Shulker Box", url: "https://minecraft.wiki/w/Shulker_Box" } },
    { titel: "Ender Chest", text: "Jeder Spieler hat in jeder Ender Chest denselben eigenen Inhalt. Sicher für Wertsachen.", quelle: { text: "Minecraft Wiki: Ender Chest", url: "https://minecraft.wiki/w/Ender_Chest" } },
    { titel: "Bundle", text: "Sammelt viele verschiedene Items in einem Inventarplatz. Gut für Deko-Kleinkram beim Bauen.", quelle: { text: "Minecraft Wiki: Bundle", url: "https://minecraft.wiki/w/Bundle" } },
    { titel: "Name Tag", text: "Ein benanntes Tier oder Mob verschwindet nicht von selbst. Wichtig für Villager und Haustiere.", quelle: { text: "Minecraft Wiki: Name Tag", url: "https://minecraft.wiki/w/Name_Tag" } },
    { titel: "Bett als Spawnpunkt", text: "Rechtsklick aufs Bett setzt den Spawnpunkt, auch tagsüber. Ein zweites Bett an der Baustelle spart Wege.", quelle: { text: "Minecraft Wiki: Bed", url: "https://minecraft.wiki/w/Bed" } }
  ]
};
