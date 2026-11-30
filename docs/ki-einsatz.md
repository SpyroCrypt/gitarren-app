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

---

## Eintrag 4 – MONGODB_URI deklarieren

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
Lege die Deklaration für MONGODB_URI an, so wie es SvelteKit 3 vorsieht (defineEnvVars). Da wir TypeScript verwenden, als .ts-Datei (z.B. src/env.ts), nicht als .js. Der Wert selbst bleibt nur in .env bzw. in Netlify. Gib ihn nirgends aus.
~~~

**Modus:** direkt ausgeführt (kein Plan-Modus)

**Was Claude Code gemacht hat:** `src/env.ts` mit `defineEnvVars` angelegt (privat, zur Laufzeit gelesen). Eine Prüfung lehnt leere Werte und solche ohne `mongodb://` oder `mongodb+srv://` ab; die Fehlermeldungen enthalten den Wert nicht. Teil von Arbeitspaket 1, der Rest des Pakets ist offen.

- Neu: `src/env.ts`
- Geändert: `docs/ki-einsatz.md`

**Wie das Ergebnis geprüft wurde:**

- `npm run check`: 0 Fehler, 0 Warnungen; Typ für `MONGODB_URI` wird erzeugt
- `npm run test`: erfolgreich beendet, es gibt noch keine Tests
- `npm run build` mit erfundenem gültigem Wert: erfolgreich; mit leerem, ungültigem und fehlendem Wert: bricht mit Meldung ab
- Testwerte kommen weder in der Build-Ausgabe noch in den erzeugten Dateien vor
- Nicht geprüft: echte Verbindung, da noch keine `.env` vorhanden war

**Was ich selbst prüfen soll:**

- `.env` anlegen und `MONGODB_URI` in Netlify setzen, bevor gepusht wird

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 5 – Arbeitspaket 1: MongoDB anbinden

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
Danke. Zu deinen Annahmen:
- Streak: so übernehmen.
- Begrüssung: statt «Hallo Lena!» neutral «Hallo!» (kein fester Name).
- Notiz freiwillig: ok.
- «Erster Song»: «Hänschen klein» mit G und D ist ok (gemeinfrei). Trag es als Quelle in README Kap. 7 ein.
Passe docs/planung.md entsprechend an.

Zu Paket 1 – Voraussetzungen sind erledigt:
- Atlas: Datenbankbenutzer mit readWrite nur auf die DB gitarren-app und starkem Passwort ist eingerichtet, Netzwerkzugriff 0.0.0.0/0 ist gesetzt.
- MONGODB_URI steht in meiner lokalen .env (mit Datenbankname gitarren-app) und ist in Netlify gesetzt. Gib den Wert nirgends aus – weder im Chat noch in Logs, Dateien oder im KI-Protokoll.
- OK: du darfst mongodb 7.x installieren.

Reihenfolge:
1. Prüfe mit git, dass .env ignoriert wird und nicht im Repository ist (z.B. git check-ignore / git status). Falls doch: sofort stoppen und mir melden.
2. Committe und pushe die angepasste Planung (Commit-Message wie vorgeschlagen).
3. Prüfe, ob die GitHub CLI (gh) installiert und angemeldet ist. Lege noch keine Issues an, melde mir nur das Ergebnis – die Issues für die Arbeitspakete machen wir als nächsten Schritt.
4. Paket 1: Zeig mir zuerst kurz Umfang und Akzeptanzkriterien aus docs/planung.md. Setze es dann um:
   - MONGODB_URI so deklarieren, wie es SvelteKit 3 vorsieht (defineEnvVars), als .ts-Datei, nicht .js
   - DB-Verbindung nur serverseitig in #lib/server/ (eine wiederverwendbare Verbindung, nicht pro Request neu)
   - Prüfe als Erstes, ob die Verbindung zur Datenbank klappt, und melde das Ergebnis (ohne den Connection String auszugeben). Bei einem Verbindungsfehler: Fehlermeldung erklären und mögliche Ursachen nennen (z.B. Passwort, Netzwerkzugriff, Datenbankname).
5. npm run check, npm run test und npm run build müssen grün sein.
6. KI-Protokoll ergänzen, Commit-Message vorschlagen. Paket 1 erst nach meinem OK committen und pushen.
~~~

