# Planung Prototyp – Gitarren-Lern-App

## Kontext

Übung 11 verlangt einen SvelteKit-3-Prototyp mit einem End-to-End-Hauptworkflow, MongoDB, Komponenten und Deployment. Grundgerüst, Vitest und adapter-netlify stehen, Features und DB-Anbindung fehlen. Dieser Plan leitet die Umsetzung aus dem Figma-Mockup (7 Screens) ab.

- **Hauptworkflow:** Übungstagebuch führen (auflisten, erfassen, bearbeiten, löschen)
- **Zweiter Workflow:** Lektion abschliessen
- **Unterstützend:** Akkorde nachschlagen, Heute-Dashboard
- **Rahmen:** eine Person, kein Login, mobile-first, eigene Inhalte, Video nur als Platzhalter

### Entscheide (30.11.2026)

| Thema | Entscheid |
|---|---|
| Heutige Übung | Automatische Checkliste mit zwei Punkten, ohne eigene Collection (siehe Kap. 5) |
| Lektionen | Frei zugänglich, nächste hervorgehoben; «erledigt» kann rückgängig gemacht werden |
| Lektion 4 | Überall «Wechsel Em → Am» (Mockup nannte im Lektions-Screen «Wechsel G → C») |
| Akkord-Detail | Deutscher Name «A-Moll (Am)»; Fingerlegende statt Saitenlegende; Tipp bei Am «5 Saiten ab der A-Saite» |
| Lernpfad | «Level 1 · 3 von 8 erledigt» |
| Umfang | 7 Screens des Mockups plus Bearbeiten-Seite |

### Annahmen (bestätigt)

- **Streak:** aufeinanderfolgende Tage mit mindestens einem Eintrag. Ist heute noch keiner da, zählt die Serie bis gestern weiter.
- **«Heute»** gilt in der Zeitzone Europe/Zurich, da Netlify-Server in UTC laufen.
- **Begrüssung** neutral «Hallo!», ohne festen Namen.
- **Konstante** in `src/lib/config.ts`: Tagesziel 15 Min.
- **Notiz** im Tagebuch ist freiwillig.
- **«Erster Song»:** gemeinfreies Lied «Hänschen klein» mit G und D, nur Akkordfolge ohne Text. Quelle steht in README Kap. 7.

## 1. Routen / Informationsarchitektur

| URL | Seite | Erreichbar über | Server |
|---|---|---|---|
| `/` | Heute | BottomNav | `load` |
| `/lernpfad` | Lernpfad | BottomNav | `load` |
| `/lernpfad/[slug]` | Lektion | Lernpfad, Checkliste, «Übung starten» | `load`, Actions `complete`, `reopen` |
| `/akkorde` | Akkorde mit Suche | BottomNav | `load`, Filter im Browser |
| `/akkorde/[slug]` | Akkord-Detail | Raster, Akkord-Links in Lektionen | `load` |
| `/tagebuch` | Tagebuch | BottomNav | `load` |
| `/tagebuch/neu` | Neuer Eintrag | «+ Neuer Eintrag», Checkliste, Link nach Lektionsabschluss | `load`, Action `save` |
| `/tagebuch/[id]/bearbeiten` | Eintrag bearbeiten | Eintrag in der Liste antippen | `load`, Actions `save`, `delete` |

- **Nach einer Aktion:** Tagebuch-Actions leiten mit 303 nach `/tagebuch`, Lektions-Actions nach `/lernpfad`, jeweils mit Erfolgsmeldung. Nach dem Abschliessen bietet der Lernpfad «Übung ins Tagebuch eintragen» an.
- **«Zurück»** führt immer zur übergeordneten Seite (normaler Link).
- **BottomNav:** Unterseiten markieren ihren Hauptpunkt als aktiv.
- **Unbekannte Slugs/IDs:** 404 auf `+error.svelte` mit Weg zurück. Die DB-Verbindung fehlt: 503 mit verständlicher Meldung.

## 2. Datenmodell (MongoDB)

Der Datenbankname steht im Connection String. Damit kann die «Getestete Version» der Evaluation später ohne Codeänderung eine eigene Datenbank nutzen.

