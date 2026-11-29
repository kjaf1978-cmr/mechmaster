# MechMaster Cameroon

Offline app (installable on Android) for vehicle diagnosis and auto-mechanic training, from zero to Meister level.
Covers vehicles sold in Cameroon from 1995 to 2025.

**Version:** 1.5.0

## What it contains
- **Mechanic course:** Level 0 (Discovery) to Level 5 (Master Technician / Meister), 47 lessons. Each lesson has a practical task and a multiple-choice quiz. Spaced-repetition review (questions return after 1, 3, 7, 16 and 35 days). Level exams (pass mark 80 %) and a Meister final exam (pass mark 85 %), plus a practical portfolio.
- **Driver course:** 10 lessons and a driver certificate.
- **Brand modules:** Toyota, Mitsubishi, Mercedes-Benz, Honda, Volkswagen, Hyundai, BMW, Nissan, MAN and Caterpillar. Each has lessons, a specialist exam and a model database (173 models).
- **Search – describe the situation** (magnifier in the header, on every screen): write what you see, hear, smell or feel, in English or French. The app recognises the symptoms and conditions and returns likely causes (with urgency, tests and fixes), the lesson sections that explain them, models with that known issue, and fault codes.
- **Diagnose:** pick or describe symptoms; brand and model picker; 149 root causes from 180 symptoms with urgency, confirming tests and fixes; OBD-II code lookup.
- **Progress:** your progress, certificates, portfolio, saved diagnosis cases, and a backup code.

## Install on an Android phone
1. Repository **Settings → Pages**: set **Source** to "Deploy from a branch", **Branch** to `main`, folder `/ (root)`.
2. Open `https://kjaf1978-cmr.github.io/mechmaster/` in Chrome on the phone.
3. In the Chrome menu, tap **Add to Home screen / Install app**. Once the first visit has finished loading, it works offline.

## Source
`source/` holds the lesson texts (`source/src/content/*.txt`), the diagnostic knowledge base (`diag.txt`), the model databases (`models*.json`), the app shell (`app.html`) and the diagrams (`diagrams.js`).
To rebuild, run `python3 source/tools/build.py` (paths are set at the top of the script).

Specifications are typical values. Always confirm them in the manufacturer's workshop manual.

## Real photos (since v1.1.0)
Lessons show openly licensed photos from Wikimedia Commons, loaded on the phone the first time it is online and cached for offline use (Progress → Download photos). Licences are filtered to CC0, CC BY, CC BY-SA and public domain; each photo shows its author, licence and source link. Wrong or unclear photos can be hidden.
Each topic also links to image searches, forum threads and repair videos on the web. You can add your own workshop photos to any lesson; they stay on the phone. A photo drill trains recognising real parts.

## Detailed diagrams (since v1.2.0)
Seven core figures are redrawn as detailed, labelled cutaways with numbered callouts and legends: four-stroke cycle, engine construction, disc/drum brakes with hydraulic circuit, clutch, differential, common-rail injection and truck air brakes.

## All diagrams detailed (since v1.3.0)
All 30 diagrams are now detailed, labelled figures with numbered callouts, legends and colour keys, including lubrication, cooling, turbocharger, rotary diesel pump, petrol engine management, automatic transmission, suspension, alignment, starting circuit, relay, air conditioning, machine hydraulics, exhaust smoke, Ohm's law, OBD connector, CAN bus, EGR/DPF/SCR, vehicle systems, fluid checks, safe lifting, warning-light symbols, noise map and the recommendation flowchart.

## Search accuracy (v1.5.0)
Tested on 89 realistic descriptions (English and French). The expected root cause is among the top 3 results in 89 of 89 cases and ranked first in 79 cases. Test sets and runner: `tests/` (`node tests/searchtest.js` after building).