**Modus:** direkt ausgeführt (kein Plan-Modus), nach dem freigegebenen Plan aus Eintrag 3

**Was Claude Code gemacht hat:** Planung angepasst, committet und gepusht (`c9263a1`) und die Quelle zu «Hänschen klein» in README Kap. 7 eingetragen (noch nicht committet). `mongodb` 7.9.1 installiert, die Verbindung geprüft und `src/lib/server/db.ts` angelegt: eine gemeinsame Verbindung pro Server-Instanz, erst beim ersten Zugriff aufgebaut, Fehler ohne Teile des Connection Strings. Die Deklaration `src/env.ts` stammt aus Eintrag 4.

- Neu: `src/lib/server/db.ts` (und `src/env.ts` aus Eintrag 4)
- Geändert: `package.json`, `package-lock.json`, `README.md`, `docs/planung.md`, `docs/ki-einsatz.md`

**Befunde:**

- **Datenbankname:** In der lokalen `.env` fehlt er im Connection String, verwendet wird dadurch die Standard-Datenbank `test` statt `gitarren-app`.
- **Rechte:** Der Datenbankbenutzer hat `readWriteAnyDatabase`, nicht nur `readWrite` auf `gitarren-app`.
- **Geheimnis in generierter Datei:** `npm run dev` und `npm run test` schreiben den Wert in `.svelte-kit/generated/dev/env/config.js` (SvelteKit-Verhalten, von Git ignoriert, nicht Teil des Builds). Die Aussage in Eintrag 4, Testwerte kämen in erzeugten Dateien nicht vor, gilt daher nur für `build`.
- **Fehler von Claude Code:** Der erste Entwurf von `db.ts` hätte nach einem sofortigen Verbindungsfehler keine neuen Versuche mehr zugelassen. Claude Code hat das vor dem Testen selbst bemerkt und korrigiert.
- **Typen:** Die Optionen des Treibers brauchen `@types/node`. Statt einer weiteren Dependency wird ein Cast verwendet.
- **GitHub CLI:** nicht installiert, keine Issues angelegt.

**Wie das Ergebnis geprüft wurde:**

- Geheimnis: `.env` ignoriert und nie committet; kein Teil des Werts in Projektdateien, Git-Historie, Build-Ausgabe, Build-Ergebnis oder Server-Log
- Verbindung: Ping und Lesezugriff erfolgreich, nur lesend getestet
- Temporäre Route (danach gelöscht) im Dev-Server und direkt in der gebauten Netlify-Function: Ping erfolgreich, gleichzeitige Zugriffe teilen sich eine Verbindung
- Fehlerfälle: nicht erreichbar (Fehler nach 5,0 s), unbekannter Host, ungültiger URI, falsches Passwort; jeweils Fehler 503 ohne Connection String
- Build ohne erreichbare Datenbank: erfolgreich
- `npm run check`: 0 Fehler, 0 Warnungen; `npm run test`: erfolgreich beendet, es gibt noch keine Tests; `npm run build`: erfolgreich
- Nicht geprüft: Schreibzugriff, Deployment auf Netlify, Wert der Variable in Netlify

**Was ich selbst prüfen soll:**

- Datenbanknamen in `.env` und in Netlify ergänzen, Rechte des Benutzers in Atlas einschränken
- Für die Abgabe die Zip-Datei über GitHub erzeugen: ein Zip des Projektordners würde `.env` und `.svelte-kit` enthalten
- Quellenangabe in README Kap. 7

**Nachtrag, mein Folgeprompt (wörtlich):**

~~~text
.env ist korrigiert (Datenbankname gitarren-app ergänzt), Netlify-Wert ebenfalls. Bitte Verbindung kurz nochmals prüfen, dann Paket 1 committen und auf main pushen. GitHub Issues machen wir später, gh lasse ich vorerst weg.
~~~

Erneut geprüft (nur lesend): Verbindung erfolgreich, Datenbankname ist `gitarren-app`. Der Benutzer hatte zu diesem Zeitpunkt weiterhin `readWriteAnyDatabase`. Der Wert in Netlify ist für Claude Code nicht einsehbar.

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 6 – Arbeitspaket 2: Layout und Navigation

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
ja
~~~