| Collection | Feld | Typ | Bemerkung |
|---|---|---|---|
| `journalEntries` | `_id` | ObjectId | im Frontend String |
| | `date` | string `YYYY-MM-DD` | Kalendertag, kein Zeitzonenproblem |
| | `durationMinutes` | int | 1–300 |
| | `note` | string | max. 500, darf leer sein |
| | `createdAt`, `updatedAt` | Date | |
| `lessons` | `slug` | string | eindeutig |
| | `order`, `level`, `durationMinutes` | int | |
| | `title` | string | |
| | `instructions` | string[] | Absätze |
| | `chordSlugs` | string[] | Verweis auf `chords.slug` |
| `chords` | `slug` | string | eindeutig, z.B. `am` |
| | `symbol`, `name` | string | `Am`, `A-Moll` |
| | `searchTerms` | string[] | z.B. `A minor` |
| | `frets` | (int \| null)[6] | E A D G H e; `null` = x, `0` = leer |
| | `fingers` | int[6] | 0 = keiner, 1–4 |
| | `tip` | string | |
| | `order` | int | Reihenfolge im Raster |
| `lessonProgress` | `lessonSlug` | string | eindeutig |
| | `completedAt` | Date | |

- **Indizes** (vom Seed-Skript angelegt): `slug` und `lessonSlug` eindeutig, `journalEntries` nach `date`, `createdAt` absteigend (= Sortierung der Liste).
- **Warum eigene Collection `lessonProgress`?** `lessons` ist Inhalt und wird vom Seed-Skript überschrieben, Fortschritt sind Nutzungsdaten und müssen das überleben. Ein Dokument pro erledigter Lektion macht Abschliessen (Upsert) und Rückgängig (Löschen) einfach und doppelte Klicks folgenlos. Für mehrere Personen käme später nur `userId` dazu.
- **Nicht gespeichert, sondern berechnet:** Streak, Minuten heute, Fortschritt, Lektionsstatus, Checkliste.

**Technik**

- `src/lib/server/db.ts`: verbindet erst beim ersten Zugriff und hält den Client pro Function-Instanz. Kein `await connect()` beim Import, sonst bräuchte der Build eine Datenbank. `serverSelectionTimeoutMS: 5000`, damit eine Fehlermeldung erscheint, bevor die Function abbricht.
- Repositories in `src/lib/server/` (`journal.ts`, `lessons.ts`, `chords.ts`) geben einfache Typen zurück (`_id` als String).
- `src/env.ts` deklariert `MONGODB_URI`. Fehlt sie, schlagen Build und Start fehl. **Sie muss in Netlify gesetzt sein, bevor Paket 1 gepusht wird.**
- Seed: Daten in `src/lib/content/`, Skript `scripts/seed.ts`, Aufruf `npm run seed` (`node --env-file=.env scripts/seed.ts`; Node 24 führt TypeScript direkt aus). Upsert per `slug`, lässt `journalEntries` und `lessonProgress` unberührt. Läuft ausserhalb von SvelteKit und liest `MONGODB_URI` daher aus `process.env`: einzige Ausnahme zu den Regeln «DB-Zugriff in `src/lib/server/`» und «`$app/env/private`».

## 3. Komponenten (`src/lib/components`)

| Komponente | Aufgabe | Verwendet in |
|---|---|---|
| `BottomNav` | 4 Punkte, `aria-current` | Layout |
| `PageHeader` | Titel, optional Zurück | alle Seiten |
| `StatusMessage` | Erfolg (`role="status"`) / Fehler (`role="alert"`) | Tagebuch, Formulare, Lernpfad, Lektion |
| `LoadingBar` | Seitenwechsel über `navigating` aus `$app/state` | Layout |
| `EmptyState` | Hinweis plus Aktion | Tagebuch, Akkorde (kein Treffer), Lernpfad (nicht befüllt) |
| `SubmitButton` | während des Sendens gesperrt, «Wird gespeichert …» | alle Formulare |
| `FormField` | Label, Feld, Fehlertext | JournalForm |
| `JournalForm` | Datum, Dauer, Notiz | Neu und Bearbeiten |
| `JournalEntryCard` | Eintrag mit sichtbarem «Bearbeiten» | Tagebuch |
| `ConfirmDialog` | natives `<dialog>` | Bearbeiten (Löschen) |
| `ProgressBar` | Prozent mit Textalternative | Lernpfad |
| `LessonListItem` | erledigt / aktuell / offen, nicht nur über Farbe | Lernpfad |
| `VideoPlaceholder` | graue Fläche | Lektion |
| `ChordTile` | Kachel | Akkorde |
| `ChordDiagram` | SVG: Saiten, Bünde, Finger, x/o, Textalternative | Akkord-Detail |
| `StreakCard`, `TodayChecklist` | Serie und heutige Punkte | Heute |

