# HSC ICT

Interactive HSC ICT (Bangladesh) course as an installable PWA. Each lesson is built around games, simulators and experiments rather than long reading. All text is available in Bangla and English, and progress is saved on the device.

## Status

| # | Chapter | Folder | State |
|---|---------|--------|-------|
| 1 | ICT: world & Bangladesh | `src/ict/` | done (8 lessons) |
| 2 | Data communication & networks | `src/net/` | done (8 lessons) |
| 3 | Number systems & digital devices | `src/numbers/` | done (12 lessons) |
| 4 | Web design & HTML | `src/web/` | done (10 lessons + `/simulator`) |
| 5 | Programming with Python | `src/python/` | done (12 lessons, Python on Pyodide) |
| 6 | Database management system | `src/db/` | done (9 lessons, SQL on sql.js) |

## Leftovers

### Small things
- Re-check the last Chapter 2 CSS fixes on screen (sort-button wrapping, hub/switch SVG size, cloud bar colour). Also open Chapter 2's Practice lesson, which was never checked.
- Confirm that Vercel is connected and deploys on each push to `main`.
- Fee and tariff figures in lessons (bKash 1.85% cash-out, 5 Tk send money, electricity slabs) are labelled as examples; re-check them if real rates are wanted.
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

Vite 8, React 19, TypeScript, react-router-dom 7, vite-plugin-pwa (autoUpdate, offline precache), CodeMirror (HTML/CSS/SQL editor), sql.js (SQLite as WASM, lazy-loaded in chapter 6), Pyodide (Python 3.14 as WASM in a Web Worker, chapter 5), fonts from @fontsource (Manrope, Hind Siliguri, JetBrains Mono).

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
  ict/ net/ numbers/ web/ db/   one file per lesson
  python/PyLab.tsx   Python editor: Run/Stop, Input box for input(), auto trace table, error hints, auto-checked tasks
  python/worker.ts py.ts  Pyodide in a worker; an endless loop is killed after 5 s and Python restarts
  db/data.ts sql.ts  sample board-result DB + sql.js loader; db/SqlLab.tsx = SQL editor with auto-checked tasks
public/              icons ("12 ICT"), apple-touch-icon
```

## Adding a chapter

1. Make a folder such as `src/python/` with one default-export component per lesson.
2. In `src/chapters.ts`, fill in `lessons` for that chapter and remove `soon: true`.
3. Reuse `ict/kit.tsx` for sort games, flip cards, scenarios and the MCQ practice (`<McqQuiz bank={…} id="python" />`).
4. Write every visible string in both languages: `t('English', 'বাংলা')` or `<T en={…} bn={…} />`. Show numbers in Bangla text with `bd(n)`.

## Python runtime (chapter 5)

Pyodide files (~13 MB) are not bundled: a small Vite plugin in `vite.config.ts` serves them from `node_modules/pyodide` at `/pyodide/` in dev and copies them to `dist/pyodide/` on build. They are left out of the install precache and cached on first use (`CacheFirst`, cache `pyodide-v<version>`). When upgrading `pyodide`, bump that cache name.

## Conventions

- Bangla is the default language. Every piece of UI text needs both languages.
- Tie every lesson to real-life Bangladeshi examples (board results, NID, bKash, hospital, Daraz, railway).
- Use only light, subtle colours. Do not add dark backgrounds.
- Animation must respect `prefers-reduced-motion` (`useTick` already does).
- Chapters that need a keyboard (4, 5, 6) set `desktop: true`. Everything else must work on a phone.
- Progress stays on the device. There is no backend and no account.