Antwort auf die Frage von Claude Code: «Als Nächstes käme Paket 2 (Layout, Navigation unten, Fehlerseite). Soll ich damit beginnen?»

**Modus:** direkt ausgeführt (kein Plan-Modus), nach dem freigegebenen Plan aus Eintrag 3

**Was Claude Code gemacht hat:** Layout mit fester Navigation unten, Seitentitel-Komponente mit optionalem «Zurück», deutsche Fehlerseite (404, 503, übrige) und vier Hauptseiten mit Platzhaltertext angelegt. Die Logik für den aktiven Navigationspunkt liegt mit Tests in `src/lib/navigation.ts` (im Plan nicht vorgesehen). Die Farben sind vorläufig, der Feinschliff folgt in Paket 19.

- Neu: `src/app.css`, `src/lib/navigation.ts`, `src/lib/navigation.test.ts`, `src/lib/components/BottomNav.svelte`, `src/lib/components/PageHeader.svelte`, `src/routes/+error.svelte`, `+page.svelte` in `src/routes/lernpfad`, `akkorde` und `tagebuch`
- Geändert: `src/app.html` (`lang="de"`), `src/routes/+layout.svelte`, `src/routes/+page.svelte`, `docs/ki-einsatz.md`

**Wie das Ergebnis geprüft wurde:**

- `npm run check`: 0 Fehler, 0 Warnungen; `npm run test`: 9 Tests erfolgreich; `npm run build`: erfolgreich
- Edge (headless, gesteuert von Claude Code): alle vier Seiten über die Navigation erreicht, genau ein Punkt aktiv, kein Neuladen, keine Konsolenfehler
- Fehlerseite: 404 auf unbekannter URL und Unterseite, 503 und 500 mit temporären Routen (danach gelöscht); Link zur Startseite funktioniert, interne Fehlertexte erscheinen nicht
- Keine horizontale Scrollleiste bei 320, 360 und 1280 px; Navigationspunkte 84 × 44 px bei 360 px
- Screenshots (mobil, Fehlerseite, Desktop) von Claude Code angesehen
- Nicht geprüft: echtes Smartphone, andere Browser, Deployment auf Netlify

**Was ich selbst prüfen soll:**

- App auf dem Smartphone öffnen: Navigation gut erreichbar, Inhalt nicht verdeckt
- Texte der Fehlerseite und Platzhalter
- Vergleich mit dem Mockup (Aufbau, noch nicht die Farben)

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 7 – Arbeitspaket 3: Validierung und Datumsfunktionen

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
beginn
~~~

Antwort auf die Frage von Claude Code: «Als Nächstes käme Paket 3 (feat: add journal validation and date helpers) […] Soll ich damit beginnen?»

**Modus:** direkt ausgeführt (kein Plan-Modus), nach dem freigegebenen Plan aus Eintrag 3

**Was Claude Code gemacht hat:** Datumsfunktionen («heute» in Zürich, Datum prüfen, Tage addieren, Anzeigeformat) und die Validierung des Tagebuch-Formulars als reine Funktionen mit Tests geschrieben. `--passWithNoTests` ist aus dem Script `test` entfernt. Über den Plan hinaus zeigt das Datumsformat das Jahr an, wenn es nicht das laufende ist.

- Neu: `src/lib/dates.ts`, `src/lib/dates.test.ts`, `src/lib/journal-validation.ts`, `src/lib/journal-validation.test.ts`
- Geändert: `package.json`, `AGENTS.md`, `docs/ki-einsatz.md`

**Wie das Ergebnis geprüft wurde:**

- `npm run check`: 0 Fehler, 0 Warnungen; `npm run test`: 118 Tests erfolgreich; `npm run build`: erfolgreich
- Tests in vier System-Zeitzonen ausgeführt (UTC, Zürich, Los Angeles, Auckland): gleiches Ergebnis
- Qualität der Tests: 43 Fehler absichtlich in den Code eingebaut, 41 wurden von den Tests erkannt. Die zwei übrigen ändern das Verhalten nicht (doppelt abgesicherte Datumsprüfung). Danach Originalcode wiederhergestellt
- Ohne gefundene Tests schlägt der Testlauf jetzt fehl
- Nicht geprüft: Zusammenspiel mit dem Formular (folgt in Paket 5)

