# MechMaster Cameroon

Offline app (installable on Android) for vehicle diagnosis and auto-mechanic training, from zero to Meister level.
Covers vehicles sold in Cameroon from 1995 to 2025.

**Version:** 1.6.0

## What it contains
- **Mechanic course:** Level 0 (Discovery) to Level 5 (Master Technician / Meister), 47 lessons. Each lesson has a practical task and a multiple-choice quiz. Spaced-repetition review (questions return after 1, 3, 7, 16 and 35 days). Level exams (pass mark 80 %) and a Meister final exam (pass mark 85 %), plus a practical portfolio.
- **Driver course:** 10 lessons and a driver certificate.
- **Brand modules:** Toyota, Mitsubishi, Mercedes-Benz, Honda, Volkswagen, Hyundai, BMW, Nissan, MAN and Caterpillar. Each has lessons, a specialist exam and a model database (173 models).
- **Search – describe the situation** (magnifier in the header, on every screen): write what you see, hear, smell or feel, in English, French or German. The app recognises the symptoms and conditions and returns likely causes (with urgency, tests and fixes), the lesson sections that explain them, models with that known issue, and fault codes.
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

## Repair procedures (since v1.8.0)
Every one of the 149 causes in the diagnosis database has a full "How to fix" procedure in English, French and German:
- **Safety first** – what can hurt you or the vehicle, and what to do before starting.
- **You need** – tools and parts.
- **Steps** – numbered, with typical values and how to measure them (the workshop manual for the exact model wins).
- **Check the repair** – how to confirm the fault is really gone.
- **Prevent it coming back.**

The OBD-II fault code lookup links each of its 63 codes to the matching causes and shows their tests and repair procedures directly. Code descriptions are translated into French and German.

Procedures live in `source/src/content/fixes.txt` (English) and `source/src/i18n/{fr,de}/fixes.txt`. The build stops if any cause has no procedure, or if a translation has a different number of lines in any section.

## Energy and gearbox (since v1.16.0)
Diagnose → vehicle settings now include **Fuel / energy** (petrol, diesel, hybrid, electric) and **Gearbox** (manual, automatic with torque converter, CVT, dual-clutch, automated manual AMT/AGS/Optidriver). Causes that cannot exist with the choice are removed from the ranking, the search results, the symptom lists, the system pre-selection and the recommended lessons (e.g. glow plugs, diesel air, SCV, DPF and AdBlue only for diesel; coils, O2 sensor, catalyst and knock only for petrol/hybrid; clutch parts only for manual, DCT and AMT; torque converter only for automatic/CVT; engine, fuel and exhaust causes never for electric). Trucks and machines default to diesel. The rules are in `stats.json` → `fit`. The model's engines and drive types are shown as a hint. Settings are printed in the PDF report. Test: `tests/fit.js`.

## Spare parts & catalogues (since v1.15.0)
Brands → "Parts & catalogues" (also in Diagnose): 26 checked links in 8 groups – genuine catalogues by VIN (PartSouq, Amayama, Megazip, 7zap), Asia (BE FORWARD Japan, Alibaba, Made-in-China, AliExpress), Europe (Autodoc, Mister Auto, Oscaro, kfzteile24, daparto), Americas (RockAuto, eBay), truck and machine networks (Cat parts, Renault Trucks Africa, Volvo/SMT Cameroon), Cameroon suppliers directory, forwarding services to Cameroon, VIN decoder and recall check. Links for the active brand are shown first. Every likely cause in Diagnose has "Find parts" search links (Google, eBay, Alibaba for Chinese trucks) and the PDF report lists where to find parts. Data: `source/src/content/links.json` (descriptions in EN/FR/DE).

## Diagnostic report / PDF (since v1.14.0)
Diagnose → "Report / PDF" (also for every saved case in Progress) opens a formatted A4 report: workshop, mechanic, customer, plate, mileage; vehicle (brand, model, engines, year, region, roads); problem reported (description, symptoms, conditions, fault code with explanation); the 5 most likely causes with likelihood, urgency, tests and full repair procedure for the top 3; recommendations (do-not-drive warnings, order of checks, known model issues, most likely systems, training) and signature lines. "Print / save as PDF" uses the phone's print dialog ("Save as PDF"). Test: `tests/report.js` (EN/FR/DE, real PDF output).

## Fault codes (since v1.13.0)
149 codes with a detailed explanation in EN/FR/DE: what the system does and how the computer watches it, what the type of fault means (circuit, low/high signal, range/performance, correlation, value too low/high, lost communication…), how to test, typical causes and linked repair procedures. Any other code is decoded by its SAE J2012 structure (letter = system, 2nd digit = generic or manufacturer-specific, 3rd digit = subsystem). Truck codes (J1939) are decoded as SPN (parameter, 35 common ones) + FMI (failure mode, full standard table). Data: `source/src/content/obd.txt` and `obdsys.txt`.

