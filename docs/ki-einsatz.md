# KI-Protokoll

**Zweck:** Laufendes Protokoll des KI-Einsatzes; Grundlage für README-Kapitel 6 «KI-Deklaration».  
**Tool:** Claude Code (Extension in VS Code)  
**Modell:** _[Modell/Version ergänzen]_

Die Einträge verfasst Claude Code nach jeder abgeschlossenen Aufgabe. Die Prompts sind wörtlich übernommen. Die letzten beiden Felder jedes Eintrags fülle ich selbst aus.

---

## Eintrag 1 – Projekt einrichten

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
Wir starten ein neues Projekt für das Modul Prototyping (ZHAW, Einzelarbeit). Das Grundgerüst habe ich mit «npx sv create» erstellt. Lies zuerst package.json, die Projektstruktur und VORLAGE_README.md, damit du den aktuellen Stand kennst.

Projekt: Prototyp einer Web-App, die Anfänger:innen (und Leuten, die schon etwas spielen) Gitarre beibringt.
Vorgegebener Stack: SvelteKit mit Svelte 5 (Runes), TypeScript, MongoDB für die Persistenz, Git/GitHub, Deployment auf Netlify (adapter-netlify).

Schritt 0 – Ausgangslage prüfen (nichts installieren, nur berichten):
- Ist @sveltejs/adapter-netlify installiert und in svelte.config.js eingetragen?
- Ist Vitest eingerichtet (test-Script in package.json)?
- Ist das Projekt ein Git-Repository und gibt es ein Remote auf GitHub?
Falls etwas fehlt: kurz melden und fragen, bevor du weitermachst.

Schritt 1 – AGENTS.md im Projekt-Root anlegen, kurz und prägnant, mit diesen Abschnitten:
- Projekt: 1–2 Sätze + Stack
- Befehle: dev, build, check, test (genau so, wie sie in package.json stehen)
- Projektstruktur:
  - src/routes = Seiten, src/lib/components = UI-Komponenten, src/lib/server = DB-Zugriff, src/lib = reine Logik und Typen
  - docs/ki-einsatz.md = KI-Protokoll, docs/screenshots/ = Screenshots für die Doku, docs/evaluation/ = Testmaterial und Auswertung
- Konventionen:
  - Svelte 5 Runes ($state, $derived, $props), keine Legacy-Syntax
  - Daten laden in +page.server.ts (load), Formulare mit SvelteKit Form Actions und use:enhance
  - DB-Zugriff nur serverseitig in src/lib/server/
  - Connection String nur aus der Umgebungsvariable MONGODB_URI ($env/dynamic/private), nie im Code
  - UI-Texte auf Deutsch, Code und Kommentare auf Englisch
  - Sichtbares Feedback für Nutzer:innen: Erfolgs- und Fehlermeldungen, Lade-/Statusanzeigen
- Arbeitsregeln:
  - in kleinen Schritten arbeiten, bei Unklarheiten zuerst nachfragen
  - vor Abschluss einer Aufgabe müssen npm run check und npm run test grün sein
  - keine neuen Dependencies ohne Rückfrage
  - Commit-Messages nach Conventional Commits (feat:, fix:, docs:, chore: …), mit Issue-Referenz falls vorhanden (z.B. "feat: add lesson list (closes #3)"); nicht committen oder pushen ohne meine Bestätigung
  - keine Geheimnisse (Passwörter, API-Keys, Connection Strings) im Repository
- Urheberrecht:
  - keine urheberrechtlich geschützten Songtexte oder Noten verwenden; für Beispiele eigene Übungen oder gemeinfreie Lieder (z.B. Volkslieder) nehmen
  - keine fremden Bilder, Icons, Schriften oder Code-Snippets ohne Rückfrage; jede verwendete fremde Quelle mit Link und Lizenz in README.md Kapitel 7 «Anhang» eintragen