**Was ich selbst prüfen soll:**

- Texte der Fehlermeldungen in `src/lib/journal-validation.ts`
- Offene Fragen: Meldung bei negativer Dauer, frühestes erlaubtes Datum (beantwortet, siehe Nachtrag)

**Nachtrag, mein Folgeprompt (wörtlich):**

~~~text
die zwei empfaehlungen uebernehmen
~~~

Claude Code hatte zwei Änderungen am freigegebenen Plan empfohlen, die ich übernommen habe: Eine negative Dauer ergibt die Meldung zum Bereich 1–300 statt «ganze Zahl», und ein Datum vor dem 01.01.2000 wird mit «Bitte prüfe das Jahr.» abgelehnt. Geändert: `src/lib/journal-validation.ts` und `.test.ts`, `docs/planung.md` (Kap. 4 und 7). Geprüft: `check` 0 Fehler, 128 Tests erfolgreich, Build erfolgreich; von 48 eingebauten Fehlern wurden 46 erkannt, die zwei übrigen ändern wie oben das Verhalten nicht.

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 8 – Arbeitspaket 4: Tagebuch-Liste

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
die rechte wurden angepasst und im netlify sieht man die seite wie es angepasst wurde. paket 4 anfangen mit testeintraege anlegen und wieder entfernen
~~~

**Modus:** direkt ausgeführt (kein Plan-Modus), nach dem freigegebenen Plan aus Eintrag 3

**Was Claude Code gemacht hat:** Liste der Tagebuch-Einträge aus MongoDB (neueste zuerst), Leerzustand und einheitliche Behandlung von Datenbankfehlern (Fehlerseite 503, Log ohne Teile des Connection Strings) umgesetzt. `/tagebuch/neu` ist ein Platzhalter, damit die Links nicht ins Leere führen; «Bearbeiten» an den Einträgen folgt mit Paket 6.

- Neu: `src/lib/journal.ts`, `src/lib/server/journal.ts`, `src/lib/components/EmptyState.svelte`, `src/lib/components/JournalEntryCard.svelte`, `src/routes/tagebuch/+page.server.ts`, `src/routes/tagebuch/neu/+page.svelte`
- Geändert: `src/lib/server/db.ts`, `src/routes/tagebuch/+page.svelte`, `src/app.css`, `docs/ki-einsatz.md`

**Befund:** Bei der Kontrolle vor dem Start hatte der Datenbankbenutzer `readWrite` auf der Datenbank `GitarrenLernen`, der Connection String zeigt aber auf `gitarren-app`. Der Zugriff wird deshalb abgelehnt. Claude Code hat keine Testeinträge angelegt, auch nicht in `GitarrenLernen`, sondern mit einem lokalen Ersatzserver geprüft und nachgefragt.

**Wie das Ergebnis geprüft wurde:**

- `npm run check`: 0 Fehler, 0 Warnungen; `npm run test`: 128 Tests erfolgreich (keine neuen, da DB-Zugriff und Oberfläche); `npm run build`: erfolgreich
- Edge (headless) mit lokalem Ersatzserver, der das MongoDB-Protokoll spricht: Sortierung (auch mehrere am selben Tag), Format, Vorjahr, leere, mehrzeilige und lange Notiz, HTML in der Notiz wird nicht ausgeführt, Leerzustand, Links, keine Scrollleiste bei 360 px, letzter Eintrag nicht verdeckt
- Fehlerfälle: Zugriff verweigert (Ersatzserver und echtes Atlas), Verbindungsabbruch, nicht erreichbar; jeweils Fehlerseite 503 ohne interne Angaben, danach wieder normal
- Screenshots (Liste, Leerzustand) von Claude Code angesehen
- Nicht geprüft: Lesen echter Einträge aus Atlas, Deployment auf Netlify

**Was ich selbst prüfen soll:**

- Rechte in Atlas oder Datenbankname im Connection String (`.env` und Netlify) angleichen
- Liste mit dem Mockup vergleichen, Text des Leerzustands

**Nachtrag, mein Folgeprompt (wörtlich):**

~~~text
Neuer DB-User ist in .env und Netlify eingetragen, bitte Verbindung nochmals prüfen
~~~

