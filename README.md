# ATG Tracker

Vanilla-JS PWA für Krafttraining mit Floor-Raising-Logik. Keine Build-Pipeline, kein Backend. Daten in `localStorage`.

## Dateien

- `index.html` — UI-Gerüst
- `style.css` — Dark-Mode, mobile-first
- `app.js` — Logik (Floor, Progression, Workout-Builder, Charts)
- `manifest.json` — PWA Manifest
- `sw.js` — Service Worker (Offline)
- `icon-192.svg`, `icon-512.svg` — App-Icons (SVG, browser-kompatibel)

## Lokal testen

PWA Service-Worker braucht `https://` oder `localhost`. Datei-doppelklick (`file://`) funktioniert nicht voll.

Schnellster Weg in PowerShell:

```powershell
cd c:\Users\lalel\Documents\GitHub\WorkoutAPP
# Python (wenn installiert):
python -m http.server 8000
# oder Node:
npx serve -p 8000
```

Dann `http://localhost:8000` öffnen.

## Auf GitHub Pages hosten (empfohlen)

1. GitHub-Repo erstellen (z.B. `WorkoutAPP`), Dateien hochladen oder pushen.
2. Repo → **Settings → Pages**.
3. **Source**: `Deploy from a branch`. **Branch**: `main` / Folder `/ (root)`. Speichern.
4. Nach ~1 min ist die App unter `https://<dein-user>.github.io/WorkoutAPP/` live.

Update: Änderungen pushen, Service Worker holt sich neue Version beim nächsten Laden (Cache-Key `atg-v1` im `sw.js` hochzählen, wenn cache aggressive ist).

## Aufs Handy aufs Homescreen

**iOS (Safari)**
1. App-URL in Safari öffnen.
2. Teilen-Icon (Quadrat mit Pfeil nach oben) → **Zum Home-Bildschirm**.
3. Name "ATG" bestätigen → Hinzufügen.
4. Icon erscheint auf Homescreen, startet im Standalone-Mode.

**Android (Chrome)**
1. App-URL öffnen.
2. Chrome zeigt "App installieren" Banner — antippen.
   Alternativ: 3-Punkt-Menü → **Zum Startbildschirm hinzufügen**.

Funktioniert offline nach erstem Laden (Service Worker cached alles inkl. Chart.js).

## Bedienung

**Startseite**
- Großer Floor-Wert + schwächstes Glied
- Liste aller Übungen mit Balken + Floor-Markierung
- "Heute trainieren" → automatisch A oder B basierend auf letztem Workout

**Workout**
- Übungen vorsortiert: schwächste zuerst, Prehab am Ende, Jefferson Curl nicht Pos 1/2
- 3 Sätze für Übungen unter Floor, 2 Sätze für Übungen darüber
- Sets über + / − Buttons oder direkte Eingabe
- Check-Button startet automatisch Pausen-Timer
- "Workout abschließen" → Auto-Progression + Floor-Check

**Auto-Progression**
- Alle Sätze obere Rep-Range erreicht → +Inkrement nächstes Mal
- Alle Sätze ≥ min, aber nicht alle max → Gewicht halten
- Zwei Workouts in Folge unter min → Deload (-Inkrement)
- BW-Übungen ≥12 Reps alle Sätze (bei 0 kg Zusatz) → Zusatzgewicht starten
- ≥100% Standard: brauchen 2 Workouts in Folge max-reps für Progression (konservativ)

**Settings**
- Körpergewicht ändern → alle BW-skalierten Standards (Slant Board, Calf Raise, Back Extension, Jefferson Curl) werden neu berechnet
- Einzelne Übungen editierbar / löschbar / hinzufügbar
- Export/Import als JSON

## Daten-Backup

Wichtig: localStorage ist lokal pro Browser. Regelmäßig **Settings → Export JSON** machen. Bei neuem Gerät / Browser-Wipe Import nutzen.

## Floor-Logik kurz

`min = min(progress% aller Übungen)`
`floor = floor(min / 10) * 10 + 10` (gedeckelt 100%)

- min 27% → floor 30%
- min 60% → floor 70%
- alle ≥ 100% → floor 100%, alle Übungen nur 2 Sätze (Erhaltung)

Sobald alle Übungen ≥ floor → Level-Up beim nächsten Workout-Finish, Banner zeigt es.

## Tech-Notes

- Chart.js v4 via CDN (im SW gecached)
- Icons als SVG (alle modernen Browser inkl. iOS Safari unterstützen SVG-Icons im Manifest)
- Service Worker macht stale-while-revalidate caching
- Vibration + Audio-Beep wenn Pausen-Timer endet