- Dokumentation:
  - README.md folgt der Moodle-Vorlage. Reihenfolge, Nummerierung und Benennung der Kapitel sowie die Feldbezeichnungen (v.a. in Kapitel 4) niemals ändern.
  - Nur Inhalte eintragen, die ich bestätigt habe oder die technisch belegbar sind (Stack, Struktur, Routen). Abschnitte zu Zielgruppe, Evaluation und Reflexion schreibe ich selbst.
- KI-Protokoll: Nach jeder abgeschlossenen Aufgabe einen Eintrag in docs/ki-einsatz.md ergänzen mit:
  - Datum
  - mein Prompt (wörtlich)
  - Modus (Plan-Modus oder direkt ausgeführt)
  - was du gemacht hast (2–3 Sätze, geänderte Dateien)
  - wie das Ergebnis geprüft wurde (Tests, check, Browser)
  - was ich selbst prüfen soll
  - Leerfelder für mich: «Meine Prüfung / Korrekturen:» und «Was gut / nicht gut funktioniert hat:»

Schritt 2 – CLAUDE.md im Root anlegen, die nur die Zeile `@AGENTS.md` enthält, damit Claude Code die AGENTS.md automatisch lädt.

Schritt 3 – README.md: Ersetze den bestehenden Inhalt vollständig durch den Inhalt von VORLAGE_README.md (Struktur 1:1 übernehmen). Fülle nur diese Felder aus:
- Titel: «Projektdokumentation – Gitarren-Lern-App» (Arbeitstitel)
- Kap. 3.4.2 Technologie-Stack: SvelteKit, Svelte 5, TypeScript, MongoDB, Netlify
- Kap. 3.4.2 Tooling: Visual Studio Code, Git/GitHub, MongoDB Atlas, Netlify
- Kap. 6.1 Eingesetzte Tools: Claude Code (Extension in VS Code); Modell als Platzhalter
Alle anderen Platzhalter unverändert lassen. Danach VORLAGE_README.md löschen.

Schritt 4 – docs/ki-einsatz.md anlegen mit kurzer Einleitung (Zweck: Grundlage für README-Kapitel 6 «KI-Deklaration»; Tool: Claude Code in VS Code; Modell: Platzhalter). Trag als ersten Eintrag gleich diesen Prompt ein.

Schritt 5 – Leere Ordner docs/screenshots/ und docs/evaluation/ anlegen (je mit .gitkeep).

Schritt 6 – Prüfe, ob .env in .gitignore steht (sonst ergänzen), und lege eine .env.example mit der Zeile MONGODB_URI= an.

Schritt 7 – Abschluss:
- npm run check und npm run test ausführen und Ergebnis melden
- Zeig mir die fertige AGENTS.md und eine kurze Liste aller angelegten bzw. geänderten Dateien
- Schlag mir eine Commit-Message vor. Committe und pushe erst, wenn ich zustimme.
~~~

**Mein zweiter Prompt nach der Rückfrage in Schritt 0 (wörtlich):**

~~~text
Alles wie empfohlen (1–5). Zusätzlich:
- Trag die SvelteKit-3-Besonderheiten in AGENTS.md unter «Konventionen» ein: Adapter-Konfiguration in vite.config.ts, Umgebungsvariablen über $app/env/private (MONGODB_URI mit defineEnvVars deklariert), Imports über #lib/... mit Dateiendung. Korrigiere auch alle anderen Stellen in AGENTS.md, die noch von SvelteKit 2 ausgehen.
- Fülle in der Projektübersicht der README auch diese Felder aus: Projekttitel «Gitarren-Lern-App» (Arbeitstitel) und GitHub-Repository https://github.com/SpyroCrypt/gitarren-app. Alle übrigen Platzhalter bleiben.
- Notiere im KI-Protokoll beim ersten Eintrag, dass mein Prompt von SvelteKit 2 ausging und du die Abweichungen in Schritt 0 anhand der installierten Version erkannt hast.
Dann mach mit Schritt 1 weiter.
~~~