Geprüft: Verbindung erfolgreich, Datenbank `gitarren-app`, Rechte `readWrite` nur auf `gitarren-app`. Danach vier Testeinträge in `journalEntries` angelegt: Leerzustand, Liste und Sortierung stimmen mit Atlas, im Dev-Server (Edge) und in der gebauten Netlify-Function. Die Testeinträge wurden anhand ihrer IDs gelöscht, `journalEntries` ist wieder leer. Eine vorhandene leere Collection «tagebuch eintraege» wird von der App nicht verwendet und blieb unberührt.

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**

---

## Eintrag 9 – Arbeitspaket 5: Eintrag erfassen

**Datum:** 30.11.2026

**Mein Prompt (wörtlich):**

~~~text
beginn und du darfst
~~~

Antwort auf die Frage von Claude Code, ob es mit Paket 5 (feat: create journal entry) beginnen und dafür wieder Testeinträge anlegen und anhand ihrer IDs löschen darf.

**Modus:** direkt ausgeführt (kein Plan-Modus), nach dem freigegebenen Plan aus Eintrag 3

**Was Claude Code gemacht hat:** Formular für neue Einträge mit serverseitiger Prüfung, Speichern in MongoDB und einmaliger Erfolgsmeldung in der Liste umgesetzt. Formular und Speicherlogik sind so aufgeteilt, dass «Bearbeiten» (Paket 6) sie wiederverwenden kann. Die Sperre des Buttons beim Senden war erst für Paket 18 geplant und ist bereits enthalten.

- Neu: `src/lib/server/flash.ts` und `.test.ts`, `src/lib/server/journal-form.ts`, `src/routes/tagebuch/neu/+page.server.ts`, Komponenten `JournalForm`, `FormField`, `StatusMessage`, `SubmitButton`
- Geändert: `src/lib/server/journal.ts`, `src/routes/tagebuch/+page.server.ts` und `+page.svelte`, `src/routes/tagebuch/neu/+page.svelte`, `src/app.css`, `docs/ki-einsatz.md`

**Fehler im ersten Entwurf von Claude Code, beim Testen gefunden und korrigiert:**

- Zwei Klicks im selben Moment speicherten zwei Einträge, weil der Button erst nach dem nächsten Rendern gesperrt ist.
- Bei einem Netzwerkausfall wäre die Fehlerseite erschienen und die Eingaben wären verloren gegangen.

**Wie das Ergebnis geprüft wurde:**

- `npm run check`: 0 Fehler, 0 Warnungen; `npm run test`: 136 Tests erfolgreich (8 neue zur Erfolgsmeldung); `npm run build`: erfolgreich
- Edge (headless) mit lokalem Ersatzserver: Vorbelegung, alle Fehlermeldungen am Feld, Werte bleiben stehen, Schreibzugriff verweigert, Browser offline, Doppelklick, zweimal Enter, Sperre und Text des Buttons, Meldung nach Neuladen weg, keine Scrollleiste bei 320 und 360 px
- Ohne JavaScript und mit manipulierten Anfragen (Datei statt Text, zusätzliche und fehlende Felder, JSON): nur gültige Einträge mit den vorgesehenen Feldern werden gespeichert
- Gebaute Netlify-Function: Anfragen fremder Herkunft werden mit 403 abgewiesen (im Dev-Modus ist dieser Schutz von SvelteKit nicht aktiv), Cookie ist `HttpOnly`, `Secure`, `SameSite=Lax`
- Atlas: über das Formular einen Testeintrag erfasst, in Liste und Datenbank geprüft, anhand der ID gelöscht; `journalEntries` war vorher und nachher leer
- Screenshots (Formular, Fehler, Erfolg) von Claude Code angesehen
- Nicht geprüft: Deployment auf Netlify, echtes Smartphone, andere Browser

**Was ich selbst prüfen soll:**

- Auf dem Smartphone einen Eintrag erfassen: Datumsauswahl, Zifferntastatur, Meldung
- Texte der Meldungen, Feldbezeichnung «Dauer in Minuten» (im Mockup «Dauer» mit «10 Minuten» im Feld)

**Meine Prüfung / Korrekturen:**

**Was gut / nicht gut funktioniert hat:**
