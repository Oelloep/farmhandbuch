/* FARM-DATEN. Hier pflegt ihr alle Farmen. Aufbau siehe README.md.
   Kurz: typ fehlt = Bauplan mit Ebenen; typ "info" = Kurzinfo ohne Bauplan.
   geprueft:false = nicht im Spiel getestet. ungeprueft[] = gelber Kasten auf der Seite.
   Stand 14.12.2026, Daten aus der Farm-Recherche (Java 26.3). */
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
    }
  },
  "farms": [
    {
      "id": "wolle16",
      "name": "Wollfarm, alle 16 Farben",
      "kurz": "Je Farbe ein gefärbtes Schaf in einer Zelle. Frisst es Gras, merkt das ein Observer und ein Dispenser mit Shears schert es.",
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
          "raster": [".........", ".........", ".c.c.c.c.", "........."]
        },
        {
          "name": "Hopper",
          "raster": [".........", ".........", ".h.h.h.h.", "........."]
        },
        {
          "name": "Rails + Minecart",
          "raster": [".........", "#########", "#r#r#r#r#", "#########"]
        },
        {
          "name": "Gras + Observer",
          "raster": [".b.b.b.b.", "#o#o#o#o#", "ggggggggg", "ggggggggg"]
        },
        {
          "name": "Schaf + Dispenser",
          "raster": [".x.x.x.x.", "#d#d#d#d#", "l.l.l.l.l", "lllllllll"]
        },
        {
          "name": "Wand oben",
          "raster": [".........", "lllllllll", "l.l.l.l.l", "lllllllll"]
        },
        {
          "name": "Dach",
          "raster": [".........", "lllllllll", "lllllllll", "lllllllll"]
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
      "musthaves": ["Je Farbe nur 1 Dye nötig, also keine Dye-Farm für Wolle", "Gamerule mob_griefing = true (beim Server-Besitzer erfragen)", "Genug Licht (Glasdach), sonst wächst das Gras nicht nach", "Nether Quartz für die Observer"],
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
      "ungeprueft": ["Rail direkt auf dem Hopper: funktioniert das so?", "Redstone Dust als Kreuz auf dem Block hinter dem Observer powert den Dispenser", "Gras unter Glas bleibt Gras", "26.3 neu: Persistent mobs laufen nicht mehr zufällig herum, wenn kein Spieler in der Nähe ist. Ob Schafe dann noch Gras fressen, im Test prüfen", "Ertrag: Wiki-Seiten widersprechen sich (Nachwuchs 1/500 oder 1/1000 pro Tick)", "Gesamtlayout: Mechanik laut Wiki geprüft, das Layout selbst nicht"],
      "kategorie": "Farben & Deko",
      "brauchen": true,
      "ausbau": {
        "anzahl": 4,
        "ueberlappung": 1,
        "label": "Ganze Farm (16 Farben)",
        "text": "4 Module nebeneinander, die Außenwand teilen sich je zwei Module. Ergibt 33 × 4 Blöcke Grundfläche und 16 Zellen mit je eigener Chest."
      }
    },
    {
      "id": "dye",
      "name": "Farbstoffe (Dye)",
      "typ": "info",
      "kurz": "Brauchen wir eine eigene Dye-Farm?",
      "geprueft": false,
      "version": "Java 26.3",
      "fazit": "Für Wolle nein: gefärbte Schafe behalten ihre Farbe, je Farbe reicht 1 Dye einmalig. Eine Dye-Farm lohnt erst, wenn ihr viel farbigen Concrete, Glas oder Terracotta verbaut (1 Dye = 8 Blöcke).",
      "abschnitte": [
        {
          "titel": "Quellen für die Grundfarben",
          "punkte": ["White: Bone Meal oder Lily of the Valley", "Red: Poppy (fällt bei der Iron-Farm ab)", "Yellow: Dandelion oder Sunflower", "Blue: Cornflower (per Bone Meal auf Gras in Plains, Flower Forest, Meadow) oder Lapis", "Green: Cactus schmelzen (Farm läuft schon)", "Brown: Cocoa Beans (Dschungel)", "Magenta: Allium · Light Gray: Azure Bluet/Oxeye Daisy · Orange/Pink: Tulips", "Black: nur Ink Sac (Squid) oder Wither Rose, der Engpass"]
        },
        {
          "titel": "Mischen",
          "punkte": ["Orange = Red + Yellow", "Lime = Green + White", "Cyan = Blue + Green", "Light Blue = Blue + White", "Purple = Blue + Red", "Pink = Red + White", "Gray = Black + White", "Light Gray = Black + 2 White"]
        },
        {
          "titel": "Empfehlung",
          "punkte": ["Erst halbmanuell: Grasfläche in Flower Forest oder Plains mit Bone Meal düngen, Blumen abernten", "Tall Flowers (Sunflower, Lilac, Rose Bush, Peony) mit Bone Meal duplizieren, auch per Dispenser automatisch", "Alle 16 Dyes gibt es auch beim Wandering Trader", "Biom auf der Map prüfen (F3 zeigt es)"]
        }
      ],
      "ungeprueft": [
        "Welche kleinen Blumen in welchem Biom per Bone Meal wachsen",
        "Automatisches Design (Dispenser düngt, Pistons verschieben Boden) nicht geprüft"
      ],
      "quellen": [
        {
          "text": "Minecraft Wiki: Dye",
          "url": "https://minecraft.wiki/w/Dye"
        },
        {
          "text": "Minecraft Wiki: Flower",
          "url": "https://minecraft.wiki/w/Flower"
        },
        {
          "text": "Minecraft Wiki: Tutorial Flower farming",
          "url": "https://minecraft.wiki/w/Tutorial:Flower_farming"
        },
        {
          "text": "Minecraft Wiki: Squid",
          "url": "https://minecraft.wiki/w/Squid"
        }
      ],
      "kategorie": "Farben & Deko",
      "brauchen": true
    },
    {
      "id": "concrete",
      "name": "Concrete",
      "typ": "info",
      "kurz": "Eigene Farm oder nicht?",
      "geprueft": false,
      "version": "Java 26.3",
      "fazit": "Keine eigene Farm. Der Engpass ist Sand, den man nur abbauen kann, nicht die Umwandlung. Empfehlung: eine Concrete-Station mit Chests für Sand, Gravel und Dyes, Crafting Table und Wasserwand.",
      "abschnitte": [
        {
          "titel": "Rezept (Java)",
          "punkte": [
            "4 Sand + 4 Gravel + 1 Dye = 8 Concrete Powder",
            "Red Sand geht nicht",
            "1 Stack Concrete braucht 8 Dyes"
          ]
        },
        {
          "titel": "Umwandeln",
          "punkte": [
            "Powder wird nur als Block zu Concrete: neben Wasser setzen oder hineinfallen lassen",
            "Als Item im Wasser passiert nichts, Dropper helfen also nicht",
            "Wasserwand: Powder setzen, abbauen, wiederholen. Max. ca. 2,5 Blöcke/s mit Diamond Pickaxe Efficiency V + Haste II (Rechnung)"
          ]
        },
        {
          "titel": "Rohstoffe",
          "punkte": [
            "Sand: abbauen, Diamond Shovel Efficiency V baut sofort ab",
            "Gravel: abbauen. Piglin-Bartering lohnt nur mit Gold-Farm, die ist fürs MacBook zu lastig"
          ]
        }
      ],
      "ungeprueft": [
        "Vollautomatische Konverter (TNT-basiert): kein geprüftes Design",
        "Automatisches Craften mit Crafter: kein konkretes Design geprüft"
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
          "text": "Minecraft Wiki: Gravel",
          "url": "https://minecraft.wiki/w/Gravel"
        },
        {
          "text": "Minecraft Wiki: Breaking",
          "url": "https://minecraft.wiki/w/Breaking"
        }
      ],
      "kategorie": "Farben & Deko",
      "brauchen": true
    },
    {
      "id": "bonemeal",
      "name": "Bone Meal",
      "typ": "info",
      "kurz": "Warum es früher nicht lief und was jetzt sinnvoll ist",
      "geprueft": false,
      "version": "Java 26.3",
      "fazit": "Erst die XP-Farm nutzen: 1 Bone = 3 Bone Meal, ohne Bau. Für viel Bone Meal später eine Moss-Farm. Composter mit Sugar Cane lohnt kaum (ca. 10 Bone Meal pro Stunde).",
      "abschnitte": [
        {
          "titel": "Wahrscheinliche Fehler von damals",
          "punkte": ["Dropper statt Dispenser: nur ein Dispenser düngt", "Eine Chest gibt nie selbst Items ab, es braucht einen Hopper in den Dispenser", "Ein Hopper mit Redstone-Signal ist gesperrt", "Über dem Moss Block muss Luft sein, Moss wandelt kein Cobblestone, Sand oder Gravel um"]
        },
        {
          "titel": "Moss-Farm (Prinzip)",
          "punkte": [
            "Bone Meal auf Moss wandelt Stone im 7×7-Feld um",
            "Moss Block kompostiert zu 65 %, netto ca. 2,5 bis 3 Bone Meal je eingesetztem",
            "Kaum Entities, passt zum MacBook"
          ]
        }
      ],
      "ungeprueft": [
        "Moss Block zerbricht beim Schieben durch Piston: Wiki nennt das nur für Bedrock, im Creative testen",
        "Konkretes Moss-Farm-Design: noch kein geprüftes Video",
        "Wie viele Bones die XP-Farm liefert: messen"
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
          "text": "Minecraft Wiki: Dispenser",
          "url": "https://minecraft.wiki/w/Dispenser"
        },
        {
          "text": "Minecraft Wiki: Hopper",
          "url": "https://minecraft.wiki/w/Hopper"
        }
      ],
      "kategorie": "Ressourcen",
      "brauchen": true
    },
    {
      "id": "gunpowder",
      "name": "Gunpowder",
      "typ": "info",
      "kurz": "Reicht die XP-Farm?",
      "geprueft": false,
      "version": "Java 26.3",
      "fazit": "Lässt sich nur messen: 1 Stunde AFK an der XP-Farm, Gunpowder zählen. Unter 1 Stack pro Stunde und ihr braucht viele Rockets oder TNT, dann eine Creeper-Farm.",
      "abschnitte": [
        {
          "titel": "Creeper-Farm (Prinzip laut Wiki)",
          "punkte": ["Spawn-Ebenen mit Trapdoors an der Decke, 2 hoch: nur Creeper und Spider passen", "Cats verscheuchen Creeper Richtung Wasserkanal", "Kill per Campfire, Lava verbrennt das Gunpowder", "Ocean-Biome erhöhen die Rate", "Mittel lastig fürs MacBook"]
        }
      ],
      "ungeprueft": [
        "Raten aus dem Wiki (z. B. ca. 700/h) nicht selbst geprüft",
        "Warum die alte Creeper-Farm scheiterte: Video-Link fehlt noch"
      ],
      "quellen": [
        {
          "text": "Minecraft Wiki: Tutorial Creeper farming",
          "url": "https://minecraft.wiki/w/Tutorial:Creeper_farming"
        }
      ],
      "kategorie": "Mobs",
      "brauchen": true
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
          "raster": ["........", ".hhhhhhc", "########", ".hhhhhhc", "........"]
        },
        {
          "name": "Boden und Wasser",
          "raster": ["........", ".mmmmmm.", "#wwwwww#", ".mmmmmm.", "........"]
        },
        {
          "name": "Zuckerrohr pflanzen",
          "raster": [".######.", ".ssssss.", "........", ".ssssss.", ".######."]
        },
        {
          "name": "Pistons",
          "raster": [".pppppp.", ".gggggg.", "........", ".gggggg.", ".qqqqqq."]
        },
        {
          "name": "Observer",
          "raster": [".oooooo.", ".gggggg.", "........", ".gggggg.", ".uuuuuu."]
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
      "musthaves": ["Iron: 5 Ingots je Hopper, also eher früh die Iron-Farm anzapfen", "Nether Quartz für die Observer (Nether-Zugang nötig)", "Mud: Water Bottle auf Dirt anwenden", "Farm muss in der Simulation Distance des Servers liegen, sonst wächst nichts"],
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
      "brauchen": false
    },
    {
      "id": "slime",
      "name": "Slime-Farm",
      "typ": "info",
      "kategorie": "Mobs",
      "brauchen": true,
      "kurz": "Slimeballs für Sticky Pistons, Leads und Slime Blocks.",
      "geprueft": false,
      "version": "Java 26.3",
      "fazit": "Bauplan folgt aus der Recherche. Vorher klären: Wo liegen auf eurem Server Slime Chunks? Dafür braucht es den Seed der Welt vom Server-Besitzer.",
      "abschnitte": [
        {
          "titel": "Was vorab nötig ist",
          "punkte": [
            "Seed der Welt (Server-Besitzer fragen) und einen Slime-Chunk-Finder",
            "Lage eines Slime Chunks in Basisnähe, damit die Farm in der Simulation Distance liegt",
            "Slimes spawnen in Slime Chunks unterhalb Y 40, an der Oberfläche nur im Swamp (Mondphasen-abhängig)"
          ]
        }
      ],
      "ungeprueft": [
        "Spawn-Regeln für 26.3 noch nicht gegengeprüft, Bauplan fehlt"
      ],
      "quellen": [
        {
          "text": "Minecraft Wiki: Slime",
          "url": "https://minecraft.wiki/w/Slime"
        }
      ]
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