Eine erste Fassung des Prompts ohne Schritt 0 habe ich während der Ausführung abgebrochen und durch den obigen Prompt ersetzt. Es wurden dabei keine Projektdateien geändert.

**Modus:** direkt ausgeführt (kein Plan-Modus), mit Stopp und Rückfrage nach Schritt 0

**Abweichung SvelteKit 2 / 3:** Mein Prompt ging von SvelteKit 2 aus. Claude Code hat die Abweichungen in Schritt 0 anhand der installierten Version (SvelteKit 3.4.1) erkannt und vor dem Weitermachen gemeldet:

| Im Prompt bzw. in SvelteKit 2 | In SvelteKit 3 |
|---|---|
| Adapter in `svelte.config.js` | Datei wird nicht mehr unterstützt, Adapter in `vite.config.ts` |
| `$env/dynamic/private` | veraltet, ersetzt durch `$app/env/private` mit `defineEnvVars` |
| Imports über `$lib` | entfernt, ersetzt durch `#lib` |

Beim Nachprüfen für die AGENTS.md kamen nach Schritt 0 weitere Punkte dazu: Deklaration in `src/env.ts`, Dateiendung bei `#lib`, `$app/state` statt `$app/stores`, `$app/env` statt `$app/environment`, `refreshAll` statt `invalidateAll`.

**Was Claude Code gemacht hat:** AGENTS.md, CLAUDE.md, KI-Protokoll, Doku-Ordner und `.env.example` angelegt und die README durch die Moodle-Vorlage mit den sechs freigegebenen Feldern ersetzt. Nach meiner Zustimmung `@sveltejs/adapter-auto` durch `@sveltejs/adapter-netlify` ersetzt, Vitest installiert und das Script `test` ergänzt. VORLAGE_README.md lag nicht im Projekt; verwendet wurde die im Chat angehängte Datei, zu löschen war nichts. `.env` stand bereits in `.gitignore`.

- Neu: `AGENTS.md`, `CLAUDE.md`, `.env.example`, `docs/ki-einsatz.md`, `docs/screenshots/.gitkeep`, `docs/evaluation/.gitkeep`
- Geändert: `README.md`, `package.json`, `package-lock.json`, `vite.config.ts`

**Wie das Ergebnis geprüft wurde:**

- `npm run check`: 0 Fehler, 0 Warnungen
- `npm run test`: erfolgreich beendet, es gibt aber noch keine Tests (`--passWithNoTests`)
- `npm run build`: erfolgreich mit `adapter-netlify` (nur lokal, kein Deployment)
- Dev-Server: Startseite antwortet mit HTTP 200; nicht visuell im Browser geprüft
- README: per `diff` mit der Vorlage verglichen, nur die freigegebenen Felder weichen ab
- SvelteKit-3-Regeln: im installierten Quellcode nachgeschlagen; `src/env.ts`, `$app/env/private`, `#lib` mit Dateiendung und `$app/state` zusätzlich mit temporären Dateien getestet (check und Build grün, ohne Dateiendung Fehler), danach wieder gelöscht

**Was ich selbst prüfen soll:**

- AGENTS.md durchlesen: Stimmen alle Regeln?
- README in der GitHub-Vorschau ansehen
- Modell hier und in README Kap. 6.1 ergänzen
- `npm run dev` starten und die Startseite im Browser öffnen
- Moodle-Anforderungen: Passt der Technologie-Stack in Kap. 3.4.2?

**Meine Prüfung / Korrekturen:**
- AGENTS.md wurde von mir durchgelesen und alles stimmt. Korrektur: Deployemnt ergänzt
- README wird auf GitHub angezeigt
- Claude Code: Opus 5.5

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 2 – Netlify-Deployment konfigurieren

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
Ich will die App jetzt nach dem Moodle-Tutorial «Deployment auf Netlify» deployen. Das Tutorial geht von vite.config.js aus, wir haben vite.config.ts (TypeScript). Bitte prüfe und korrigiere, falls nötig:

