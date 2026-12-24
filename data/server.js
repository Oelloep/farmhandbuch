/* SERVER-SEITE (#server). Hier tragt ihr ein, was für alle auf dem Server gilt.
   Leere Listen und Werte ("") erscheinen auf der Seite als „fehlt noch“.
   ACHTUNG: Repo und Seite sind öffentlich. Koordinaten und Namen nur eintragen, wenn das für alle okay ist. */
window.SERVER = {
  stand: "24.12.2026",
  steckbrief: [
    { k: "Version", v: "Java 26.3" },
    { k: "Server", v: "Vanilla, ohne Plugins" },
    { k: "Simulation Distance", v: "10 Chunks angenommen, nicht bestätigt" },
    { k: "Difficulty", v: "" },
    { k: "Serveradresse", v: "", info: "Nur eintragen, wenn der Server eine Whitelist hat." }
  ],
  // Ein Eintrag = eine Regel: { titel: "Kein Griefing", text: "Was genau gilt." }
  regeln: [],
  // { name: "Marktplatz", art: "Dorf", dim: "Overworld", x: 120, y: 64, z: -340, info: "Wofür der Ort da ist" }
  // art: Spawn, Base, Dorf, Farm, Portal, Shop, Sonstiges. dim: Overworld, Nether, End.
  orte: [],
  // erlaubt: true, false oder null (= noch nicht geklärt)
  mods: [
    { name: "Sodium", zweck: "Mehr FPS", erlaubt: null },
    { name: "Voxy", zweck: "Weite Sicht", erlaubt: null },
    { name: "Litematica", zweck: "Bauplan als Geisterblöcke in der Welt", erlaubt: null }
  ]
};
