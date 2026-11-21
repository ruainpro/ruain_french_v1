# Mon cours de français

French lessons from A1 to NCLC 7, with audio, English and Nepali. It works on phone, tablet and desktop, and can be installed on iPhone/iPad as an app (PWA).

Built with React + Vite + TypeScript + Tailwind CSS. Deployed on Cloudflare Pages.

---

## 1. One-time setup

Everything installs **inside this folder** (`node_modules/`), just like a Python `venv`. Nothing is installed globally except Node itself.

1. Install **Node.js 22 LTS** from https://nodejs.org (the `.nvmrc` file pins version 22; if you use `nvm`, run `nvm use`).
2. Run the setup script:
   - Mac/Linux: `./setup.sh`
   - Windows: double-click `setup.bat`

To reset the environment, delete `node_modules/` and run the setup again.

## 2. Daily commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the site at http://localhost:5173. It reloads as you save. |
| `npm run phone` | Same, but open it from your phone on the same Wi-Fi (use the "Network" URL it prints) |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code for mistakes |

## 3. Project structure

```
src/
├─ data/lessons/        ← LESSON CONTENT (you edit these most)
│  ├─ 01-nombres.ts
│  └─ index.ts          ← list of all lessons
├─ components/          ← reusable UI: SpeakButton, WordTable, NumberCards, Dialogue, Quiz, Layout
├─ pages/               ← Home (lesson list), LessonPage
├─ lib/
│  ├─ speech.ts         ← French text-to-speech
│  └─ settings.tsx      ← slow voice and saved quiz scores
├─ types.ts             ← the shape every lesson must follow
├─ index.css            ← colours and fonts (change the theme here)
└─ App.tsx              ← routes:  /   and   /lesson/:id
public/                 ← icons, _redirects (for Cloudflare)
```

## 4. Add a new lesson

1. Copy `src/data/lessons/01-nombres.ts` to `02-your-topic.ts`.
2. Change `id`, `number`, `title` and the content. TypeScript will warn you if anything is missing.
3. Register it in `src/data/lessons/index.ts`:
   ```ts
   import l02 from './02-your-topic'
   export const lessons: Lesson[] = [l01, l02]
   ```
4. Run `npm run dev` and check it.

Section types you can use in a lesson: `cards`, `table`, `tips`, `dialogue`, `quiz`, `summary` (see `src/types.ts`).

## 5. Add a feature

- A new kind of section: add it to `Section` in `types.ts`, create a component in `components/`, and add a `case` in `pages/LessonPage.tsx`.
- A new page: create it in `pages/` and add a `<Route>` in `App.tsx`.

## 6. Deploy (free) with Cloudflare Pages

**First time:**
1. Create a **private** repository on GitHub (e.g. `french-course`).
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "First version"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/french-course.git
   git push -u origin main
   ```
3. In the Cloudflare dashboard, go to **Workers & Pages → Create → Pages → Connect to Git** and choose the repo.
   - Framework preset: **Vite** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
4. Click **Deploy**. You get a link like `french-course.pages.dev`.
5. (Optional) Add your own domain under **Custom domains**.

**Every update after that:**
```bash
git add .
git commit -m "Add lesson 2"
git push
```
Cloudflare rebuilds and publishes automatically in about a minute. Pushing to another branch gives you a separate preview link for testing.

## 7. Install on iPhone / iPad

Open the site in **Safari**, tap **Share**, then **Add to Home Screen**. It opens full-screen like an app and works offline after the first visit.