1. vite.config.ts: adapter-netlify muss so konfiguriert sein wie im Tutorial:
   adapter({ edge: false, split: false, publish: 'build' })
2. .gitignore muss diese Einträge enthalten: node_modules, .output, .vercel, .netlify, /.svelte-kit, /build
3. In tsconfig.json zeigt VS Code bei "extends": "$app/tsconfig" einen Fehler (1 Problem). Finde heraus, ob das ein echter Fehler ist oder nur der TypeScript-Server von VS Code neu gestartet bzw. "svelte-kit sync" ausgeführt werden muss.
4. Führe npm run build lokal aus und melde, ob der Build durchläuft und der Ordner build erzeugt wird.
5. Ergänze in AGENTS.md unter «Befehle» bzw. «Deployment»: Deployment auf Netlify, automatisch bei Push auf main; Umgebungsvariable MONGODB_URI muss in Netlify gesetzt werden.

Zeig mir danach die Änderungen und schlag eine Commit-Message vor (z.B. "chore: configure netlify deployment"). Erst committen und pushen, wenn ich zustimme. KI-Protokoll wie gewohnt ergänzen.
~~~

Beilage zum Prompt: Moodle-Tutorial «Deployment auf Netlify» (PDF)

**Modus:** direkt ausgeführt (kein Plan-Modus)

**Was Claude Code gemacht hat:** Die Adapter-Optionen aus dem Tutorial in `vite.config.ts` eingetragen und in AGENTS.md den Abschnitt «Deployment» ergänzt. Den Fehler in `tsconfig.json` untersucht und den fehlenden Ordner mit `svelte-kit sync` neu erzeugt; `tsconfig.json` selbst blieb unverändert. `.gitignore` enthielt bereits alle sechs verlangten Einträge.

- Geändert: `vite.config.ts`, `AGENTS.md`, `docs/ki-einsatz.md`

**Ursache des tsconfig-Fehlers:** Der Fehler war echt. `$app/tsconfig` verweist auf den generierten Ordner `node_modules/$app`, und dieser fehlte. Laut npm-Log lief um 16:58 `npm i -D @sveltejs/adapter-netlify` (Befehl aus dem Tutorial). In einer Kopie des Projekts nachgestellt: `npm i -D <paket>` entfernt den Ordner, `npm i`, `npm ci`, `npm run build` und `svelte-kit sync` erzeugen ihn neu.

**Wie das Ergebnis geprüft wurde:**

- `tsc --showConfig`: vor `svelte-kit sync` Fehler TS6053, danach erfolgreich; `tsc --noEmit` ohne Fehler
- Anzeige in VS Code: meldete den Fehler nach dem Sync weiterhin, der TypeScript-Server muss neu gestartet werden
- `npm run check`: 0 Fehler, 0 Warnungen
- `npm run test`: erfolgreich beendet, es gibt noch keine Tests
- `npm run build`: erfolgreich, Ordner `build` (13 Dateien) und `.netlify/v1` mit einer Function erzeugt, beide von Git ignoriert
- Adapter-Optionen in den Typdefinitionen der installierten Version 7.1.0 nachgeschlagen
- Nicht geprüft: Deployment auf Netlify, Darstellung im Browser

**Was ich selbst prüfen soll:**

- In VS Code «TypeScript: Restart TS Server» ausführen und prüfen, ob der Fehler in `tsconfig.json` weg ist
- Deployment auf Netlify gemäss Tutorial einrichten; Variable heisst `MONGODB_URI`, nicht `DB_URI` wie im Tutorial
- Node-Version in Netlify: SvelteKit verlangt mindestens 22.17
- Deployte App im Browser öffnen

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 3 – Umsetzung planen

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
Wir planen jetzt die Umsetzung des Prototyps. Im Anhang ist der Screenshot meines Figma-Mockups. Bitte ändere noch nichts, sondern erstelle einen Plan. Stell Rückfragen, wo etwas unklar ist.