## Brands (20 since v1.12.0)
Toyota, Mitsubishi, Mercedes-Benz, Honda, Volkswagen, Hyundai, BMW, Nissan, MAN, Caterpillar, and since v1.12.0 **Peugeot, Renault Trucks, Suzuki, Kia, Isuzu, Mazda, Ford, Sinotruk (HOWO), Shacman** and **Chery/Jetour/Geely/Changan/JAC/Great Wall** – each with model database (EN/FR/DE), specialist lesson and exam. Dealer facts come from public sources (CFAO/CAMI, Tractafric Motors, Alpha Motors, Renault Trucks Africa).

## Non-crash test (since v1.12.0)
`tests/nocrash.js` opens every tab, lesson, quiz, brand, model list, diagnosis category and fault code in English, French and German (about 420 screens per language) and blocks publication on any JavaScript error or empty screen.

## Statistics and pre-selection (since v1.11.0)
Diagnose pre-selects the most likely system ("Pick by system") and sorts systems and symptoms by probability. Cause ranking, search results, brand/model lists and the "Recommended for your vehicle" lessons use the same statistics.

- **Data:** `source/src/content/stats.json` (also served as `stats.json`). Every figure has a source or is marked `est` (estimate by MechMaster). Sources: ADAC breakdown statistics 2025, RAC business call-outs, FleetNet truck road calls, Cameroon customs (fleet age 18 years), Wariba survey (Toyota ≥ 57 % of the used market), MINTP road network (8.6–9 % paved, 71 % in bad condition), Midtronics battery life in heat, Cameroon climate data.
- **Model:** probability of a system = base share for the vehicle class (car, pickup/SUV/van, truck/bus, machine) × age factor × season factor (rain by region and month) × road factor, normalised to 100 %. Cause weights = Cameroon multiplier × square root of the system factor; in the ranking this enters only as a gentle factor (0.7–1.5) so the symptoms stay decisive.
- **Hybrid mode:** offline the built-in copy is used. When online, the app downloads `stats.json`, validates it, and keeps it in local storage when it is at least as new as the built-in copy. To publish new figures, edit `stats.json` and rebuild – phones pick it up on their next online start ("Progress → Update statistics now" forces it).
- **Learning on the phone:** in Progress → Saved diagnoses, tap the cause that was confirmed after the repair. Each confirmed case counts like an observation (12 pseudo-observations for the statistics), so systems and causes that occur on your vehicles rise in the order. "Reset learning" removes it.
- **Tests:** `priortest.js` (the statistics may not lower search accuracy), `stats_ui.js` (EN/FR/DE pre-selection, explanation, learning, cached/invalid online file), `stats_online.js` (download over HTTP).

## Languages (since v1.6.0, complete since v1.10.0)
English, French and German. The phone's language is picked automatically on first start; change it with the EN / FR / DE selector in the header (the app reloads in the new language and keeps your progress).

Translated (v1.7.0):
- All screens, buttons, messages, certificates and model types.
- The complete diagnosis knowledge base: 181 symptoms and 149 causes, with every test, fix and brand note.
- All 87 lessons in full: the driver course, the mechanic course (Levels 0–5) and the ten brand modules (Toyota, Mitsubishi, Mercedes-Benz, Honda, Volkswagen, Hyundai, BMW, Nissan, MAN, Caterpillar) – lesson text, practical tasks, tables and every quiz question with its explanation.
- Search vocabulary for German and French descriptions (compound words such as "Öldruckleuchte" are understood).

- The vehicle model database (v1.9.0): known issues, drive types, brand notes, and model names and engine notes ("6th generation" → "6e génération" / "6. Generation"). Searching a model list in English still works in French and German.
- All 30 diagrams (v1.10.0): every label, legend and title (681 texts). An automatic check renders each diagram in every language and fails the build if a translated label spills out of its box, runs off the drawing or overlaps another label.

The whole app is now available in English, French and German.

Translations live in `source/src/i18n/` (`ui.txt` for the interface, then one folder per language). The build checks every translation against the English data (same symptoms, causes, number of tests and fixes, same correct-answer position in each quiz question) and stops if anything does not match.

Search accuracy in French and German (v1.6.0): 35 German and 25 French test descriptions, all with the expected cause in the top 3 (German 34 ranked first, French 22). On 24 fresh descriptions written after tuning, the expected cause was in the top 3 for 24 of 24 after adding one missing symptom ("one lamp not working"). Runners: `node tests/langsearch.js`, `node tests/langhold.js`; interface check: `node tests/i18n_ui.js`.
