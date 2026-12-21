/* LAGEPLAN WEIHNACHTSDORF (nach Öllöps Skizze vom 16.12.2026).
   Hier pflegt ihr, wo was steht und wie weit es ist. Daraus entstehen der Dorfplan und das 3D-Dorf.
   x = Osten, z = Süden, in Blöcken, Mitte des Marktplatzes = 0/0. Werte sind Vorschläge, nicht vermessen.
   k = Drehung in 90°-Schritten im Uhrzeigersinn: 0 Vorderseite Süden, 1 Westen, 2 Norden, 3 Osten.
   status: "fertig", "im Bau" oder "geplant". Wenn etwas fertig ist, hier umstellen und pushen. */
window.DORF = {
  stand: "21.12.2026",
  // Küstenlinie: x der Kaikante abhängig von z (Meer liegt östlich davon)
  kueste: [[118, -190], [118, 40], [112, 110], [100, 190], [92, 260]],
  gebaeude: [
    { id: "oelloep-haus", name: "Öllöps Haus (schon gebaut)", x: 66, z: -86, k: 0, status: "fertig", platzhalter: true,
      info: "Steht schon. Form und Größe hier nur als Platzhalter (L-Form, etwa doppelt so groß wie auf der Skizze)." },
    { id: "speicher", x: 98, z: -46, k: 3, status: "geplant" },
    { id: "taverne", x: 92, z: 30, k: 1, status: "geplant" },
    { id: "eislaufbahn", x: 0, z: 0, k: 0, status: "geplant" },
    { id: "stand-geschenke", x: -10, z: -24, k: 0, status: "geplant" },
    { id: "stand-suesses", x: 10, z: -24, k: 0, status: "geplant" },
    { id: "marktstand", x: 26, z: -10, k: 1, status: "geplant" },
    { id: "stand-gold", x: 26, z: 10, k: 1, status: "geplant" },
    { id: "stand-florist", x: 10, z: 24, k: 2, status: "geplant" },
    { id: "stand-fischer", x: -10, z: 24, k: 2, status: "geplant" },
    { id: "stand-metzger", x: -26, z: 10, k: 3, status: "geplant" },
    { id: "stand-kerzen", x: -26, z: -10, k: 3, status: "geplant" },
    { id: "lichterbogen", x: 40, z: 28, k: 1, status: "geplant" },
    { id: "diagonalhaus", x: -66, z: -4, k: 0, status: "geplant" },
    { id: "toyshop", x: 8, z: 98, k: 2, status: "geplant" },
    { id: "lebkuchen-haus", x: -56, z: 46, k: 1, status: "geplant" },
    { id: "baeckerei", x: -58, z: 92, k: 2, status: "geplant" },
    { id: "schmiede", x: -96, z: 98, k: 2, status: "geplant" },
    { id: "wohn-klein", x: -112, z: 20, k: 3, status: "geplant" },
    { id: "wohn-mittel", x: -112, z: 52, k: 3, status: "geplant" },
    { id: "wohn-gross", x: -132, z: 92, k: 2, status: "geplant" },
    { id: "kirche", x: -3, z: -47, k: 1, status: "geplant" },   // zweite Reihe hinter den Ständen, Längsseite zum Markt
    { id: "krippe", x: -34, z: -58, k: 0, status: "geplant" },
    { id: "kuppel", name: "Weihnachtsmann & Co. KG (Kuppel Ø41)", x: -205, z: -10, k: 0, status: "geplant" },
    { id: "achterbahn", x: -245, z: -10, k: 0, status: "geplant" },
    { id: "startbahn", x: -205, z: 50, k: 0, status: "geplant" },
    { id: "geschenkwuerfel", x: -180, z: 22, k: 0, status: "geplant" },
    { id: "rennbahn", x: -150, z: 200, k: 0, status: "geplant" },
    { id: "steg", x: 133, z: -112, k: 3, status: "geplant" },
    { id: "segelschiff", x: 142, z: -50, k: 1, status: "geplant" },
    { id: "steg", x: 133, z: 8, k: 3, status: "geplant" },
    { id: "fischerei", x: 132, z: 92, k: 3, status: "geplant" },
    { id: "leuchtturm", x: 150, z: -170, k: 0, status: "geplant" }
  ],
  // Wege als Linien [x, z], b = Breite in Blöcken
  wege: [
    { b: 5, pts: [[0, 0], [30, 28], [78, 28], [118, 28]] },                  // Markt -> Taverne (Durchgang) -> Kai
    { b: 4, pts: [[20, -20], [60, -60], [80, -66], [86, -40], [86, 0], [80, 10]] },  // Markt -> Öllöps Haus -> hinter der Speicherstadt
    { b: 5, pts: [[0, -18], [0, -37]] },                                      // Markt -> Seitenportal der Kirche
    { b: 4, pts: [[-20, -20], [-31, -32], [-30, -46], [-15, -47]] },          // Markt -> Krippe und Turmportal der Kirche
    { b: 4, pts: [[-30, 0], [-50, -4]] },                                     // Markt -> Diagonalhaus
    { b: 4, pts: [[-82, 6], [-100, 20], [-100, 70], [-110, 80]] },            // Diagonalhaus -> Wohnhäuser
    { b: 5, pts: [[0, 22], [6, 50], [8, 74]] },                               // Markt -> Toy Shop
    { b: 4, pts: [[-24, 76], [-58, 76], [-96, 86], [-150, 86], [-150, 140]] },// Toy Shop -> Bäckerei -> Schmiede -> Rennstrecke
    { b: 4, pts: [[-50, 36], [-30, 14]] },                                    // Lebkuchenhaus -> Markt
    { b: 4, pts: [[-120, 0], [-160, -6], [-180, -10]] },                      // Wohnhäuser -> Kuppel
    { b: 3, kai: true, pts: [[114, -190], [114, 40], [108, 110], [96, 190]] }  // Kai-Promenade
  ]
};