## Mockup (7 Screens, Navigation unten: Heute, Lernpfad, Akkorde, Tagebuch)
- Heute: Begrüssung, Streak («5 Tage in Folge»), «Heute noch 15 Min. üben», Liste «Heutige Übung», Button «Übung starten»
- Lernpfad: Fortschritt («Level 1–3 von 8 erledigt» + Balken), Liste von 8 Lektionen (erledigt / aktuell / offen)
- Lektion: Titel, Lektionsnummer, Dauer, Video-Platzhalter, Anleitungstext, Button «Als erledigt markieren», Zurück
- Akkorde: Suchfeld, Raster mit Akkorden (C, G, A, D, Am, E, Dm, Em, F)
- Akkord-Detail: Name (z.B. A-minor), Griffdiagramm (Saiten, Bünde, Fingernummern, x/o für gedämpft/leer), Legende, Tipp
- Tagebuch: Button «+ Neuer Eintrag», Liste der Einträge (Datum, Dauer, Notiz), neueste zuerst
- Neuer Eintrag: Datum, Dauer (Minuten), Notiz, Button «Speichern», Zurück

## Workflows
- Hauptworkflow «Übungstagebuch führen» (muss End-to-End funktionieren): Tagebuch-Übersicht (Daten aus MongoDB) → Neuer Eintrag erfassen → Validierung → Speichern → zurück zur Liste mit Erfolgsmeldung → Eintrag bearbeiten (gleiches Formular wiederverwenden) → Eintrag löschen (mit Bestätigung). Bearbeiten/Löschen fehlt im Mockup und muss ergänzt werden.
- Zweiter Workflow «Lektion abschliessen»: Lernpfad → Lektion → «Als erledigt markieren» → Fortschritt im Lernpfad aktualisiert (persistent in MongoDB).
- Unterstützend: Akkorde nachschlagen (Suche/Filter, Detailseite) und Heute-Dashboard (Streak und heutige Minuten werden aus den Tagebuch-Einträgen berechnet).

## Rahmen
- Ein-Personen-Prototyp ohne Login (keine Benutzerverwaltung; Rollen wären eine spätere Erweiterung).
- Mobile-first, Layout und Bezeichnungen nah am Mockup.
- Inhalte (Lektionen, Akkorde) sind eigene Texte, gespeichert in MongoDB und über ein Seed-Skript befüllt. Keine geschützten Songtexte (Regel in AGENTS.md). Video bleibt ein Platzhalter.
- Akkord-Diagramme selbst als Svelte-Komponente (z.B. SVG) zeichnen, keine fremden Bilder.

