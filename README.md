# Farm-Handbuch

Interne, nur lesende Seite für unseren Minecraft-Server (Java 26.3): Farmen mit Bauplänen, Tipps und Top 10.
Reines HTML, CSS und JavaScript, ohne Build-Schritt. Läuft lokal per Doppelklick auf `index.html` und auf Vercel.

## Ordner
- `index.html`: Gerüst der Seite
- `assets/style.css`: Aussehen
- `assets/app.js`: Darstellung (Bauplan-Viewer, 3D, Listen)
- `assets/textures.js`: eigene 16×16-Pixeltexturen, per Code gezeichnet (keine Spieldateien)
- `data/farms.js`: alle Farmen (hier pflegen)
- `data/tipps.js`: Tipps (hier pflegen)
- `data/weihnachten.js`: Weihnachtsdorf (Steckbrief, Werkzeuge, Tipps, eigene Baupläne in `bauten`, gleiches Format wie Farmen)
- `data/dorf.js`: Lageplan des Weihnachtsdorfs (Position, Drehung, Status fertig/im Bau/geplant je Gebäude). Daraus entstehen die Draufsicht-Karte und das 3D-Dorf (`#xmas-dorf`). Wenn etwas fertig gebaut ist: `status: "fertig"` setzen und pushen.
- `assets/vendor/three-orbit.min.js`: three.js 0.187 (MIT-Lizenz) mit OrbitControls, nur für das 3D-Dorf, wird erst beim Öffnen geladen.
- `assets/geo.js` + `assets/xmas.js`: Weihnachtsdorf-Übersicht und Kuppel-Generator (`#xmas-kuppel`)
- `assets/santa-model.js` + `assets/santa.js`: Weihnachtsmann-Kuppel (`#xmas-santa`), Modell wird im Browser gerechnet
- `assets/deko.js`: Deko-Baupläne (`#xmas-deko`)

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
