/* FARM-DATEN. Hier pflegt ihr alle Farmen. Aufbau siehe README.md.
   Kurz: typ fehlt = Bauplan mit Ebenen; typ "info" = Kurzinfo ohne Bauplan.
   geprueft:false = nicht im Spiel getestet. ungeprueft[] = gelber Kasten auf der Seite.
   Stand 14.12.2026, Daten aus der Farm-Recherche (Java 26.3), Etappe Baupläne eingebunden. */
window.FARM_DATA = {
 "blocks": {
  "Stone Bricks": {
   "color": "#8f8f8b"
  },
  "Hopper": {
   "color": "#4a4a50"
  },
  "Chest": {
   "color": "#a8722f"
  },
  "Mud": {
   "color": "#4b3b33"
  },
  "Water": {
   "color": "#3d6fe0",
   "alpha": 0.55,
   "item": "Water Bucket"
  },
  "Sugar Cane": {
   "color": "#7fbf4d"
  },
  "Piston": {
   "color": "#b49a6a"
  },
  "Observer": {
   "color": "#5d6066"
  },
  "Dispenser": {
   "color": "#7a7a7a"
  },
  "Grass Block": {
   "color": "#6aa84f"
  },
  "Glass": {
   "color": "#cfe8f0",
   "alpha": 0.35
  },
  "Rail": {
   "color": "#9c8a6b"
  },
  "Redstone Dust": {
   "color": "#c81e1e"
  },
  "Stone": {},
  "Campfire": {},
  "Moss Block": {},
  "Composter": {},
  "Spruce Trapdoor": {},
  "Stone Brick Slab": {},
  "Crafting Table": {},
  "Kelp": {},
  "Sand": {},
  "Farmland": {},
  "Carrots": {},
  "Oak Fence": {},
  "Red Bed": {},
  "Lectern": {},
  "Beehive": {},
  "Poppy": {},
  "Dirt": {
   "color": "#86603e"
  },
  "Spruce Planks": {
   "color": "#6e4f30"
  },
  "Spruce Slab": {
   "color": "#6e4f30"
  },
  "Furnace": {
   "color": "#7d7d79"
  },
  "Ice": {
   "color": "#9cc3f5"
  }
 },
 "recipes": {
  "Hopper": {
   "Iron Ingot": 5,
   "Chest": 1
  },
  "Chest": {
   "Planks": 8
  },
  "Piston": {
   "Planks": 3,
   "Cobblestone": 4,
   "Iron Ingot": 1,
   "Redstone Dust": 1
  },
  "Observer": {
   "Cobblestone": 6,
   "Redstone Dust": 2,
   "Nether Quartz": 1
  },
  "Dispenser": {
   "Cobblestone": 7,
   "Bow": 1,
   "Redstone Dust": 1
  },
  "Crafting Table": {
   "Planks": 4
  },
  "Composter": {
   "Wooden Slab": 7
  },
  "Campfire": {
   "Stick": 3,
   "Coal": 1,
   "Log": 3
  },
  "Lectern": {
   "Wooden Slab": 4,
   "Bookshelf": 1
  },
  "Furnace": {
   "Cobblestone": 8
  }
 },
 "farms": [
  {
   "id": "wolle16",
   "name": "Große Wollfarm, alle 16 Farben",
   "kurz": "Die komplette Anlage für alle 16 Farben: 4 Module mit je 4 gefärbten Schafen. Frisst ein Schaf Gras, merkt das ein Observer und ein Dispenser mit Shears schert es.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "9 × 4 × 7 je Modul (4 Farben), ganze Farm 33 × 4 × 7",
   "rate": {
    "text": "grob 100-280 Wolle/h je Schaf (Obergrenze)",
    "quelle": "eigene Rechnung: 1-3 Wolle je Schur, Nachwuchs 1/500 pro Tick (Minecraft Wiki: Sheep)",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Ausschnitt: 1 Modul mit 4 Zellen. Jede Zelle hat eine eigene Chest, daher kein Sortierer nötig. Gamerule mob_griefing muss an sein, sonst fressen Schafe das Gras nicht und der Observer löst nie aus.",
   "legende": {
    "#": {
     "block": "Stone Bricks",
     "info": "beliebiger Baublock"
    },
    "b": {
     "block": "Stone Bricks",
     "info": "Block hinter dem Observer, trägt den Redstone Dust"
    },
    "c": {
     "block": "Chest",
     "info": "eine je Farbe, nicht direkt nebeneinander"
    },
    "h": {
     "block": "Hopper",
     "info": "zeigt nach unten in die Chest"
    },
    "r": {
     "block": "Rail",
     "info": "darauf ein Minecart with Hopper, sammelt durch das Gras hindurch"
    },
    "o": {
     "block": "Observer",
     "dir": "S",
     "info": "Gesicht zum Gras der Zelle"
    },
    "g": {
     "block": "Grass Block",
     "info": "Zelle und Ränder; Rand-Gras lässt gefressenes Gras nachwachsen"
    },
    "x": {
     "block": "Redstone Dust",
     "info": "als Kreuz lassen, nicht zum Punkt klicken"
    },
    "d": {
     "block": "Dispenser",
     "dir": "S",
     "info": "mit Shears, zeigt aufs Schaf"
    },
    "l": {
     "block": "Glass",
     "info": "Wände und Dach, Licht muss durch (Gras braucht Licht 9+)"
    }
   },
   "ebenen": [
    {
     "name": "Chests",
     "raster": [
      ".........",
      ".........",
      ".c.c.c.c.",
      "........."
     ]
    },
    {
     "name": "Hopper",
     "raster": [
      ".........",
      ".........",
      ".h.h.h.h.",
      "........."
     ]
    },
    {
     "name": "Rails + Minecart",
     "raster": [
      ".........",
      "#########",
      "#r#r#r#r#",
      "#########"
     ]
    },
    {
     "name": "Gras + Observer",
     "raster": [
      ".b.b.b.b.",
      "#o#o#o#o#",
      "ggggggggg",
      "ggggggggg"
     ]
    },
    {
     "name": "Schaf + Dispenser",
     "raster": [
      ".x.x.x.x.",
      "#d#d#d#d#",
      "l.l.l.l.l",
      "lllllllll"
     ]
    },
    {
     "name": "Wand oben",
     "raster": [
      ".........",
      "lllllllll",
      "l.l.l.l.l",
      "lllllllll"
     ]
    },
    {
     "name": "Dach",
     "raster": [
      ".........",
      "lllllllll",
      "lllllllll",
      "lllllllll"
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Chests setzen",
     "text": "Je Zelle eine Chest, immer mit einem Block Abstand, damit keine Doppelchest entsteht. Von Süden zugänglich lassen."
    },
    {
     "ebene": 1,
     "titel": "Hopper",
     "text": "Hopper auf jede Chest, zeigt nach unten."
    },
    {
     "ebene": 2,
     "titel": "Rails und Minecart with Hopper",
     "text": "Rail auf den Hopper, Minecart with Hopper drauf. Ringsum Baublöcke, damit der Wagen nicht wegrollt."
    },
    {
     "ebene": 3,
     "titel": "Gras und Observer",
     "text": "Grass Blocks über die Rails und als Rand. Observer nördlich der Zelle, Gesicht nach Süden zum Gras. Hinter jeden Observer einen Baublock."
    },
    {
     "ebene": 4,
     "titel": "Dispenser und Redstone",
     "text": "Dispenser direkt auf den Observer, zeigt nach Süden in die Zelle, Shears hinein. Redstone Dust auf den Block hinter dem Observer. Glaswände zwischen den Zellen."
    },
    {
     "ebene": 4,
     "titel": "Schafe rein",
     "text": "Je Zelle ein Schaf mit Weizen hineinlocken und dann färben. Die Farbe bleibt dauerhaft, auch nach dem Scheren."
    },
    {
     "ebene": 6,
     "titel": "Wände und Dach schließen",
     "text": "Glas 2 hoch und Glasdach, da Schafe springen. Testen: Schaf frisst Gras, Gras wird Dirt, Dispenser schert, Wolle kommt in der Chest an. Ergebnis hier eintragen."
    }
   ],
   "extras": [
    {
     "item": "Sheep",
     "anzahl": 4,
     "info": "eins je Zelle, mit Wheat anlocken"
    },
    {
     "item": "Shears",
     "anzahl": 4,
     "info": "eine je Dispenser, Unbreaking hilft"
    },
    {
     "item": "Minecart with Hopper",
     "anzahl": 4,
     "info": "einer je Zelle"
    },
    {
     "item": "Dye",
     "anzahl": 4,
     "info": "je Farbe nur einer, einmalig"
    }
   ],
   "musthaves": [
    "Je Farbe nur 1 Dye nötig, also keine Dye-Farm für Wolle",
    "Gamerule mob_griefing = true (beim Server-Besitzer erfragen)",
    "Genug Licht (Glasdach), sonst wächst das Gras nicht nach",
    "Nether Quartz für die Observer"
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Tutorial Wool farming",
     "url": "https://minecraft.wiki/w/Tutorial:Wool_farming"
    },
    {
     "text": "Minecraft Wiki: Sheep",
     "url": "https://minecraft.wiki/w/Sheep"
    },
    {
     "text": "Minecraft Wiki: Grass Block",
     "url": "https://minecraft.wiki/w/Grass_Block"
    },
    {
     "text": "Minecraft Wiki: Minecart with Hopper",
     "url": "https://minecraft.wiki/w/Minecart_with_Hopper"
    }
   ],
   "ungeprueft": [
    "Rail direkt auf dem Hopper: funktioniert das so?",
    "Redstone Dust als Kreuz auf dem Block hinter dem Observer powert den Dispenser",
    "Gras unter Glas bleibt Gras",
    "26.3 neu: Persistent mobs laufen nicht mehr zufällig herum, wenn kein Spieler in der Nähe ist. Ob Schafe dann noch Gras fressen, im Test prüfen",
    "Ertrag: Wiki-Seiten widersprechen sich (Nachwuchs 1/500 oder 1/1000 pro Tick)",
    "Gesamtlayout: Mechanik laut Wiki geprüft, das Layout selbst nicht"
   ],
   "kategorie": "Farben & Deko",
   "brauchen": true,
   "ausbau": {
    "anzahl": 4,
    "ueberlappung": 1,
    "label": "Ganze Farm (16 Farben)",
    "text": "4 Module nebeneinander, die Außenwand teilen sich je zwei Module. Ergibt 33 × 4 Blöcke Grundfläche und 16 Zellen mit je eigener Chest."
   },
   "video": {
    "url": "https://www.youtube.com/watch?v=YV0i18Vsrs8",
    "titel": "Ultimate 16-Color Automatic Wool Farm Tutorial (Minecraft 26.3+)",
    "kanal": "Triloms"
   }
  },
  {
   "id": "concrete",
   "name": "Concrete-Station",
   "kategorie": "Farben & Deko",
   "brauchen": true,
   "kurz": "Keine Farm, sondern ein Arbeitsplatz: Powder in fließendes Wasser setzen, es wird sofort Concrete, abbauen, wiederholen.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "7 × 5 × 2",
   "rate": {
    "text": "max. ca. 2,5 Blöcke/s beim Abbauen",
    "quelle": "eigene Rechnung: Härte 1,8, Diamond Pickaxe Efficiency V + Haste II ist kein Instamine",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Rezept: 4 Sand + 4 Gravel + 1 Dye = 8 Concrete Powder (Red Sand geht nicht). Der Engpass ist Sand: nur durch Abbauen. Powder als Item im Wasser wird nicht umgewandelt, nur als gesetzter Block.",
   "legende": {
    "#": {
     "block": "Stone Bricks"
    },
    "w": {
     "block": "Water",
     "info": "Source-Reihe"
    },
    "~": {
     "block": "Water",
     "wachstum": true,
     "info": "fließt hierher; hier Powder setzen und abbauen"
    },
    "b": {
     "block": "Stone Brick Slab",
     "info": "untere Hälfte; hält das Wasser auf, ihr steht darauf"
    },
    "c": {
     "block": "Chest",
     "info": "Sand / Gravel / Dyes"
    },
    "k": {
     "block": "Crafting Table"
    }
   },
   "ebenen": [
    {
     "name": "Boden",
     "raster": [
      "#######",
      "#######",
      "#######",
      "#######",
      "#######"
     ]
    },
    {
     "name": "Station",
     "raster": [
      "#######",
      "#wwwww#",
      "#~~~~~#",
      "#bbbbb#",
      "kc.c.c."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Boden",
     "text": "Fläche 7 × 5 aus beliebigen Blöcken."
    },
    {
     "ebene": 1,
     "titel": "Wasser",
     "text": "Hinten eine Reihe von 5 Water Sources, vorne eine Reihe Bottom Slabs. Das Wasser fließt genau eine Reihe nach vorne und stoppt an den Slabs."
    },
    {
     "ebene": 1,
     "titel": "Arbeiten",
     "text": "Auf den Slabs stehen, Powder in die fließende Reihe setzen, es wird sofort Concrete, abbauen. Das Wasser fließt nach."
    },
    {
     "ebene": 1,
     "titel": "Lager",
     "text": "Drei einzelne Chests (Sand, Gravel, Dyes) mit Abstand, Crafting Table daneben."
    }
   ],
   "extras": [
    {
     "item": "Diamond Pickaxe",
     "anzahl": 1,
     "info": "Efficiency V empfohlen"
    },
    {
     "item": "Diamond Shovel",
     "anzahl": 1,
     "info": "Efficiency V: Sand und Gravel werden sofort abgebaut (eigene Rechnung)"
    }
   ],
   "musthaves": [
    "Sand aus Wüsten/Stränden abbauen",
    "Gravel abbauen (Piglin-Tausch nur mit Gold-Farm sinnvoll)",
    "Dyes: 1 je 8 Blöcke"
   ],
   "ungeprueft": [
    "Dass das Wasser an Bottom Slabs sicher stoppt und nicht überläuft (Slabs sind nicht waterlogged).",
    "Ein Crafter kann Powder automatisch craften; kein geprüftes Design."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Concrete Powder",
     "url": "https://minecraft.wiki/w/Concrete_Powder"
    },
    {
     "text": "Minecraft Wiki: Concrete",
     "url": "https://minecraft.wiki/w/Concrete"
    },
    {
     "text": "Minecraft Wiki: Breaking",
     "url": "https://minecraft.wiki/w/Breaking"
    },
    {
     "text": "Minecraft Wiki: Gravel",
     "url": "https://minecraft.wiki/w/Gravel"
    },
    {
     "text": "Minecraft Wiki: Sand",
     "url": "https://minecraft.wiki/w/Sand"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=oVsVhS4WTq4",
    "titel": "EASY Concrete Converter in Minecraft 1.21 Java – Fastest Concrete Farm!",
    "kanal": "Havok Tutorials",
    "hinweis": "Automatischer Konverter statt unserer Handstation."
   }
  },
  {
   "id": "bonemeal",
   "name": "Moss-Station (Bone Meal)",
   "kategorie": "Ressourcen",
   "brauchen": true,
   "kurz": "Bone Meal auf einen Moss Block verwandelt den Stone drumherum in Moss. Moss abbauen, in Composter werfen, mehr Bone Meal zurück als eingesetzt.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "9 × 11 × 4",
   "rate": {
    "text": "ca. 2,5 bis 3 Bone Meal je eingesetztem",
    "quelle": "Minecraft Wiki: Tutorial Bone Meal farming",
    "geprueft": true
   },
   "schwierigkeit": "Einfach (halbautomatisch)",
   "hinweis": "Bewusst einfach gehalten: ihr düngt per Hand, baut Moss mit einer Hoe ab und setzt Stone nach. Kein Redstone, nichts kann klemmen. Cobblestone wird NICHT umgewandelt, nur Stone, Deepslate, Andesite, Diorite, Granite, Tuff, Dirt.",
   "legende": {
    "#": {
     "block": "Stone Bricks",
     "info": "Laufweg / Rahmen"
    },
    "k": {
     "block": "Stone Bricks",
     "info": "Ecke, wird nie umgewandelt"
    },
    "s": {
     "block": "Stone",
     "info": "wird zu Moss; danach neu setzen"
    },
    "m": {
     "block": "Moss Block",
     "info": "bleibt immer liegen, darüber muss Luft sein"
    },
    "c": {
     "block": "Chest",
     "info": "Bone Meal kommt hier an"
    },
    "h": {
     "block": "Hopper",
     "info": "zeigt nach unten"
    },
    "p": {
     "block": "Composter"
    }
   },
   "ebenen": [
    {
     "name": "Chests",
     "raster": [
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      "...c.c...",
      "........."
     ]
    },
    {
     "name": "Hopper unten",
     "raster": [
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      "...h.h...",
      "........."
     ]
    },
    {
     "name": "Feld + Composter",
     "raster": [
      "#ksssssk#",
      "#sssssss#",
      "#sssssss#",
      "#sssmsss#",
      "#sssssss#",
      "#sssssss#",
      "#ksssssk#",
      "#########",
      "#########",
      "...p.p...",
      "........."
     ]
    },
    {
     "name": "Hopper oben (Einwurf)",
     "raster": [
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      ".........",
      "...h.h...",
      "........."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Composter-Bank",
     "text": "Chest, darüber Hopper nach unten, darüber Composter, darüber ein Hopper als Einwurf. Zwei solche Säulen. Chests von der Seite erreichbar lassen."
    },
    {
     "ebene": 2,
     "titel": "Feld legen",
     "text": "7 × 7 Stone, in die Mitte ein Moss Block. Die vier Ecken wandelt Moss nie um, dort normale Blöcke."
    },
    {
     "ebene": 2,
     "titel": "Ernten",
     "text": "Bone Meal auf den Moss Block. Umgewandelte Blöcke mit der Hoe abbauen (Pflanzen obendrauf fallen mit ab), alles in die Einwurf-Hopper werfen. Den mittleren Moss Block liegen lassen."
    },
    {
     "ebene": 2,
     "titel": "Nachsetzen",
     "text": "Stone neu setzen. Stone bekommt ihr durch Schmelzen von Cobblestone aus eurer Cobblestone-Farm."
    }
   ],
   "extras": [
    {
     "item": "Bone Meal",
     "anzahl": 8,
     "info": "Startkapital"
    },
    {
     "item": "Hoe",
     "anzahl": 1,
     "info": "baut Moss am schnellsten ab"
    }
   ],
   "musthaves": [
    "Cobblestone-Farm + Furnace für Stone-Nachschub",
    "Moss Block zum Start (Lush Caves, Shipwreck-Kisten oder Wandering Trader)",
    "Über dem Moss Block muss Luft sein"
   ],
   "ungeprueft": [
    "Ertrag 2,5-3 : 1 ist der Wiki-Wert; bei Handbetrieb nicht gemessen.",
    "Vollautomatik mit Pistons (Moss bricht beim Schieben und droppt laut Wiki): Historie nennt das nur für Bedrock, in Java erst testen."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Moss Block",
     "url": "https://minecraft.wiki/w/Moss_Block"
    },
    {
     "text": "Minecraft Wiki: Composter",
     "url": "https://minecraft.wiki/w/Composter"
    },
    {
     "text": "Minecraft Wiki: Tutorial Bone Meal farming",
     "url": "https://minecraft.wiki/w/Tutorial:Bone_meal_farming"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=vxGq4TN759w",
    "titel": "Minecraft - BONE MEAL FARM & MOSS FARM - (1.21 - 26.2+)",
    "kanal": "Chapman Farms"
   }
  },
  {
   "id": "gunpowder",
   "name": "Creeper-Farm (Gunpowder)",
   "kategorie": "Mobs",
   "brauchen": true,
   "kurz": "Dunkle Spawn-Ebene mit Trapdoor-Decke: nur Creeper (und Spider) passen drunter. Wasser schiebt sie in ein Loch, unten sterben sie auf Campfires.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "20 × 20 × 8 je Spawn-Ebene",
   "rate": {
    "text": "unbekannt; Profi-Designs laut Wiki ca. 700/h",
    "quelle": "Minecraft Wiki: Tutorial Creeper farming (Chapman-Design)",
    "geprueft": false
   },
   "schwierigkeit": "Mittel",
   "hinweis": "Erst messen, ob eure XP-Farm schon genug Gunpowder liefert. Trapdoors an einer 2 hohen Decke lassen nur 1 13/16 Blöcke Platz: Creeper (1,7) passen, Zombies und Skeletons nicht. Kein Fall über 16 Blöcke: dann kann ein Creeper 5 Ticks nach der Landung explodieren.",
   "legende": {
    "#": {
     "block": "Stone Bricks",
     "info": "Boden, Wände, Decke (lichtundurchlässig)"
    },
    "w": {
     "block": "Water",
     "info": "Source am Ende jedes Kanals"
    },
    "~": {
     "block": "Water",
     "wachstum": true,
     "info": "fließt von selbst, nicht setzen"
    },
    "t": {
     "block": "Spruce Trapdoor",
     "info": "geschlossen, obere Hälfte, an der Decke"
    },
    "f": {
     "block": "Campfire",
     "info": "auf Hopper, tötet die Creeper"
    },
    "s": {
     "block": "Hopper",
     "dir": "S",
     "info": "Richtung Ausgang"
    },
    "e": {
     "block": "Hopper",
     "dir": "O",
     "info": "Richtung Chest"
    },
    "c": {
     "block": "Chest"
    }
   },
   "ebenen": [
    {
     "name": "Sammeln",
     "raster": [
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      ".........ss.........",
      ".........eeec.......",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "...................."
     ]
    },
    {
     "name": "Kill-Ebene",
     "raster": [
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "........####........",
      "........#ff#........",
      "........#ff#........",
      "........####........",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "...................."
     ]
    },
    {
     "name": "Schacht 1",
     "raster": [
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "........####........",
      "........#..#........",
      "........#..#........",
      "........####........",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "...................."
     ]
    },
    {
     "name": "Schacht 2",
     "raster": [
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "........####........",
      "........#..#........",
      "........#..#........",
      "........####........",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "....................",
      "...................."
     ]
    },
    {
     "name": "Spawn-Boden",
     "raster": [
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "#########..#########",
      "#########..#########",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################"
     ]
    },
    {
     "name": "Wasser-Kanäle",
     "raster": [
      "####################",
      "#........ww........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#w~~~~~~~..~~~~~~~w#",
      "#w~~~~~~~..~~~~~~~w#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........~~........#",
      "#........ww........#",
      "####################"
     ]
    },
    {
     "name": "Trapdoor-Decke",
     "raster": [
      "####################",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttt..tttttttt#",
      "#tttttttt..tttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "#tttttttttttttttttt#",
      "####################"
     ]
    },
    {
     "name": "Dach",
     "raster": [
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################",
      "####################"
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Sammel-Ebene",
     "text": "2 × 2 Hopper, alle Richtung Ostseite, ein weiterer Hopper führt in die Chest. Über der Chest frei lassen."
    },
    {
     "ebene": 1,
     "titel": "Campfires",
     "text": "Auf die 4 Mittel-Hopper je ein Campfire. Ringsum Wände, Lava nicht verwenden (verbrennt Gunpowder)."
    },
    {
     "ebene": 3,
     "titel": "Kurzer Schacht",
     "text": "2 × 2 Schacht nach oben, nur wenige Blöcke Fallhöhe (unter 16)."
    },
    {
     "ebene": 4,
     "titel": "Spawn-Boden",
     "text": "18 × 18 Boden mit 2 × 2 Loch in der Mitte."
    },
    {
     "ebene": 5,
     "titel": "Kanäle",
     "text": "Wände 2 hoch. In jeden der 4 Arme an der Außenwand 2 Water Sources; das Wasser fließt 7 Blöcke und endet direkt am Loch."
    },
    {
     "ebene": 6,
     "titel": "Trapdoors",
     "text": "Auf Höhe 2 überall Trapdoors in die obere Blockhälfte setzen (an die Decke klicken), geschlossen lassen."
    },
    {
     "ebene": 7,
     "titel": "Dach und AFK",
     "text": "Komplett dicht machen, kein Licht. AFK-Platz weit genug weg, dass dort Creeper spawnen dürfen, aber innerhalb 128 Blöcken. Am besten hoch über Ozean, dann spawnt sonst kaum etwas."
    }
   ],
   "extras": [],
   "musthaves": [
    "Viele Baublöcke (Boden, Wände, Dach ca. 1000)",
    "ca. 320 Trapdoors (Holz)",
    "Messung der XP-Farm vorher"
   ],
   "ungeprueft": [
    "Das ganze Layout ist selbst aus Wiki-Bausteinen zusammengesetzt (Trapdoor-Decke, Campfire-Kill), nicht von einem getesteten Design übernommen.",
    "Ob die Creeper zuverlässig vom Kanalende ins Loch fallen (Wasser am 7. Block ist schwach).",
    "Spider können auf freien 3 × 3 Flächen weiter spawnen und blockieren evtl. den Schacht.",
    "Mindestabstand AFK-Platz (verbreitet: 24 Blöcke) habe ich im Wiki nicht bestätigt gefunden.",
    "Rate unbekannt, vermutlich deutlich unter Profi-Designs mit Cats."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Tutorial Creeper farming",
     "url": "https://minecraft.wiki/w/Tutorial:Creeper_farming"
    },
    {
     "text": "Minecraft Wiki: Creeper",
     "url": "https://minecraft.wiki/w/Creeper"
    },
    {
     "text": "Minecraft Wiki: Mob spawning",
     "url": "https://minecraft.wiki/w/Mob_spawning"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=5pDWav12IG4",
    "titel": "Minecraft EASY CREEPER Farm Java 1.21/26.4+ Tutorial - 2600+ Gunpowder Per Hour!",
    "kanal": "Vikas Brine"
   }
  },
  {
   "id": "slime",
   "name": "Slime-Farm (Slime Chunk)",
   "kategorie": "Mobs",
   "brauchen": true,
   "kurz": "Unterirdischer Raum in einem Slime Chunk. Slimes jagen einen Iron Golem hinter Glas und sterben dabei auf Campfires. Hopper sammeln die Slimeballs.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "16 × 16 × 7 (genau 1 Chunk)",
   "rate": {
    "text": "keine verlässliche Zahl gefunden",
    "quelle": "Minecraft Wiki nennt keine Rate",
    "geprueft": false
   },
   "schwierigkeit": "Mittel",
   "hinweis": "Der Raum muss exakt auf den Chunk-Grenzen liegen (F3 + G zeigt sie) und unter Y 40. Slimes spawnen dort bei jedem Licht. Nur kleine Slimes droppen Slimeballs (0-2).",
   "legende": {
    "#": {
     "block": "Stone",
     "info": "vorhandener Fels, nur Boden/Decke stehen lassen",
     "umgebung": true
    },
    "e": {
     "block": "Hopper",
     "dir": "O",
     "info": "Hopper-Ring, Richtung Ausgang"
    },
    "s": {
     "block": "Hopper",
     "dir": "S",
     "info": "Hopper-Ring, Richtung Ausgang"
    },
    "v": {
     "block": "Hopper",
     "info": "Ausgang, zeigt nach unten in die Chest"
    },
    "c": {
     "block": "Chest",
     "info": "unter dem Ausgang, über einen Gang von unten erreichbar"
    },
    "f": {
     "block": "Campfire",
     "info": "auf dem Hopper, tötet Slimes, Items fallen in den Hopper"
    },
    "l": {
     "block": "Glass",
     "info": "Golem-Käfig 2 × 2 innen, Slimes dürfen den Golem nicht erreichen"
    }
   },
   "ebenen": [
    {
     "name": "Chest (unter dem Boden)",
     "raster": [
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "##########c#####",
      "################",
      "################",
      "################",
      "################",
      "################"
     ]
    },
    {
     "name": "Hopper-Ring",
     "raster": [
      "################",
      "################",
      "################",
      "################",
      "################",
      "#####eeeees#####",
      "#####s####s#####",
      "#####s####s#####",
      "#####s####s#####",
      "#####s####s#####",
      "#####eeeeev#####",
      "################",
      "################",
      "################",
      "################",
      "################"
     ]
    },
    {
     "name": "Boden mit Campfires",
     "raster": [
      "################",
      "################",
      "################",
      "################",
      "################",
      "#####ffffff#####",
      "#####f####f#####",
      "#####f####f#####",
      "#####f####f#####",
      "#####f####f#####",
      "#####ffffff#####",
      "################",
      "################",
      "################",
      "################",
      "################"
     ]
    },
    {
     "name": "Raum 1 (Golem-Käfig)",
     "raster": [
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
      "......llll......",
      "......l..l......",
      "......l..l......",
      "......llll......",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
     ]
    },
    {
     "name": "Raum 2",
     "raster": [
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
      "......llll......",
      "......l..l......",
      "......l..l......",
      "......llll......",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
     ]
    },
    {
     "name": "Raum 3",
     "raster": [
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
      "......llll......",
      "......l..l......",
      "......l..l......",
      "......llll......",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
     ]
    },
    {
     "name": "Decke",
     "raster": [
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################",
      "################"
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 2,
     "titel": "Slime Chunk finden",
     "text": "Seed vom Server-Besitzer erfragen (/seed geht nur für OPs) und in einem Slime-Chunk-Finder prüfen. Alternativ: Chunk, in dem unter Y 40 Slimes auftauchen."
    },
    {
     "ebene": 2,
     "titel": "Raum ausheben",
     "text": "Den ganzen Chunk 16 × 16 unter Y 40 freigraben, 3 Blöcke Luft über dem Boden (große Slimes sind gut 2 Blöcke hoch)."
    },
    {
     "ebene": 0,
     "titel": "Chest und Zugang",
     "text": "Chest unter den späteren Ausgangs-Hopper, mit einem Gang von unten, damit ihr sie öffnen könnt."
    },
    {
     "ebene": 1,
     "titel": "Hopper-Ring",
     "text": "Ring aus 20 Hoppern 6 × 6 in der Mitte, alle Richtung Ecke Südost, der Eck-Hopper zeigt nach unten in die Chest."
    },
    {
     "ebene": 2,
     "titel": "Campfires",
     "text": "Campfires auf jeden Ring-Hopper; sie liegen im Boden, Slimes rutschen hinein."
    },
    {
     "ebene": 3,
     "titel": "Golem und Käfig",
     "text": "In der 2 × 2 Mitte den Iron Golem bauen (4 Blocks of Iron in T-Form + Carved Pumpkin), dann den Glas-Käfig 3 hoch drumherum. Die Decke schließt ihn oben."
    },
    {
     "ebene": 6,
     "titel": "Umgebung sichern",
     "text": "Höhlen im Umkreis ausleuchten, damit dort nichts anderes spawnt. AFK-Platz innerhalb von 128 Blöcken, sonst despawnen die Slimes."
    }
   ],
   "extras": [
    {
     "item": "Block of Iron",
     "anzahl": 4,
     "info": "Körper des Iron Golem"
    },
    {
     "item": "Carved Pumpkin",
     "anzahl": 1,
     "info": "Kopf des Iron Golem"
    }
   ],
   "musthaves": [
    "Seed oder sicher gefundener Slime Chunk",
    "100 Iron Ingots für Hopper, 36 für den Golem",
    "Shovel/Pickaxe mit Efficiency zum Ausheben"
   ],
   "ungeprueft": [
    "Dass Slimes den Golem hinter Glas verfolgen und dabei auf die Campfires springen. Prinzip laut Wiki (Golem lockt, Campfire tötet), Layout selbst entworfen.",
    "Hopper unter Campfire sammelt die Drops (Wiki nennt das für Soul Campfire auf Soul Sand, Campfire auf Hopper nicht ausdrücklich).",
    "Rate und ob eine Spawn-Ebene reicht; mehr Ebenen bräuchten einen Weg nach unten zum Golem."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Slime",
     "url": "https://minecraft.wiki/w/Slime"
    },
    {
     "text": "Minecraft Wiki: Tutorial Slime farming",
     "url": "https://minecraft.wiki/w/Tutorial:Slime_farming"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=j_BPhn7nVw4",
    "titel": "OP yet Simple Slime farm [TUTORIAL] 1.21.0-26.3+",
    "kanal": "Rays Works"
   }
  },
  {
   "id": "kelp",
   "name": "Kelp-Farm (Brennstoff)",
   "kategorie": "Ressourcen",
   "brauchen": true,
   "kurz": "Observer merkt, wenn Kelp wächst, Piston schneidet es ab. Ein Wasserstrom oben trägt die Items in einen Hopper. Dried Kelp Blocks sind Brennstoff für 20 Items.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "11 × 5 × 4 je Modul (3 Pflanzen)",
   "rate": {
    "text": "gering je Modul; Kelp wächst mit 14 % je Random Tick",
    "quelle": "Minecraft Wiki: Tutorial Kelp farming",
    "geprueft": false
   },
   "schwierigkeit": "Mittel",
   "hinweis": "Kelp steht nur in jeder zweiten Spalte, damit jeder Redstone Dust allein liegt und seinen Piston direkt ansteuert. Für mehr Ertrag das Modul seitlich wiederholen.",
   "legende": {
    "#": {
     "block": "Stone Bricks"
    },
    "o": {
     "block": "Observer",
     "dir": "S",
     "info": "Gesicht zum unteren Kelp-Block"
    },
    "p": {
     "block": "Piston",
     "dir": "S",
     "info": "zeigt auf den 2. Kelp-Block"
    },
    "x": {
     "block": "Redstone Dust",
     "info": "einzeln, als Kreuz lassen"
    },
    "k": {
     "block": "Kelp",
     "info": "in Water Source pflanzen, Boden: Sand, Dirt oder Gravel"
    },
    "g": {
     "block": "Water",
     "info": "Source; hier wächst das Kelp hinein"
    },
    "w": {
     "block": "Water",
     "info": "Source"
    },
    "~": {
     "block": "Water",
     "wachstum": true,
     "info": "Strom, fließt von selbst"
    },
    "W": {
     "block": "Water",
     "info": "Source des Stroms"
    },
    "h": {
     "block": "Hopper",
     "dir": "O",
     "info": "Ende des Stroms, in die Chest"
    },
    "n": {
     "block": "Hopper",
     "dir": "N",
     "info": "in den anderen Hopper"
    },
    "c": {
     "block": "Chest"
    },
    "l": {
     "block": "Glass"
    },
    "d": {
     "block": "Sand",
     "info": "Boden unter dem Kelp"
    }
   },
   "ebenen": [
    {
     "name": "Boden",
     "raster": [
      "###########",
      "###########",
      "##d#d#d####",
      "###########",
      "###########"
     ]
    },
    {
     "name": "Kelp + Observer",
     "raster": [
      "###########",
      "##o#o#o####",
      "#wkwkwkw###",
      "#wwwwwww###",
      "lllllllllll"
     ]
    },
    {
     "name": "Pistons + Redstone",
     "raster": [
      "..x.x.x....",
      "##p#p#p####",
      "#wgwgwgwhc#",
      "#wwwwwwwn##",
      "lllllllllll"
     ]
    },
    {
     "name": "Wasserstrom",
     "raster": [
      "...........",
      "###########",
      "#W~~~~~~~.#",
      "#W~~~~~~~##",
      "lllllllllll"
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Becken",
     "text": "Boden aus Baublöcken, unter den drei Kelp-Spalten Sand."
    },
    {
     "ebene": 1,
     "titel": "Wasser und Kelp",
     "text": "Zwei Reihen Water Sources (Kelp-Reihe und die Reihe davor). Kelp in die Spalten 3, 5, 7 pflanzen. Observer dahinter, Gesicht zum Kelp."
    },
    {
     "ebene": 2,
     "titel": "Pistons",
     "text": "Pistons auf die Observer, Kopf zum Kelp. Auf jeden Block hinter einem Observer einen einzelnen Redstone Dust. Water Sources auch auf dieser Höhe auffüllen. Am Ostende Hopper und Chest."
    },
    {
     "ebene": 3,
     "titel": "Strom",
     "text": "Oben ein Strom von West nach Ost über beide Reihen. Er endet über den Hoppern. Weil es dort nur fließendes Wasser ist, wächst Kelp nicht höher als 2."
    },
    {
     "ebene": 3,
     "titel": "Trocknen",
     "text": "Kelp im Furnace trocknen, 9 Dried Kelp zu einem Dried Kelp Block craften (brennt 20 Items)."
    }
   ],
   "extras": [
    {
     "item": "Kelp",
     "anzahl": 3,
     "info": "aus dem Ozean"
    }
   ],
   "musthaves": [
    "Nether Quartz für Observer",
    "Furnace zum Trocknen",
    "Lohnt nur, wenn ihr viel schmelzt"
   ],
   "ungeprueft": [
    "Dass Kelp nicht in fließendes Wasser wächst und so bei Höhe 2 bleibt.",
    "Dass der Observer am unteren Kelp-Block bei jedem Nachwachsen auslöst (Prinzip laut Wiki).",
    "Dass Items aus der Kelp-Reihe nach oben in den Strom steigen und am Ende im Hopper landen.",
    "Redstone Dust als Kreuz powert den Piston davor (Standardverhalten, nicht im Wiki nachgelesen)."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Tutorial Kelp farming",
     "url": "https://minecraft.wiki/w/Tutorial:Kelp_farming"
    },
    {
     "text": "Minecraft Wiki: Dried Kelp Block",
     "url": "https://minecraft.wiki/w/Dried_Kelp_Block"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=s_0d5Jw4MrM",
    "titel": "AFK Kelp Farm in Minecraft Java 26.4+ (6000+ per hour)",
    "kanal": "ReytGood"
   }
  },
  {
   "id": "crops",
   "name": "Crop-Farm mit Farmer-Villager",
   "kategorie": "Ressourcen",
   "brauchen": true,
   "kurz": "Ein Farmer-Villager erntet und pflanzt neu. Ist sein Inventar voll, bleiben Items liegen und Hopper unter dem Farmland sammeln sie.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "9 × 9 × 4",
   "rate": {
    "text": "keine verlässliche Zahl gefunden",
    "quelle": "-",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "48 Hopper = 240 Iron. Farmer ernten Wheat, Carrots, Potatoes und Beetroots. Wasser bewässert Farmland bis 4 Blöcke weit (auch diagonal), das 7 × 7-Feld mit Wasser in der Mitte ist komplett drin.",
   "legende": {
    "#": {
     "block": "Stone Bricks"
    },
    "e": {
     "block": "Hopper",
     "dir": "O"
    },
    "s": {
     "block": "Hopper",
     "dir": "S"
    },
    "c": {
     "block": "Chest"
    },
    "f": {
     "block": "Farmland",
     "info": "Dirt mit Hoe bearbeiten"
    },
    "w": {
     "block": "Water",
     "info": "Source"
    },
    "z": {
     "block": "Carrots",
     "wachstum": true,
     "info": "einmal pflanzen, der Farmer pflanzt nach"
    },
    "F": {
     "block": "Oak Fence"
    },
    "p": {
     "block": "Composter",
     "info": "Arbeitsplatz des Farmers; Block darüber verhindert Rausspringen"
    }
   },
   "ebenen": [
    {
     "name": "Hopper",
     "raster": [
      ".........",
      ".eeeeees.",
      ".eeeeees.",
      ".eeeeees.",
      ".ees#ees.",
      ".eeeeees.",
      ".eeeeees.",
      ".eeeeees.",
      ".......c."
     ]
    },
    {
     "name": "Farmland",
     "raster": [
      "#########",
      "#fffffff#",
      "#fffffff#",
      "#fffffff#",
      "#fffwfff#",
      "#fffffff#",
      "#fffffff#",
      "#fffffff#",
      "#######.#"
     ]
    },
    {
     "name": "Pflanzen + Zaun",
     "raster": [
      "FFFFFFFFF",
      "FzzzzzzzF",
      "FzzzzzzzF",
      "FzzzzzzzF",
      "pzzz.zzzF",
      "FzzzzzzzF",
      "FzzzzzzzF",
      "FzzzzzzzF",
      "FFFFFFFFF"
     ]
    },
    {
     "name": "Deckel über Composter",
     "raster": [
      ".........",
      ".........",
      ".........",
      ".........",
      "#........",
      ".........",
      ".........",
      ".........",
      "........."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Hopper-Teppich",
     "text": "7 × 7 Hopper, alle Reihen nach Osten, die Ostspalte nach Süden in die Chest. In der Mitte ein Block statt Hopper (Wasser darüber), die Hopper links davon leiten nach Süden um."
    },
    {
     "ebene": 1,
     "titel": "Farmland",
     "text": "Dirt auf die Hopper, mit der Hoe zu Farmland machen, Water Source in die Mitte. Über der Chest Luft lassen."
    },
    {
     "ebene": 2,
     "titel": "Zaun und Composter",
     "text": "Zaun rundum, an einer Seite ein Composter (macht den Villager zum Farmer), darüber ein Block."
    },
    {
     "ebene": 2,
     "titel": "Villager rein",
     "text": "Einen arbeitslosen Villager reinbringen (Boat oder Minecart), Carrots pflanzen. Er wird zum Farmer, sobald er den Composter beansprucht."
    }
   ],
   "extras": [
    {
     "item": "Villager",
     "anzahl": 1,
     "info": "arbeitslos oder schon Farmer"
    },
    {
     "item": "Carrot",
     "anzahl": 48,
     "info": "zum ersten Pflanzen"
    }
   ],
   "musthaves": [
    "240 Iron für 48 Hopper",
    "Licht 9+ für das Wachstum (Himmel oder Lampen)",
    "Zombies fernhalten (beleuchten, Zaun)"
   ],
   "ungeprueft": [
    "Hopper unter Farmland sammeln Items, die auf dem Farmland liegen (Farmland ist kein voller Block; Wiki bestätigt das ausdrücklich nur für die Hopper-Minecart-Variante).",
    "Dass der Farmer Items liegen lässt, sobald sein Inventar voll ist, statt sie zu kompostieren.",
    "Villager können Farmland durch Springen zertrampeln (Wiki), solange mob_griefing an ist. Ob das hier stört, im Spiel prüfen."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Villager",
     "url": "https://minecraft.wiki/w/Villager"
    },
    {
     "text": "Minecraft Wiki: Farmland",
     "url": "https://minecraft.wiki/w/Farmland"
    },
    {
     "text": "Minecraft Wiki: Tutorial Bone Meal farming (Villager-Farm)",
     "url": "https://minecraft.wiki/w/Tutorial:Bone_meal_farming"
    },
    {
     "text": "Minecraft Wiki: Hopper",
     "url": "https://minecraft.wiki/w/Hopper"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=QXcquTk3W_k",
    "titel": "Auto Crop Farm Minecraft 1.21+ Java | Wheat, Carrot, Potatoes, Beets",
    "kanal": "LaZ1en Farms"
   }
  },
  {
   "id": "breeder",
   "name": "Villager-Breeder",
   "kategorie": "Villager",
   "brauchen": true,
   "kurz": "Zwei Villager mit Betten und einem Farmer, der Carrots erntet und teilt. Babys laufen durch eine 1 Block hohe Lücke raus, Erwachsene passen nicht durch.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "7 × 10 × 3",
   "rate": {
    "text": "max. 1 Baby je 5 min Abkühlzeit",
    "quelle": "Minecraft Wiki: Villager (5 min Cooldown)",
    "geprueft": true
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Zuchtbereit ab 12 Nahrungspunkten (3 Bread oder 12 Carrots/Potatoes/Beetroots). Jedes Baby braucht ein freies Bett mit 2 Blöcken Luft darüber, erreichbar innerhalb 48 Blöcken. Beschäftigte Villager züchten nicht während der Arbeitszeit.",
   "legende": {
    "#": {
     "block": "Stone Bricks"
    },
    "f": {
     "block": "Farmland"
    },
    "w": {
     "block": "Water",
     "info": "Source, bewässert die Reihe"
    },
    "z": {
     "block": "Carrots",
     "wachstum": true,
     "info": "einmal pflanzen"
    },
    "p": {
     "block": "Composter",
     "info": "Arbeitsplatz Farmer, Block darüber"
    },
    "b": {
     "block": "Red Bed",
     "info": "Kopfteil Richtung Norden"
    },
    "e": {
     "block": "Red Bed",
     "wachstum": true,
     "info": "Fußteil, gehört zum Bett"
    },
    "F": {
     "block": "Oak Fence",
     "info": "Auslauf für die Babys"
    }
   },
   "ebenen": [
    {
     "name": "Boden",
     "raster": [
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######",
      "#######"
     ]
    },
    {
     "name": "Feld, Betten, Wände",
     "raster": [
      "###p###",
      "#ffwff#",
      "#.....#",
      "#.....#",
      "#b.b.b#",
      "#e.e.e#",
      "###.###",
      "F.....F",
      "F.....F",
      "FFFFFFF"
     ]
    },
    {
     "name": "Pflanzen + Wand oben",
     "raster": [
      "#######",
      "#zz.zz#",
      "#.....#",
      "#.....#",
      "#.....#",
      "#.....#",
      "#######",
      ".......",
      ".......",
      "......."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Boden",
     "text": "Fläche 7 × 10."
    },
    {
     "ebene": 1,
     "titel": "Raum",
     "text": "Wände 2 hoch um einen 5 × 5 Raum. Hinten eine Reihe Farmland mit Water Source in der Mitte, Composter in der Rückwand. Drei Betten mit Abstand."
    },
    {
     "ebene": 1,
     "titel": "Baby-Ausgang",
     "text": "In der Südwand unten eine Lücke 1 breit, 1 hoch (oben bleibt ein Block). Davor ein Zaun-Auslauf, aus dem ihr die Babys holt."
    },
    {
     "ebene": 2,
     "titel": "Villager rein",
     "text": "Zwei Villager reinbringen (einer wird über den Composter Farmer), Carrots pflanzen. Anfangs Bread oder Carrots zuwerfen."
    }
   ],
   "extras": [
    {
     "item": "Villager",
     "anzahl": 2,
     "info": "per Boat oder Minecart"
    },
    {
     "item": "Carrot",
     "anzahl": 4
    }
   ],
   "musthaves": [
    "Zombies fernhalten (beleuchten)",
    "Betten müssen frei sein: Babys belegen sie, darum 3 Betten"
   ],
   "ungeprueft": [
    "Babys passen durch eine 1 hohe Lücke, Erwachsene nicht (Hitbox-Höhen nicht im Wiki nachgelesen).",
    "Babys könnten die Betten dauerhaft belegen, solange sie im Raum sind; die Lücke soll sie rausführen.",
    "Ob ein Farmer mit nur 4 Feldern genug Carrots für das Teilen (ab 24 Nahrungspunkten) sammelt."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Villager",
     "url": "https://minecraft.wiki/w/Villager"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=oSoEW_UUsWI",
    "titel": "BEST Villager Breeder in Minecraft 26.4+ Tutorial",
    "kanal": "ReytGood"
   }
  },
  {
   "id": "trading",
   "name": "Trading Hall",
   "kategorie": "Villager",
   "brauchen": true,
   "kurz": "Jeder Villager steht in einer 1 × 1-Zelle, sein Arbeitsblock direkt davor. Ihr handelt über den Arbeitsblock hinweg, raus kann er nicht.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "9 × 4 × 4 je Modul (4 Villager)",
   "rate": {
    "text": "-",
    "quelle": "-",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Ein Villager behält seinen Beruf für immer, sobald ihr einmal mit ihm gehandelt habt. Vorher könnt ihr den Arbeitsblock abbauen und neu setzen, bis die Angebote passen (z. B. Mending beim Librarian).",
   "legende": {
    "#": {
     "block": "Stone Bricks"
    },
    "j": {
     "block": "Lectern",
     "info": "Arbeitsblock je Beruf, z. B. Lectern = Librarian"
    },
    "l": {
     "block": "Glass",
     "info": "Trennwand, damit ihr die Nachbarn seht"
    }
   },
   "ebenen": [
    {
     "name": "Boden",
     "raster": [
      "#########",
      "#########",
      "#########",
      "#########"
     ]
    },
    {
     "name": "Füße + Arbeitsblock",
     "raster": [
      "#########",
      "#.#.#.#.#",
      "#j#j#j#j#",
      "........."
     ]
    },
    {
     "name": "Kopf + Handelslücke",
     "raster": [
      "#########",
      "l.l.l.l.l",
      "l.l.l.l.l",
      "........."
     ]
    },
    {
     "name": "Deckel",
     "raster": [
      "#########",
      "#########",
      "#########",
      "........."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 1,
     "titel": "Zellen",
     "text": "Je Villager eine Zelle 1 breit, 2 hoch. Davor auf Fußhöhe der Arbeitsblock."
    },
    {
     "ebene": 2,
     "titel": "Handelslücke",
     "text": "Über dem Arbeitsblock bleibt genau 1 Block frei, darüber ein Block. So kommt ihr an den Villager, er aber nicht raus."
    },
    {
     "ebene": 3,
     "titel": "Villager einsetzen",
     "text": "Villager von oben reinlassen (Deckel zuletzt) oder per Minecart/Boat bringen. Er beansprucht den Arbeitsblock vor sich (innerhalb 2 Blöcken)."
    }
   ],
   "extras": [
    {
     "item": "Villager",
     "anzahl": 4,
     "info": "je Modul, aus dem Breeder"
    }
   ],
   "musthaves": [
    "Villager-Breeder",
    "Paper und Books für den Librarian (Sugar Cane)",
    "Zellen gegen Zombies abschotten"
   ],
   "ungeprueft": [
    "Ob der Villager über den Arbeitsblock springen kann (Lücke darüber nur 1 Block). Bei Composter/Smithing Table genauso testen.",
    "Zombie-Heilung für Rabatte: im Wiki bestätigt, dass geheilte Villager Rabatte geben; Ablauf nicht beschrieben."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Villager",
     "url": "https://minecraft.wiki/w/Villager"
    },
    {
     "text": "Minecraft Wiki: Lectern",
     "url": "https://minecraft.wiki/w/Lectern"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=eoIkrPqs1Hg",
    "titel": "The ONLY Villager Trading Hall you'll ever need! - Minecraft 1.21/26.1+",
    "kanal": "Slashpixel"
   }
  },
  {
   "id": "honey",
   "name": "Honeycomb-Farm (Bees)",
   "kategorie": "Ressourcen",
   "brauchen": true,
   "kurz": "Ein Observer merkt jede Honig-Stufe, ein Dispenser mit Shears erntet, sobald der Beehive voll ist. Honeycomb fällt in den Hopper darunter.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "5 × 5 × 3",
   "rate": {
    "text": "3 Honeycomb je voller Beehive",
    "quelle": "Minecraft Wiki: Beehive / Tutorial Honey farming",
    "geprueft": true
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Ein Beehive fasst 3 Bees. Ernte per Dispenser macht die Bees nicht wütend, Campfire nicht nötig. Honeycomb braucht ihr u. a. für Beehives.",
   "legende": {
    "#": {
     "block": "Grass Block",
     "info": "Boden für Blumen"
    },
    "H": {
     "block": "Beehive"
    },
    "d": {
     "block": "Dispenser",
     "info": "zeigt nach unten auf den Beehive, voller Shears"
    },
    "o": {
     "block": "Observer",
     "dir": "W",
     "info": "Gesicht zum Beehive"
    },
    "b": {
     "block": "Stone Bricks",
     "info": "wird vom Observer gepowert"
    },
    "x": {
     "block": "Redstone Dust",
     "info": "Linie zum Dispenser"
    },
    "h": {
     "block": "Hopper",
     "dir": "W",
     "info": "unter dem Beehive, in die Chest"
    },
    "c": {
     "block": "Chest"
    },
    "r": {
     "block": "Poppy",
     "info": "Blumen in der Nähe"
    }
   },
   "ebenen": [
    {
     "name": "Hopper + Chest",
     "raster": [
      "#####",
      "#####",
      "#ch##",
      "#####",
      "#####"
     ]
    },
    {
     "name": "Beehive + Observer",
     "raster": [
      "r.r.r",
      ".....",
      "..Hob",
      ".....",
      "r.r.r"
     ]
    },
    {
     "name": "Dispenser + Redstone",
     "raster": [
      ".....",
      ".....",
      "..dxx",
      ".....",
      "....."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Sammeln",
     "text": "Hopper unter den späteren Beehive, zeigt nach Westen in eine Chest. Über der Chest Luft lassen."
    },
    {
     "ebene": 1,
     "titel": "Beehive und Observer",
     "text": "Beehive auf den Hopper (Eingang frei lassen). Östlich daneben Observer mit Gesicht zum Beehive, dahinter ein Block."
    },
    {
     "ebene": 2,
     "titel": "Dispenser",
     "text": "Dispenser direkt auf den Beehive, zeigt nach unten, mit Shears füllen. Redstone Dust auf Block und Observer, die Linie endet am Dispenser."
    },
    {
     "ebene": 1,
     "titel": "Bees",
     "text": "Bees mit Blumen in der Hand herlocken oder mit Lead bringen; Blumen rundherum pflanzen."
    }
   ],
   "extras": [
    {
     "item": "Shears",
     "anzahl": 9,
     "info": "Dispenser voll machen"
    },
    {
     "item": "Bee",
     "anzahl": 3
    }
   ],
   "musthaves": [
    "Bee Nest finden: in Meadows an jedem Baum, in Plains und Cherry Grove an 5 % der Bäume",
    "Erste Honeycomb vom wilden Nest: Campfire bis 5 Blöcke darunter beruhigt die Bees, dann bei voller Stufe scheren"
   ],
   "ungeprueft": [
    "Dispenser oben, Hive \"nach unten\" geerntet: Wiki-Design nutzt Dispenser seitlich; von oben sollte gleich funktionieren.",
    "Redstone Dust auf dem Observer setzbar und Linie powert den Dispenser.",
    "Dass ein Dispenser mit Shears bei nicht vollem Beehive nichts auswirft (Wiki: Observer-Variante funktioniert für Honeycomb)."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Tutorial Honey farming",
     "url": "https://minecraft.wiki/w/Tutorial:Honey_farming"
    },
    {
     "text": "Minecraft Wiki: Beehive",
     "url": "https://minecraft.wiki/w/Beehive"
    },
    {
     "text": "Minecraft Wiki: Bee Nest",
     "url": "https://minecraft.wiki/w/Bee_Nest"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=LThgDUhlE9c",
    "titel": "Minecraft Honey Farm 1.21.11 - 26.1+ - BEST DESIGN",
    "kanal": "moretingz"
   }
  },
  {
   "id": "gold",
   "name": "Gold-Farm",
   "typ": "info",
   "kategorie": "Mobs",
   "brauchen": false,
   "kurz": "Zombified Piglins im Nether für Gold und XP. Für euer Setup nicht empfohlen.",
   "geprueft": false,
   "version": "Java 26.3",
   "fazit": "Nicht bauen: Gold-Farmen leben von sehr vielen Mobs gleichzeitig, das ist für das MacBook mit 8 GB zu viel. Gold lieber aus Nether-Gold-Ore und Badlands.",
   "abschnitte": [
    {
     "titel": "Warum nicht",
     "punkte": [
      "Hohe Entity-Last (viele Zombified Piglins)",
      "Großer Bau im Nether",
      "Nutzen für euch: v. a. Bartering (Gravel, Ender Pearls), aktuell kein Engpass"
     ]
    }
   ],
   "ungeprueft": [
    "Kein konkretes Design geprüft, Einschätzung zur Last ist allgemein."
   ],
   "quellen": [
    {
     "text": "Sportskeeda: 10 useful farms (Gold Farm)",
     "url": "https://sportskeeda.com/minecraft/useful-farms-every-minecraft-player-needs"
    }
   ]
  },
  {
   "id": "sugarcane",
   "name": "Sugarcane (Muster)",
   "kurz": "Muster-Layout, um die Ansicht zu zeigen. Eure Sugarcane-Farm läuft schon. Observer + Pistons ernten, sobald das Zuckerrohr 3 hoch ist.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "8 × 5 × 5 Blöcke je Modul (12 Pflanzen)",
   "rate": {
    "text": "ca. 1 Stack in 30 min bei 60 Pflanzen",
    "quelle": "Beobachtung Öllöp, eigene Rechnung ca. 99 je 30 min",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Ausschnitt: 1 Modul mit 12 Pflanzen. Für 60 Plätze 5 Module nebeneinander oder die Reihen auf 30 verlängern.",
   "legende": {
    "#": {
     "block": "Stone Bricks",
     "info": "beliebiger Baublock"
    },
    "h": {
     "block": "Hopper",
     "dir": "O",
     "info": "zeigt in Richtung Chest"
    },
    "c": {
     "block": "Chest"
    },
    "m": {
     "block": "Mud",
     "info": "Hopper darunter sammeln durch Mud hindurch"
    },
    "w": {
     "block": "Water",
     "info": "Source-Blöcke"
    },
    "s": {
     "block": "Sugar Cane",
     "info": "pflanzen"
    },
    "g": {
     "block": "Sugar Cane",
     "wachstum": true,
     "info": "wächst nach"
    },
    "p": {
     "block": "Piston",
     "dir": "S",
     "info": "zeigt aufs Zuckerrohr"
    },
    "q": {
     "block": "Piston",
     "dir": "N",
     "info": "zeigt aufs Zuckerrohr"
    },
    "o": {
     "block": "Observer",
     "dir": "S",
     "info": "Gesicht zum Zuckerrohr"
    },
    "u": {
     "block": "Observer",
     "dir": "N",
     "info": "Gesicht zum Zuckerrohr"
    }
   },
   "ebenen": [
    {
     "name": "Sammel-Ebene",
     "raster": [
      "........",
      ".hhhhhhc",
      "########",
      ".hhhhhhc",
      "........"
     ]
    },
    {
     "name": "Boden und Wasser",
     "raster": [
      "........",
      ".mmmmmm.",
      "#wwwwww#",
      ".mmmmmm.",
      "........"
     ]
    },
    {
     "name": "Zuckerrohr pflanzen",
     "raster": [
      ".######.",
      ".ssssss.",
      "........",
      ".ssssss.",
      ".######."
     ]
    },
    {
     "name": "Pistons",
     "raster": [
      ".pppppp.",
      ".gggggg.",
      "........",
      ".gggggg.",
      ".qqqqqq."
     ]
    },
    {
     "name": "Observer",
     "raster": [
      ".oooooo.",
      ".gggggg.",
      "........",
      ".gggggg.",
      ".uuuuuu."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Sammel-Ebene legen",
     "text": "Zwei Reihen à 6 Hopper, jeweils in eine Chest am Ostende. Dazwischen eine Reihe Baublöcke als Boden für das Wasser. Über den Chests frei lassen, sonst gehen sie nicht auf."
    },
    {
     "ebene": 1,
     "titel": "Mud und Wasserrinne",
     "text": "Mud direkt auf die Hopper. In die Mitte eine Wasserrinne, an den Enden mit Baublöcken abschließen, damit nichts ausläuft."
    },
    {
     "ebene": 2,
     "titel": "Zuckerrohr pflanzen",
     "text": "Sugar Cane auf jeden Mud-Block. Außen eine Reihe Baublöcke als Stütze für die Pistons darüber."
    },
    {
     "ebene": 3,
     "titel": "Pistons setzen",
     "text": "Pistons auf Höhe des zweiten Zuckerrohr-Blocks, Kopf zeigt aufs Zuckerrohr. Der unterste Block bleibt stehen und wächst nach."
    },
    {
     "ebene": 4,
     "titel": "Observer setzen",
     "text": "Observer auf die Pistons, Gesicht zum Zuckerrohr. Sobald es 3 hoch ist, feuert der Piston."
    },
    {
     "ebene": 4,
     "titel": "Testen",
     "text": "In der Nähe bleiben (Simulation Distance) und prüfen, ob Items in den Chests ankommen. Ergebnis hier eintragen."
    }
   ],
   "extras": [
    {
     "item": "Water Bucket",
     "anzahl": 1,
     "info": "aus einer Infinite Water Source nachfüllen"
    }
   ],
   "musthaves": [
    "Iron: 5 Ingots je Hopper, also eher früh die Iron-Farm anzapfen",
    "Nether Quartz für die Observer (Nether-Zugang nötig)",
    "Mud: Water Bottle auf Dirt anwenden",
    "Farm muss in der Simulation Distance des Servers liegen, sonst wächst nichts"
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Tutorial Sugar cane farming",
     "url": "https://minecraft.wiki/w/Tutorial:Sugar_cane_farming"
    }
   ],
   "ungeprueft": [
    "Ganzes Layout ist ein Muster, nicht eure echte Farm und nicht im Spiel getestet",
    "Ertrag ist eine Schätzung"
   ],
   "kategorie": "Ressourcen",
   "brauchen": false,
   "video": {
    "url": "https://www.youtube.com/watch?v=8qBbilXqA98",
    "titel": "Sugarcane Farm Minecraft 26.4+ [JAVA & BEDROCK]",
    "kanal": "ReytGood"
   }
  },
  {
   "id": "ice",
   "name": "Eisfarm (Ice, Packed Ice)",
   "kategorie": "Ressourcen",
   "brauchen": true,
   "kurz": "Flaches Wasserbecken unter freiem Himmel in einem verschneiten Biom. Jede zweite Reihe ist mit Slabs abgedeckt und friert nie, sie füllt die geernteten Reihen sofort wieder auf.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "13 × 13 × 3",
   "rate": {
    "text": "55 Ice pro Ernte, Nachfrieren dauert (keine Zahl gefunden)",
    "quelle": "eigene Zählung: 5 offene Reihen × 11; Frieren läuft über Random Ticks",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Nur in verschneiten Biomen (z. B. Snowy Taiga beim Weihnachtsdorf). Ernten nur mit Silk Touch Pickaxe, ohne Silk Touch wird Ice wieder zu Wasser und droppt nichts. 9 Ice = 1 Packed Ice, 9 Packed Ice = 1 Blue Ice. Kein Licht ≥ 10 in der Nähe.",
   "legende": {
    "d": {
     "block": "Dirt",
     "info": "Boden, beliebiger fester Block"
    },
    "p": {
     "block": "Spruce Planks",
     "info": "Rand, hält das Wasser"
    },
    "w": {
     "block": "Water",
     "info": "offene Reihe: friert zu Ice, hier ernten"
    },
    "u": {
     "block": "Water",
     "info": "abgedeckte Reihe: friert nie, füllt Lücken wieder auf"
    },
    "s": {
     "block": "Spruce Slab",
     "info": "untere Hälfte, über der abgedeckten Reihe; nimmt den Himmel weg, ihr lauft darauf"
    }
   },
   "ebenen": [
    {
     "name": "Boden",
     "raster": [
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd",
      "ddddddddddddd"
     ]
    },
    {
     "name": "Becken",
     "raster": [
      "ppppppppppppp",
      "puuuuuuuuuuup",
      "pwwwwwwwwwwwp",
      "puuuuuuuuuuup",
      "pwwwwwwwwwwwp",
      "puuuuuuuuuuup",
      "pwwwwwwwwwwwp",
      "puuuuuuuuuuup",
      "pwwwwwwwwwwwp",
      "puuuuuuuuuuup",
      "pwwwwwwwwwwwp",
      "puuuuuuuuuuup",
      "ppppppppppppp"
     ]
    },
    {
     "name": "Abdeckung",
     "raster": [
      ".............",
      ".sssssssssss.",
      ".............",
      ".sssssssssss.",
      ".............",
      ".sssssssssss.",
      ".............",
      ".sssssssssss.",
      ".............",
      ".sssssssssss.",
      ".............",
      ".sssssssssss.",
      "............."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Platz wählen",
     "text": "Offene Fläche im verschneiten Biom, nichts darüber (Bäume, Dächer). Fackeln und Lanterns mehr als ein paar Blöcke weg, Licht ab 10 verhindert Frieren."
    },
    {
     "ebene": 0,
     "titel": "Boden",
     "text": "13 × 13 Boden aus beliebigen festen Blöcken."
    },
    {
     "ebene": 1,
     "titel": "Rand",
     "text": "Ring aus Spruce Planks, 1 hoch. Innen bleibt ein Becken 11 × 11, 1 tief."
    },
    {
     "ebene": 1,
     "titel": "Wasser",
     "text": "In jeder Reihe jeden zweiten Block Wasser setzen. Die Lücken dazwischen werden von selbst zu Quellen (zwei Nachbar-Quellen)."
    },
    {
     "ebene": 2,
     "titel": "Abdeckung",
     "text": "Über jede zweite Reihe (die mit u) Spruce Slabs in der unteren Hälfte. Darunter friert nichts, weil der Himmel fehlt."
    },
    {
     "ebene": 1,
     "titel": "Ernten",
     "text": "Warten, bis die offenen Reihen zugefroren sind. Mit Silk Touch abbauen. Jede Lücke hat oben und unten eine Quelle und wird sofort wieder Wasser, das neu friert."
    }
   ],
   "extras": [
    {
     "item": "Silk Touch Pickaxe",
     "anzahl": 1,
     "info": "Pflicht, sonst gibt es kein Ice"
    }
   ],
   "musthaves": [
    "Verschneites Biom (beim Weihnachtsdorf vorhanden)",
    "Silk Touch Pickaxe",
    "Wasser-Eimer"
   ],
   "ungeprueft": [
    "Dass die offenen Reihen vom Rand her durchfrieren (Wiki: Wasser friert nur neben einem Nicht-Wasser-Block; Ice selbst zählt dann als Nachbar). Layout selbst angepasst.",
    "Wie schnell es nachfriert. Hängt von randomTickSpeed ab und läuft nur, wenn jemand in der Nähe ist.",
    "Ob Spruce Slabs als Abdeckung reichen (Wiki: Wasser braucht direkte Sicht zum Himmel zum Frieren)."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Tutorial:Ice farming",
     "url": "https://minecraft.wiki/w/Tutorial:Ice_farming"
    },
    {
     "text": "Minecraft Wiki: Ice",
     "url": "https://minecraft.wiki/w/Ice"
    },
    {
     "text": "Minecraft Wiki: Packed Ice",
     "url": "https://minecraft.wiki/w/Packed_Ice"
    },
    {
     "text": "Minecraft Wiki: Blue Ice",
     "url": "https://minecraft.wiki/w/Blue_Ice"
    },
    {
     "text": "Minecraft Wiki: Water (Quellen)",
     "url": "https://minecraft.wiki/w/Water"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=wVn4T7OcRkA",
    "titel": "Minecraft Ice Farm Java 1.21.10",
    "kanal": "MC Farmz"
   }
  },
  {
   "id": "smelter",
   "name": "Ofen-Reihe (8 Furnaces)",
   "kategorie": "Ressourcen",
   "brauchen": true,
   "kurz": "Acht Furnaces nebeneinander. Oben Kisten mit Erz oder Sand, hinten Kisten mit Brennstoff, unten sammeln Hopper alles in eine Kiste. Schmilzt 8-mal so schnell wie ein Ofen.",
   "geprueft": false,
   "version": "Java 26.3",
   "groesse": "9 × 3 × 4",
   "rate": {
    "text": "bis 48 Items pro Minute",
    "quelle": "Minecraft Wiki: 1 Item pro 10 s je Furnace, × 8",
    "geprueft": false
   },
   "schwierigkeit": "Einfach",
   "hinweis": "Hopper von oben füllt das Schmelzfach, Hopper von der Seite das Brennstofffach, Hopper unten zieht das Ergebnis. Brennstoff: Block of Coal 80 Items, Dried Kelp Block 20 (passt zur Kelp-Farm), Lava Bucket 100. Für Stone Bricks: Cobblestone rein, Stone raus. Vereinfachte Form des verbreiteten \"Super Smelter\".",
   "legende": {
    "h": {
     "block": "Hopper",
     "dir": "O",
     "info": "Ausgabe, Kette nach Osten in die Kiste"
    },
    "c": {
     "block": "Chest",
     "info": "Ergebnis-Kiste, im Boden versenkt"
    },
    "f": {
     "block": "Hopper",
     "dir": "S",
     "info": "Brennstoff, zeigt von hinten in den Furnace"
    },
    "F": {
     "block": "Furnace",
     "dir": "S",
     "info": "Front zu euch"
    },
    "v": {
     "block": "Hopper",
     "info": "zeigt nach unten in den Furnace (Schmelzfach)"
    },
    "k": {
     "block": "Chest",
     "info": "Brennstoff-Kiste (je 2 nebeneinander = Doppelkiste)"
    },
    "i": {
     "block": "Chest",
     "info": "Eingabe-Kiste für Erz, Sand, Cobblestone"
    }
   },
   "ebenen": [
    {
     "name": "Ausgabe (im Boden)",
     "raster": [
      ".........",
      "hhhhhhhhc",
      "........."
     ]
    },
    {
     "name": "Furnaces",
     "raster": [
      "ffffffff.",
      "FFFFFFFF.",
      "........."
     ]
    },
    {
     "name": "Hopper oben",
     "raster": [
      "kkkkkkkk.",
      "vvvvvvvv.",
      "........."
     ]
    },
    {
     "name": "Eingabe-Kisten",
     "raster": [
      ".........",
      "iiiiiiii.",
      "........."
     ]
    }
   ],
   "schritte": [
    {
     "ebene": 0,
     "titel": "Ausgabe",
     "text": "Graben 9 lang, 1 tief. 8 Hopper als Kette nach Osten, am Ende eine Chest. Hopper so setzen: mit Shift auf den nächsten Hopper klicken."
    },
    {
     "ebene": 1,
     "titel": "Furnaces",
     "text": "8 Furnaces auf die Hopper, Front zu euch (Süden)."
    },
    {
     "ebene": 1,
     "titel": "Brennstoff-Hopper",
     "text": "Hinter jeden Furnace einen Hopper, der in den Furnace zeigt. Von der Seite landet nur Brennstoff im Brennstofffach."
    },
    {
     "ebene": 2,
     "titel": "Eingabe-Hopper",
     "text": "Auf jeden Furnace einen Hopper, der nach unten zeigt. Auf die Brennstoff-Hopper Chests."
    },
    {
     "ebene": 3,
     "titel": "Eingabe-Kisten",
     "text": "Chests auf die oberen Hopper. Items gleichmäßig auf die 4 Doppelkisten verteilen, jeder Hopper zieht aus der Kiste über sich."
    }
   ],
   "extras": [],
   "musthaves": [
    "120 Iron Ingots (24 Hopper × 5)",
    "Brennstoff: Block of Coal oder Dried Kelp Block"
   ],
   "ungeprueft": [
    "Verteilung: Items liegen nur in der Kiste über dem jeweiligen Hopper. Wer alles in eine Kiste legt, nutzt nur 2 Furnaces. Automatische Verteilung (Hopper-Minecart) ist hier nicht drin.",
    "Erfahrungspunkte: laut Wiki bleiben sie im Furnace gespeichert, wenn Hopper das Ergebnis ziehen. Wie man sie am besten abholt, ist nicht geprüft."
   ],
   "quellen": [
    {
     "text": "Minecraft Wiki: Furnace",
     "url": "https://minecraft.wiki/w/Furnace"
    },
    {
     "text": "Minecraft Wiki: Hopper",
     "url": "https://minecraft.wiki/w/Hopper"
    },
    {
     "text": "Minecraft Wiki: Fuel",
     "url": "https://minecraft.wiki/w/Fuel"
    }
   ],
   "video": {
    "url": "https://www.youtube.com/watch?v=9vLe0buvKM8",
    "titel": "The EASIEST Furnace Array in Minecraft Java 1.21+ (Tutorial)",
    "kanal": "UForced",
    "hinweis": "Mit automatischer Verteilung, mehr als unsere einfache Reihe."
   }
  }
 ],
 "top10": [
  {
   "rang": 1,
   "name": "Iron Farm",
   "nutzen": "Iron für Hopper, Rails, Anvils, Buckets",
   "aufwand": "Mittel",
   "lag": "gering bis mittel",
   "ressourcen": "3+ Villager, Zombie, Lava oder Kill-Kammer, Hopper",
   "server": "läuft (langsam)"
  },
  {
   "rang": 2,
   "name": "XP-/Mob-Farm",
   "nutzen": "XP, Bones, Gunpowder, String, Arrows",
   "aufwand": "Mittel",
   "lag": "mittel",
   "ressourcen": "viele Baublöcke, Trapdoors, Wasser, Hopper",
   "server": "läuft"
  },
  {
   "rang": 3,
   "name": "Sugar Cane Farm",
   "nutzen": "Paper für Bücher, Rockets, Maps",
   "aufwand": "Einfach",
   "lag": "gering",
   "ressourcen": "Observer, Pistons, Hopper",
   "server": "läuft"
  },
  {
   "rang": 4,
   "name": "Crop Farm (Villager)",
   "nutzen": "Essen, Futter für Tiere und Trades",
   "aufwand": "Einfach bis mittel",
   "lag": "gering",
   "ressourcen": "Farmer-Villager, Farmland, Hopper-Minecarts",
   "server": "fehlt"
  },
  {
   "rang": 5,
   "name": "Villager Breeder + Trading Hall",
   "nutzen": "Mending, Emeralds, Bücher, Glas, Wolle kaufen",
   "aufwand": "Mittel bis hoch",
   "lag": "mittel (viele Villager)",
   "ressourcen": "Betten, Essen, Workstations, Zombie zum Heilen",
   "server": "fehlt"
  },
  {
   "rang": 6,
   "name": "Wool Farm",
   "nutzen": "Wolle in 16 Farben, Betten, Teppiche",
   "aufwand": "Einfach",
   "lag": "gering",
   "ressourcen": "Dispenser, Observer, Shears, Schafe",
   "server": "teilweise"
  },
  {
   "rang": 7,
   "name": "Gold Farm (Zombified Piglins)",
   "nutzen": "Gold, XP, Bartering mit Piglins",
   "aufwand": "Hoch",
   "lag": "hoch (viele Mobs), für das MacBook eher nicht",
   "ressourcen": "Nether-Bau, Magma/Turtle Egg, viele Blöcke",
   "server": "fehlt"
  },
  {
   "rang": 8,
   "name": "Kelp Farm",
   "nutzen": "Dried Kelp Block als Brennstoff, Ofen-XP",
   "aufwand": "Einfach",
   "lag": "gering",
   "ressourcen": "Observer, Pistons, Wasser, Hopper",
   "server": "fehlt"
  },
  {
   "rang": 9,
   "name": "Cow Farm",
   "nutzen": "Leather für Bücher und Item Frames, Steak",
   "aufwand": "Einfach",
   "lag": "mittel (Tiere zählen)",
   "ressourcen": "Zaun, Wheat, Hopper",
   "server": "Community Base"
  },
  {
   "rang": 10,
   "name": "Tree Farm",
   "nutzen": "Holz in großen Mengen",
   "aufwand": "Einfach (manuell) bis hoch (automatisch)",
   "lag": "gering",
   "ressourcen": "Saplings, Bone Meal",
   "server": "läuft (manuell)"
  }
 ],
 "top10Quellen": [
  {
   "text": "4netplayers: Essential farms (06/2026)",
   "url": "https://www.4netplayers.com/en/blog/minecraft/minecraft-essential-farms-survival/"
  },
  {
   "text": "Sportskeeda: 10 useful farms (2024)",
   "url": "https://sportskeeda.com/minecraft/useful-farms-every-minecraft-player-needs"
  },
  {
   "text": "TheGamer: Best automatic farms (Update 01/2026)",
   "url": "https://thegamer.com/minecraft-best-automatic-farms/"
  }
 ],
 "top10Hinweis": "Eine weltweite Statistik gibt es nicht. Konsens aus drei Übersichtsartikeln, nach Häufigkeit sortiert."
};