Erfolgsmeldung nach Redirect: kurzlebiges Cookie (`src/lib/server/flash.ts`), das die Zielseite liest und löscht. Kein Parameter in der URL, also keine Wiederholung beim Neuladen.

## 4. Validierung Tagebuch

Reine Funktion `validateJournalEntry(raw, today)` in `src/lib/journal-validation.ts`. Der Server entscheidet, HTML-Attribute helfen nur bei der Eingabe.

| Feld | Regel | Meldung |
|---|---|---|
| Datum | Pflicht | «Bitte wähle ein Datum.» |
| | gültiger Kalendertag (nicht 30.02.) | «Dieses Datum gibt es nicht.» |
| | nicht in der Zukunft | «Das Datum darf nicht in der Zukunft liegen.» |
| | nicht vor dem 01.01.2000 (Tippfehler wie Jahr 0026) | «Bitte prüfe das Jahr.» |
| Dauer | Pflicht | «Bitte gib die Dauer in Minuten ein.» |
| | ganze Zahl (`1.5`, `1e2`, `+5` ungültig) | «Die Dauer muss eine ganze Zahl sein.» |
| | 1–300, auch `-3` fällt darunter | «Die Dauer muss zwischen 1 und 300 Minuten liegen.» |
| Notiz | freiwillig, Leerraum aussen entfernt, max. 500 (Zeilenumbruch zählt als 1) | «Die Notiz darf höchstens 500 Zeichen lang sein.» |

**Anzeige:** `fail(400)` mit Fehlern und eingegebenen Werten, nichts geht verloren. Meldung unter dem Feld (`aria-invalid`, `aria-describedby`), Sammelhinweis oben, Fokus auf das erste fehlerhafte Feld. `novalidate`, damit überall die gleichen deutschen Texte erscheinen. Bei DB-Fehlern `fail(503)`, die Eingaben bleiben stehen. Das Formular ist mit heutigem Datum vorbelegt.

## 5. Heute-Seite

- **StreakCard:** «5 Tage in Folge» und «Heute noch 15 Min. üben» bzw. «Tagesziel erreicht». Bei 0 ohne Vorwurf: «Starte heute deine Serie», weil Streaks laut Persona-Notiz auch demotivieren können.
- **Heutige Übung:**
  1. «Nächste Lektion: 4. Wechsel Em → Am» (Link). Abgehakt, sobald heute eine Lektion erledigt wurde; sind alle erledigt: «Alle Lektionen erledigt».
  2. «Tagesziel: 5 von 15 Min.» (Link zu Neuer Eintrag). Abgehakt ab 15 Min. im heutigen Tagebuch.
- **«Übung starten»:** nächste offene Lektion; wenn keine mehr offen ist, Neuer Eintrag.

## 6. Arbeitspakete

Jedes Paket = ein GitHub Issue und ein Commit. Für jedes gilt zusätzlich: `npm run check` und `npm run test` grün, KI-Protokoll ergänzt. Grundlegende Server-Validierung ist bereits im Hauptworkflow enthalten, Block D baut die Rückmeldungen aus.

**Vorbereitung (du):** Atlas-Cluster mit Datenbankbenutzer, Netzwerkzugriff für Netlify (wechselnde IPs, also `0.0.0.0/0`), `.env` mit `MONGODB_URI` inkl. Datenbankname, dieselbe Variable in Netlify. Den Connection String nicht in den Chat kopieren.

### A – DB-Anbindung und Hauptworkflow

**1. `chore: connect MongoDB`** – Dependency `mongodb`, `src/env.ts`, `db.ts`
- `npm run build` läuft ohne erreichbare Datenbank durch (Variable gesetzt)
- Ein Testzugriff lokal gelingt; kein Connection String im Repository
- Bei falscher URI erscheint nach rund 5 s ein Fehler statt endlosem Warten

