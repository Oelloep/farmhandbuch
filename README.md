# Server-Wiki

Wiki für unseren Minecraft-Server (Java 26.3): Server-Infos, Projekte, Farmen, Baupläne mit drehbarem 3D-Modell und Wissen.
Reines HTML, CSS und JavaScript, ohne Build-Schritt. Läuft lokal per Doppelklick auf `index.html` und auf Vercel (Push auf `main` = live).

**Repo und Seite sind öffentlich.** Koordinaten, Namen und Serveradresse nur eintragen, wenn das für alle okay ist.

## Inhalte pflegen (`data/`)
- `server.js`: Steckbrief, Regeln, Orte, Mods. Leeres erscheint als „fehlt noch“.
- `projekte.js`: Projekte mit Status. Neues Projekt = neuer Eintrag.
- `nav.js`: linke Leiste.
- `farms.js`, `tipps.js`, `wiki.js`: Farmen, Tipps, Hotkeys und Begriffe.
- `weihnachten.js`, `dorf.js`: Weihnachtsdorf, Lageplan und Baustatus (daraus kommt der Fortschrittsbalken).

## Technik (`assets/`)
- `style.css`: Aussehen. Alle Farben stehen oben als Variablen, dunkel und hell. Vorbild: minecraft.net und Minecraft Wiki.
- `app.js`: Leiste, Routen (`#seite/abschnitt`), Farm-Seiten. `wiki.js`: Start, Server, Projekte, Bau-Tipps, Wissen.
- `view3d.js`: 3D-Ansicht (`V3.show`). Neue Blockform (z. B. Slab, Fence) in `boxes()` ergänzen. Richtung von Stairs ohne `dir` ist geschätzt.
- `deko.js`: Bauanleitungen. Innenräume hängen über `ZU` als Reiter am Gebäude.
- `textures.js`, `extratex.js`: eigene 16×16-Pixeltexturen, keine Spieldateien.
- `vendor/three.min.js`: three.js 0.188 (MIT) mit OrbitControls, als klassisches Skript gebündelt (esbuild, IIFE, `THREE3D`). `fonts/`: Noto Sans und Jersey 15 (OFL).

## Eine Farm hinzufügen
In `data/farms.js` einen Eintrag in `farms` ergänzen.

**Bauplan** (ohne `typ`):
- `legende`: Zeichen → `{ block, dir, info, wachstum, umgebung }`. `dir` ist N, S, O oder W. `wachstum: true` heißt: kommt von selbst (wächst, fließt) und wird nicht mitgezählt. `umgebung: true` heißt: vorhandener Fels o. ä., wird blass gezeigt und nicht gezählt.
- `ebenen`: von unten nach oben. Jede Ebene hat Textzeilen von Nord nach Süd, jedes Zeichen ist ein Block von West nach Ost, `.` ist Luft. Alle Zeilen müssen gleich lang sein.
- `schritte`: `{ ebene, titel, text }`
- `extras`: Items, die nicht im Raster stehen (Shears, Schafe …)
- optional `ausbau: { anzahl, ueberlappung, label, text }` wiederholt das Modul seitlich
- Material und Rohstoffe rechnet die Seite selbst. Neue gecraftete Teile bei `recipes` eintragen.

**Kurzinfo**: `typ: "info"` mit `fazit`, `abschnitte`, `ungeprueft`, `quellen`.

Immer: `geprueft: false`, bis die Farm im Spiel getestet ist. Ungeprüfte Punkte gehören in `ungeprueft`, dann erscheinen sie gelb.

Neuer Block: in `blocks` eintragen und in `assets/textures.js` eine Textur ergänzen.

## Auf Vercel veröffentlichen
1. Auf vercel.com mit GitHub anmelden.
2. "Add New… → Project", das Repo `farmhandbuch` importieren.
3. Framework Preset: "Other". Build Command leer lassen, Output Directory leer lassen (Root).
4. Deploy. Jeder Push auf `main` aktualisiert die Seite automatisch.
5. Achtung: Das GitHub-Repo ist öffentlich, der Code ist also für alle lesbar. Soll auch die Seite nicht öffentlich sein: im Vercel-Projekt unter Settings → Deployment Protection den Schutz einschalten (je nach Tarif unterschiedlich, dort prüfen).
