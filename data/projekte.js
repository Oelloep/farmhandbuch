/* PROJEKTE (#projekte). Neues Projekt = neuer Eintrag, mehr ist nicht nötig.
   status: "Idee", "geplant", "im Bau" oder "fertig". hash = Seite im Wiki (leer = noch keine eigene Seite).
   dorf: true liest den Fortschritt aus data/dorf.js. th = 3D-Vorschaubild (siehe assets/thumbs.js). */
window.PROJEKTE = [
  { id: "weihnachtsdorf", name: "Weihnachtsdorf", status: "im Bau", hash: "weihnachtsdorf", dorf: true, bild: "assets/img/dorf.jpg",
    kurz: "Marktplatz, Hafen, Kirche, Spielzeugfabrik und die Weihnachtsmann-Kuppel auf dem Frozen Ocean." },
  { id: "base", name: "Base", status: "Idee", hash: "", th: "",
    kurz: "Treehouse, Glaskuppel, Höhle und Lager. Planung startet nach dem Weihnachtsdorf." }
];