**2. `feat: add app layout and bottom navigation`** – Layout, BottomNav, PageHeader, `+error.svelte`, leere Hauptseiten, `lang="de"`
- Alle vier Hauptseiten sind erreichbar, der aktive Punkt ist markiert
- Eine unbekannte URL zeigt eine deutsche Fehlerseite mit Weg zurück
- Keine horizontale Scrollleiste bei 360 px Breite

**3. `feat: add journal validation and date helpers`** – reine Logik mit Tests
- Alle Regeln aus Kap. 4 sind getestet, inkl. Grenzen 0/1/300/301 und 500/501
- «Heute» stimmt kurz nach Mitternacht in Zürich (Sommer- und Winterzeit)
- `--passWithNoTests` ist aus dem Script `test` entfernt, AGENTS.md angepasst

**4. `feat: list journal entries`** – Repository, Liste, EmptyState
- Einträge aus MongoDB erscheinen, neueste zuerst, Format «Mi, 23. Dez. · 20 min»
- Ohne Einträge erscheint ein Hinweis mit Link zum Erfassen
- Ist die DB nicht erreichbar, erscheint eine verständliche Meldung

**5. `feat: create journal entry`** – JournalForm, Flash-Meldung
- Gültiger Eintrag wird gespeichert und steht mit Erfolgsmeldung in der Liste
- Ungültige Eingaben werden serverseitig abgelehnt, die Werte bleiben stehen
- Die Meldung verschwindet nach Neuladen

**6. `feat: edit journal entry`** – gleiche JournalForm
- Formular ist vorbefüllt, die Änderung erscheint in der Liste
- `createdAt` bleibt, `updatedAt` ändert sich
- Unbekannte oder ungültige ID ergibt 404

**7. `feat: delete journal entry with confirmation`** – ConfirmDialog
- Löschen erst nach Bestätigung; «Abbrechen» und Esc ändern nichts
- Danach Liste mit Erfolgsmeldung, der Eintrag ist auch in MongoDB weg
- Ein bereits gelöschter Eintrag führt zu einer Meldung statt zu einem Absturz

→ *Meilenstein: Hauptworkflow End-to-End auf Netlify durchspielen*

### B – Zweiter Workflow

**8. `feat: add lesson content and seed script`** – 8 Lektionen, `npm run seed`
- Zweimaliges Ausführen ergibt weiterhin genau 8 Lektionen
- Tagebuch und Fortschritt bleiben unverändert
- Test: Slugs eindeutig, Reihenfolge 1–8 lückenlos

**9. `feat: show learning path with progress`** – Fortschrittslogik mit Tests, ProgressBar
- «Level 1 · X von 8 erledigt» und Balken stimmen mit der DB überein
- Erledigt, aktuell und offen sind auch ohne Farbe unterscheidbar
- Nicht befüllte DB zeigt EmptyState statt 0/0-Fehler

**10. `feat: show lesson details`** – Titel, Nummer, Dauer, Platzhalter, Text
- Jede der 8 Lektionen ist aus dem Lernpfad erreichbar
- Unbekannter Slug ergibt 404
- Zurück führt zum Lernpfad

**11. `feat: complete and reopen lessons`**
- Nach dem Abschliessen zeigt der Lernpfad den neuen Stand, auch nach Neuladen
- Doppeltes Abschliessen erzeugt keinen zweiten Datensatz
- «Als offen markieren» setzt den Stand zurück

→ *Meilenstein: zweiter Workflow End-to-End auf Netlify durchspielen*

### C – Akkorde und Heute

**12. `feat: add chord content to seed`** – 9 Akkorde C, G, A, D, Am, E, Dm, Em, F
- Seed legt genau 9 Akkorde an
- Test: je 6 Bünde und Finger, jeder gegriffene Bund hat einen Finger
- Test: jeder Akkord-Verweis einer Lektion existiert

**13. `feat: list and search chords`**
- Raster in Mockup-Reihenfolge
- «am», «A-Moll» und «minor» finden Am; leere Suche zeigt alle
- Kein Treffer zeigt EmptyState

**14. `feat: show chord diagram`** – ChordDiagram (SVG)
- Am zeigt x02210 mit den Fingern wie im Mockup
- Legende erklärt 1–4, x und o; die Textalternative beschreibt den Griff
- Griffe aller 9 Akkorde sind von dir an der Gitarre geprüft

