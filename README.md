# HSC ICT

Interactive HSC ICT (Bangladesh) course as an installable PWA. Each lesson is built around games, simulators and experiments rather than long reading. All text is available in Bangla and English, and progress is saved on the device.

## Status

| # | Chapter | Folder | State |
|---|---------|--------|-------|
| 1 | ICT: world & Bangladesh | `src/ict/` | done (8 lessons) |
| 2 | Data communication & networks | `src/net/` | done (8 lessons) |
| 3 | Number systems & digital devices | `src/numbers/` | done (12 lessons) |
| 4 | Web design & HTML | `src/web/` | done (10 lessons + `/simulator`) |
| 5 | Programming with Python | — | **leftover** (`soon: true`) |
| 6 | Database management system | — | **leftover** (`soon: true`) |

## Leftovers

### Chapter 5: Python (desktop)
- Plan: run real Python in the browser with **Pyodide**, lazy-loaded only on this chapter because it is about 10 MB.
- Topics: algorithm, flowchart (drag-and-build), pseudocode, trace table, variables and types, operators, if/else, loops, lists, functions, file I/O.
- Ideas: a flowchart that animates step by step, a trace table that fills itself in as the code runs, and a practice MCQ bank.
- Mark the chapter `desktop: true` (already set) because the code editor needs a keyboard.

### Chapter 6: Database (desktop)
- Plan: run real SQL with **sql.js** (SQLite as WASM), lazy-loaded.
- Topics: database and DBMS, table, record, field, primary and foreign keys, relations (1:1, 1:N, M:N), sorting compared with indexing, and SQL (`CREATE`, `INSERT`, `SELECT … WHERE`, `ORDER BY`, `UPDATE`, `DELETE`, `JOIN`), plus a practice MCQ bank.
- Idea: a sample student/result database seeded in the browser, with a query playground that shows each result table.

### Small things
- Re-check the last Chapter 2 CSS fixes on screen (sort-button wrapping, hub/switch SVG size, cloud bar colour). Also open Chapter 2's Practice lesson, which was never checked.
- Update the PWA manifest `description` in `vite.config.ts` so it covers all chapters, not only number systems and web design.
- Confirm that Vercel is connected and deploys on each push to `main`.
- Optional: add a dark-mode toggle. The current design is light only (`color-scheme: light`).

## Run locally (Docker, no Node on host)

```bash
docker compose up            # http://localhost:5288
HSC_PORT=6000 docker compose up   # use another host port
```

Checks run inside the container:

```bash
docker compose exec -T dev npx tsc -p .      # typecheck
docker compose exec -T dev npx vite build    # production build → dist/
```

## Deploy

Push to `main` and Vercel builds it. Vercel detects Vite automatically and serves the `dist` folder. `vercel.json` rewrites every route to `index.html` so that SPA routes work.

## Stack

Vite 8, React 19, TypeScript, react-router-dom 7, vite-plugin-pwa (autoUpdate, offline precache), CodeMirror (HTML/CSS editor), fonts from @fontsource (Manrope, Hind Siliguri, JetBrains Mono).

## Code map

```
src/
  chapters.ts        all chapters + lessons (lazy imports); add new chapters here
  App.tsx            routes: /  /simulator  /:chapter  /:chapter/:lesson
  pages/Home.tsx     hero, chapter cards, continue button
  components/        LessonPage, logic gate drawing, truth tables
  lib/
    i18n.tsx         useT(), <T en bn/>, useLang()
    store.ts         localStorage load/save (prefix hscict.v1.)
    progress.ts      lesson done state
    num.ts logic.ts  number-base and boolean helpers
  ict/kit.tsx        shared games: SortGame, Flips, Scenarios, McqQuiz, bd()
  ict/ net/ numbers/ web/   one file per lesson
public/              icons ("12 ICT"), apple-touch-icon
```

## Adding a chapter

1. Make a folder such as `src/python/` with one default-export component per lesson.
2. In `src/chapters.ts`, fill in `lessons` for that chapter and remove `soon: true`.
3. Reuse `ict/kit.tsx` for sort games, flip cards, scenarios and the MCQ practice (`<McqQuiz bank={…} id="python" />`).
4. Write every visible string in both languages: `t('English', 'বাংলা')` or `<T en={…} bn={…} />`. Show numbers in Bangla text with `bd(n)`.

## Conventions

- Bangla is the default language. Every piece of UI text needs both languages.
- Use only light, subtle colours. Do not add dark backgrounds.
- Animation must respect `prefers-reduced-motion` (`useTick` already does).
- Chapters that need a keyboard (4, 5, 6) set `desktop: true`. Everything else must work on a phone.
- Progress stays on the device. There is no backend and no account.
