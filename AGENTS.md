# AGENTS.md

## Projekt

Prototyp einer Web-App, die Anfänger:innen und Leuten, die schon etwas spielen, Gitarre beibringt (Modul Prototyping, ZHAW, Einzelarbeit).

Stack: SvelteKit 3 mit Svelte 5 (Runes), TypeScript, MongoDB, Git/GitHub, Deployment auf Netlify (`@sveltejs/adapter-netlify`).

## Befehle

| Befehl | Script in package.json |
|---|---|
| `npm run dev` | `vite dev` |
| `npm run build` | `vite build` |
| `npm run check` | `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` |
| `npm run test` | `vitest run --passWithNoTests` |

## Deployment

- Netlify, automatisch bei jedem Push auf `main` (Build `npm run build`, Publish-Verzeichnis `build`)
- Die Umgebungsvariable `MONGODB_URI` muss in Netlify gesetzt werden

## Projektstruktur

- `src/routes` – Seiten
- `src/lib/components` – UI-Komponenten
- `src/lib/server` – DB-Zugriff
- `src/lib` – reine Logik und Typen
- `docs/ki-einsatz.md` – KI-Protokoll
- `docs/screenshots/` – Screenshots für die Doku
- `docs/evaluation/` – Testmaterial und Auswertung

## Routen

Details, Komponenten, Validierung und Arbeitspakete: `docs/planung.md`

| URL | Seite | Actions |
|---|---|---|
| `/` | Heute | – |
| `/lernpfad` | Lernpfad | – |
| `/lernpfad/[slug]` | Lektion | `complete`, `reopen` |
| `/akkorde` | Akkorde mit Suche | – |
| `/akkorde/[slug]` | Akkord-Detail | – |
| `/tagebuch` | Tagebuch | – |
| `/tagebuch/neu` | Neuer Eintrag | `save` |
| `/tagebuch/[id]/bearbeiten` | Eintrag bearbeiten | `save`, `delete` |

## Datenmodell

MongoDB-Collections (der Datenbankname steht in `MONGODB_URI`):

- `journalEntries`: `date` (string `YYYY-MM-DD`), `durationMinutes`, `note`, `createdAt`, `updatedAt`
- `lessons`: `slug`, `order`, `level`, `title`, `durationMinutes`, `instructions[]`, `chordSlugs[]`
- `chords`: `slug`, `symbol`, `name`, `searchTerms[]`, `frets[6]` (`null` = x, `0` = leer), `fingers[6]`, `tip`, `order`
- `lessonProgress`: `lessonSlug`, `completedAt` (ein Dokument pro erledigter Lektion)

Streak, Minuten heute, Fortschritt und Checkliste werden berechnet, nicht gespeichert. «Heute» gilt in der Zeitzone Europe/Zurich.

## Konventionen

**SvelteKit 3 (nicht SvelteKit 2)**

- Konfiguration inkl. Adapter in `vite.config.ts` im Plugin `sveltekit({ … })`. Kein `svelte.config.js`: wird nicht mehr unterstützt.
- Umgebungsvariablen in `src/env.ts` mit `defineEnvVars` (aus `@sveltejs/kit/env`) als `export const variables` deklarieren und aus `$app/env/private` importieren. Kein `$env/…` (veraltet).
- Imports über `#lib/...` mit Dateiendung, z.B. `#lib/chords.ts`, `#lib/components/Card.svelte`. Kein `$lib` (entfernt).
- `$app/state` statt `$app/stores` (entfernt), `$app/env` statt `$app/environment` (veraltet).
- Bei `update()` in `use:enhance` `refreshAll` statt `invalidateAll` (veraltet).

**Allgemein**

- Svelte 5 Runes (`$state`, `$derived`, `$props`), keine Legacy-Syntax
- Daten laden in `+page.server.ts` (`load`), Formulare mit SvelteKit Form Actions und `use:enhance`
- DB-Zugriff nur serverseitig in `src/lib/server/`
- Connection String nur aus der Umgebungsvariable `MONGODB_URI` (`$app/env/private`), nie im Code
- UI-Texte auf Deutsch, Code und Kommentare auf Englisch
- Sichtbares Feedback für Nutzer:innen: Erfolgs- und Fehlermeldungen, Lade-/Statusanzeigen

## Arbeitsregeln

- In kleinen Schritten arbeiten, bei Unklarheiten zuerst nachfragen
- Vor Abschluss einer Aufgabe müssen `npm run check` und `npm run test` grün sein
- Keine neuen Dependencies ohne Rückfrage
- Commit-Messages nach Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:` …), mit Issue-Referenz falls vorhanden (z.B. `feat: add lesson list (closes #3)`)
- Nicht committen oder pushen ohne meine Bestätigung
- Keine Geheimnisse (Passwörter, API-Keys, Connection Strings) im Repository

## Urheberrecht

- Keine urheberrechtlich geschützten Songtexte oder Noten verwenden; für Beispiele eigene Übungen oder gemeinfreie Lieder (z.B. Volkslieder) nehmen
- Keine fremden Bilder, Icons, Schriften oder Code-Snippets ohne Rückfrage; jede verwendete fremde Quelle mit Link und Lizenz in `README.md` Kapitel 7 «Anhang» eintragen

## Dokumentation

- `README.md` folgt der Moodle-Vorlage. Reihenfolge, Nummerierung und Benennung der Kapitel sowie die Feldbezeichnungen (v.a. in Kapitel 4) niemals ändern.
- Nur Inhalte eintragen, die ich bestätigt habe oder die technisch belegbar sind (Stack, Struktur, Routen). Abschnitte zu Zielgruppe, Evaluation und Reflexion schreibe ich selbst.

## KI-Protokoll

Nach jeder abgeschlossenen Aufgabe einen Eintrag in `docs/ki-einsatz.md` ergänzen mit:

- Datum
- mein Prompt (wörtlich)
- Modus (Plan-Modus oder direkt ausgeführt)
- was du gemacht hast (2–3 Sätze, geänderte Dateien)
- wie das Ergebnis geprüft wurde (Tests, check, Browser)
- was ich selbst prüfen soll
- Leerfelder für mich: «Meine Prüfung / Korrekturen:» und «Was gut / nicht gut funktioniert hat:»