**15. `feat: add streak and daily goal logic`** – reine Logik mit Tests
- Alle Randfälle aus Kap. 7 sind getestet
- Keine DB-Abhängigkeit

**16. `feat: build today dashboard`**
- Streak, heutige Minuten und Checkliste stimmen nach einem neuen Eintrag sofort
- «Übung starten» führt zum richtigen Ziel, auch wenn alle Lektionen erledigt sind
- Ohne Daten erscheint ein einladender Startzustand

### D – Validierung und Feedback

**17. `feat: improve form error feedback`**
- Fehler stehen am Feld, der Fokus springt zum ersten fehlerhaften
- Zeichenzähler bei der Notiz
- Bei DB-Ausfall bleiben die Eingaben erhalten

**18. `feat: add loading and status feedback`**
- Buttons sind beim Senden gesperrt, ein Doppelklick erzeugt nur einen Eintrag
- Ladebalken bei langsamem Seitenwechsel (gedrosseltes Netz)
- Alle Erfolgs- und Fehlermeldungen sind einheitlich dargestellt

### E – UI-Feinschliff

**19. `style: apply mockup design`** – Farben, Abstände, Schrift als CSS-Variablen
- Jede Seite neben dem Mockup verglichen, Abweichungen notiert
- Eigenes Favicon ersetzt das mitgelieferte Svelte-Logo (Urheberrecht)
- Desktop: zentrierte Spalte

**20. `style: fix accessibility issues`**
- Beide Workflows sind nur mit Tastatur bedienbar
- Textkontrast mindestens 4.5:1 (weisse Schrift auf Orange wie im Mockup prüfen)
- Touch-Flächen mindestens 44 × 44 px

**21. `docs: document prototype in README`** – nur technisch Belegbares in Kap. 3.4.2, Quellen in Kap. 7
- Routen, Komponenten und Datenmodell entsprechen dem Code
- Kapitelstruktur der Vorlage ist unverändert
- Screenshots liegen in `docs/screenshots/`

## 7. Tests (Vitest, nur reine Logik in `#lib`)

| Modul | Funktion | Randfälle |
|---|---|---|
| `journal-validation.ts` | `validateJournalEntry` | leer, nur Leerzeichen, 0/1/300/301, `1.5`, `1e2`, `-3`, 29.02. im Schalt- und Normaljahr, 30.02., heute/morgen, 31.12.1999/01.01.2000, 500/501 Zeichen, CRLF |
| `dates.ts` | `todayInZurich`, `addDays`, `formatEntryDate` | Mitternacht, Sommer-/Winterzeit, Monats- und Jahreswechsel |
| `streak.ts` | `calculateStreak` | keine Einträge, nur heute, nur gestern, nur vorgestern, Lücke, mehrere am selben Tag, unsortiert, Jahreswechsel, Zukunft ignoriert |
| `daily-goal.ts` | `minutesOn`, `remainingMinutes` | keine Einträge, mehrere, genau 15, darüber (nie negativ) |
| `progress.ts` | `calculateProgress`, `lessonStatuses`, `nextOpenLesson` | 0 Lektionen (0 %), 0/8, 3/8 (38 %), 8/8, Lücke, unbekannter Slug im Fortschritt |
| `chord-search.ts` | `filterChords` | leer, Gross-/Kleinschreibung, Leerzeichen, kein Treffer, leere Liste |
| `checklist.ts` | `buildChecklist` | alles offen, nur Lektion, nur Tagesziel, alles erledigt, keine Lektionen |
| `content/*.ts` | Konsistenz | Slugs eindeutig, Verweise gültig, je 6 Saiten |

DB-Zugriffe und Oberfläche werden von Hand im Browser geprüft. Automatisierte Komponenten- oder E2E-Tests bräuchten weitere Dependencies und sind nicht geplant.

## 8. Prüfung am Ende

1. `npm run check`, `npm run test`, `npm run build`
2. **Tagebuch:** leerer Zustand → erfassen → Fehlerfall → bearbeiten → löschen abbrechen → löschen
3. **Lektion:** abschliessen → Lernpfad → neu laden → als offen markieren
4. **Heute:** 5 Min. und danach 10 Min. eintragen, Tagesziel und Streak vergleichen
5. Dasselbe auf der deployten App, einmal am Smartphone und einmal mit Tastatur