## Was der Plan enthalten soll
1. Routen / Informationsarchitektur: alle Seiten mit URL und wie man dorthin gelangt (inkl. Bearbeiten-Route und Lösch-Action).
2. Datenmodell: MongoDB-Collections mit Feldern und Typen (z.B. lessons, chords, journalEntries, Lernfortschritt). Begründe, wo der Lernfortschritt gespeichert wird.
3. Komponentenstruktur: wiederverwendbare Komponenten (z.B. BottomNav, PageHeader mit Zurück, ProgressBar, ChordDiagram, JournalForm, Erfolgs-/Fehlermeldung, EmptyState) und wo sie verwendet werden.
4. Validierungsregeln für das Tagebuch-Formular (z.B. Datum Pflicht und nicht in der Zukunft, Dauer ganze Zahl 1–300, Notiz max. 500 Zeichen) und wie Fehler angezeigt werden.
5. Vorschlag, wie «Heutige Übung» auf der Heute-Seite sinnvoll vereinfacht werden kann (z.B. nächste offene Lektion + Tagesziel 15 Min.) – als Rückfrage an mich.
6. Arbeitspakete in sinnvoller Reihenfolge: zuerst DB-Anbindung + Hauptworkflow, dann zweiter Workflow, dann Akkorde/Heute, dann Validierung/Feedback, UI-Feinschliff zuletzt. Jedes Paket so klein, dass es ein Commit bzw. ein GitHub Issue ist, mit 2–4 prüfbaren Akzeptanzkriterien.
7. Welche Funktionen mit Vitest getestet werden (reine Logik in #lib, z.B. Validierung, Streak-Berechnung, Fortschritt in Prozent – inkl. Randfälle wie leere Liste).

Wenn ich den Plan freigebe: Speichere ihn als docs/planung.md, ergänze AGENTS.md um Routen und Datenmodell (kurz), und trag den Eintrag ins KI-Protokoll ein. Noch keinen Code für die Features schreiben.
~~~

Beilage zum Prompt: Screenshot des Figma-Mockups (7 Screens)

**Modus:** Plan-Modus, Plan von mir ohne Änderungen freigegeben

**Rückfragen von Claude Code und meine Antworten:**

| Rückfrage | Antwort |
|---|---|
| Wie soll «Heutige Übung» funktionieren? (automatisch / automatisch plus Akkord / manuell abhakbar) | Automatische Checkliste (von Claude Code empfohlen) |
| Welche Unstimmigkeiten im Mockup korrigieren? (Titel Lektion 4, Legende und Tipp bei Am, «A-Moll», Fortschrittstext) | Alle vier |
| Offene Lektionen frei zugänglich, «erledigt» rückgängig? | Frei und rückgängig (von Claude Code empfohlen) |
| PDF nennt 8 Seiten, Screenshot zeigt 7: fehlt ein Screen? | Nein, 7 stimmen (von Claude Code empfohlen) |

**Was Claude Code gemacht hat:** Vor dem Plan das Mockup, die Modul-Anforderungen, Übung 11 und meine Vorarbeiten (Projektidee, Skizzieren, UI) gelesen und dabei die oben genannten Unstimmigkeiten gefunden. Nach der Freigabe den Plan unverändert als `docs/planung.md` gespeichert und AGENTS.md um «Routen» und «Datenmodell» ergänzt. Kein Feature-Code, keine Installation.

- Neu: `docs/planung.md`
- Geändert: `AGENTS.md`, `docs/ki-einsatz.md`

**Nachtrag:** Nach der Freigabe habe ich die Annahmen geprüft. Streak-Regel, freiwillige Notiz und «Hänschen klein» habe ich bestätigt, die Begrüssung «Hallo Lena!» durch ein neutrales «Hallo!» ersetzen lassen. `docs/planung.md` wurde entsprechend angepasst.

**Wie das Ergebnis geprüft wurde:**

- Technische Annahmen im Quellcode von SvelteKit 3.4.1 nachgeschlagen: `MONGODB_URI` wird auch beim Build geprüft, Redirects über `use:enhance` laden die Daten neu, benannte und Default-Actions lassen sich nicht mischen
- Node 24 führt TypeScript direkt aus; Datumsbestimmung für Europe/Zurich um Mitternacht kurz ausgeführt
- `npm run check`: 0 Fehler, 0 Warnungen
- `npm run test`: erfolgreich beendet, es gibt noch keine Tests
- Nicht geprüft: Verhalten im Browser, MongoDB-Verbindung und Seed-Aufruf (noch nicht umgesetzt)

**Was ich selbst prüfen soll:**

- `docs/planung.md` durchlesen, vor allem «Annahmen» (Streak-Regel, Name «Lena», Notiz freiwillig, «Hänschen klein»), denn diese hat Claude Code festgelegt
- Reihenfolge und Grösse der 21 Arbeitspakete; Issues auf GitHub anlegen
- Vorbereitung für Paket 1: Atlas-Cluster, `.env`, `MONGODB_URI` in Netlify vor dem Push

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**
