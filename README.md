# Mon cours de français

French lessons from A1 to NCLC 7, with audio, English and Nepali. It works on phone, tablet and desktop, and can be installed on iPhone/iPad as an app (PWA).

Built with React + Vite + TypeScript + Tailwind CSS. Hosted on GitHub Pages: https://ruainpro.github.io/ruain_french_v1/

---

## 1. One-time setup

Everything installs **inside this folder** (`node_modules/`), just like a Python `venv`. Nothing is installed globally except Node itself.

1. Install **Node.js 22 LTS** from https://nodejs.org (the `.nvmrc` file pins version 22; if you use `nvm`, run `nvm use`).
2. Run the setup script:
   - Mac/Linux: `./setup.sh`
   - Windows: double-click `setup.bat`

To reset the environment, delete `node_modules/` and run the setup again.

## 2. Daily commands

Easiest: **`./start.sh`** — it switches to Node 22 by itself and opens http://localhost:5173/ruain_french_v1/ (`./start.sh phone` for your phone, `./start.sh preview` to test the production build).

| Command | What it does |
|---|---|
| `npm run dev` | Start the site at http://localhost:5173. It reloads as you save. |
| `npm run phone` | Same, but open it from your phone on the same Wi-Fi (use the "Network" URL it prints) |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code for mistakes |

### Troubleshooting

| Problem | Fix |
|---|---|
| `This project needs Node.js 22 or newer` | Your terminal is on an old Node. Run `nvm use` (or `./start.sh`). To fix it for every new terminal: `nvm alias default 22`. |
| `nvm: version "default -> vX" is not yet installed` | The nvm default points to a Node you don't have. Run `nvm alias default 22`. |
| The page is white / blank | Open the browser console (F12). Pages now show an error box instead of a white screen; send the message in "Error details". |
| The hosted site is blank but localhost works | GitHub → repository **Settings → Pages → Build and deployment → Source** must be **GitHub Actions**, not "Deploy from a branch". With "branch", GitHub publishes the raw source files instead of the built site. |
| Old version after an update | The site is an installable app (PWA) and caches itself. Reload once more, or close and reopen the tab. |

## Hosting (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`: it installs, builds (`npm run build`), copies `index.html` to `404.html` (so links like `/lesson/a1-liaison` open directly) and publishes `dist/`. The address is set by `base: '/ruain_french_v1/'` in `vite.config.ts`; it must match the repository name.

## 3. Features

- **Course map:** Level (A1 → B2 / NCLC 7) › Unit › Lesson › Section tabs. Lessons that aren't written yet show as "Coming soon".
- **English / नेपाली / both interface:** switch from the top bar. In Settings you can hide pronunciation, English or Nepali to test yourself.
- **Notes:** a 📝 panel in every lesson (linked to the section you're on) plus a full **Notebook**, with search, tags, level filter, pin, templates, French accent bar (é è ç …), simple Markdown, and export to `.md`.
- **My words:** tap ☆ on any word to save it, then review it with spaced-repetition flashcards. The **Dictionary** tab searches every word in every lesson (accents optional: `francais` finds `français`).
- **Progress:** sections tick off with "Done · next", lesson rings and level bars fill up, daily streak, best quiz score.
- **TEF / TCF exam guide** (`/exam`, tabs at `/exam/compare`, `/exam/tcf`, `/exam/tef`, `/exam/scores`, `/exam/skills`, `/exam/phrases`, `/exam/test-day`): why French helps PR, the two tests side by side, every part and task, TCF → NCLC table, CRS bonus, strategies and common mistakes per skill, a phrase bank with audio, test-day checklist and FAQ. Content lives in `src/data/exam.ts`.
- **Syllabus** (`/syllabus`): the full plan from zero to NCLC 7 in 4 stages (A1, A2, B1, B2) with months and hours, can-do goals, grammar, vocabulary themes, skills practice, exam focus and a checkpoint. Every item can be ticked, and items link to lessons where they exist. Content lives in `src/data/syllabus.ts`.
- **Numbers unit (A1 › Unit 1):** 7 lessons from 0 to a million: 0–10, 11–20, 21–69, 70–99, 100 → 1 000 000, ordinals (1er, 2e…), and real life (prices, phone numbers, age, years, time), ending with a unit test.
- **Number lab** (section `kind: 'explorer'` with `min`/`max`): type any number to see its French spelling, hear it, and see how it is built (77 = soixante + dix-sept). It has Dictation (hear → type digits, TEF/TCF style), Read aloud, and Belgium/Switzerland variants. The spelling engine is `src/lib/frenchNumbers.ts`.
- **Lesson cover page:** every lesson opens on an overview (Learn | Practice tabs, study time, level, activity type, Start / Continue, Share link) with its numbered outline. Each lesson has its own link: `…/lesson/<id>` (for example `/lesson/a1-animaux`). `?s=2` opens section 3 directly.
- **Animals (A1 › Animals and nature):** pets, garden, farm, a "Pourquoi ?" section explaining *why* (le/la, l', h aspiré, -aux, -eaux, silent plurals, male/female pairs), animal sounds, a sorting game (`kind: 'sort'`), dialogue and quiz.
- **Word lists** (`/lists`, `/lists/animaux`): the full animal list (60 words) grouped by category and ranked ⭐ must know / ⭐⭐ useful / ⭐⭐⭐ bonus, with "I know this" ticks and progress, search and filters, cards or list view, Listen to all, practice (flashcards, quiz, listening, spelling, match) on exactly the filtered words, and Print / PDF. Words live in `src/data/vocab/animals.ts`; add a new list next to it and register it in `src/data/vocab/index.ts`.
- **Animal vocabulary list (Animals › lesson 1, "start here"):** a 5-day study plan (`kind: 'plan'`, shown as a straight timeline with golden rules), 20 must-know animals, 16 useful ones, and animals of Canada (orignal, castor, huard…).
- **Calm design:** vocabulary is shown as equal word cards (memory tricks fold behind 💡), dialogues read top to bottom in one column, and in EN + ने mode short labels show English only while explanations and meanings stay bilingual.
- **Gender & plural badges:** add `g: 'm' | 'f'` and `pl: 'les chevaux'` to any word. Tips accept `np` for a Nepali version.
- **Numbered outlines (stepper):** the sidebar shows the open lesson's sections as ① → ② → ③; the course map shows each unit's lessons the same way, ending with 🏁 Final test; phones get a "Lesson outline" in the lesson header.
- **Pictures that teach:** generated automatically from the lesson data, with no image files: counting frames for numbers, emoji pictures (`emoji`), coloured sentence building blocks (`formula`), and liaison arcs (`liaison: true`). Each section can have a 🧠 "In simple words" box (`simple`), and each word a 💡 memory trick (`memo` / `memoNp`).
- **Memorise each section:** 3 guided steps under every word / dialogue section: Flashcards → Quick quiz → Spell it (or Build sentences). A 🏅 appears on the tab when all three are done.
- **Practice hub** (`/practice`): choose Everything › Level › Unit › Lesson › Section, *My saved words* or *My mistakes*, then a mode: flashcards, mixed quiz, listening, picture quiz, spelling, match pairs, sentence builder, or a **timed mock exam** scored by skill (listening, reading, writing, sentence building). Questions are generated from the lesson content, so new lessons get practice for free.
- **My mistakes:** every wrong answer is remembered and leaves the list after two right answers in a row.
- **Links & references:** attach your own videos, articles, podcasts, PDFs or exercises to the whole course, a level, a lesson or a single section. They show in the lesson's 🔗 panel, under the section, and in *Notebook → Library* (with a built-in YouTube player and a list of trusted free resources).
- **Dark mode**, and **Backup / Restore** (Settings) to move your notes and progress to another device. All data stays in the browser (`localStorage`).

## Site structure (tutorial style)

The site works like a classic programming-tutorial website: **3 subjects in the top bar**, an **ordered chapter list in the left sidebar** (a ☰ drawer on phones), and **one topic per page** with **❮ Previous / Next ❯** at the top and bottom.

| Subject | Address | What it contains |
|---|---|---|
| 🍁 **TEF / TCF** | `/exam/*` | Short chapters: Home, Why French for PR, TCF format, TEF format, TEF vs TCF, Scores & NCLC, CRS points, Listening, Reading, Writing, Speaking, Phrase bank, Test day, FAQ |
| 📘 **French Course** | `/learn`, `/learn/syllabus`, `/lesson/<id>` | French Home, the Syllabus (zero → NCLC 7), then every lesson in order, grouped by level and unit. Planned lessons show as "soon". |
| 🧰 **Practice & Tools** | `/tools/*`, `/practice`, `/words`, `/lists`, `/notes` | How to use this site, Daily routine, My progress, Practice hub, Mock exam, Mistakes, My words, Word lists, Dictionary, Notes & links |

- **Vocabulary bank** (French Course › Vocabulary, `/lists/<id>`): 13 themed lists, 432 words (survival basics, family, time, food, home & city, work, health, weather, animals, 45 verbs, describing & feelings, linking words, Canada & paperwork). Each word has gender, plural, pronunciation, English, Nepali, audio, ⭐ priority and memory tips. Lists live in `src/data/vocab/themes.ts` (one row per word); the dictionary includes them all.
- **Nepali-letter pronunciation (🗣)** for all French on the site (`src/lib/devanagari.ts`): words use their hand-written `dev` if present, else are converted from the English-letter `say` guide (`sayToDev`); sentences, dialogues, phrases and numbers are converted from French spelling rules (`frToDev`). Shown in word tables, vocabulary cards, the dictionary, flashcards, examples, dialogues, the phrase bank, the Number lab and syllabus examples. Toggle: ⚙️ Settings → "Pronunciation (Nepali letters)". A reading guide (`DevGuide`) explains ँ, यु, उ, र, भ, ज.
- **Numbers system** (`/lesson/a1-nombres-systeme`, first chapter of the Numbers unit): the 25 "bricks" + 5 building rules, an interactive coloured 0–99 map (`NumberChart`, section kind `numchart`), each rule with examples, how numbers sound in real phrases (six / six livres / six‿ans, neuf‿ans, vingt vs vingt-deux), a 7-day plan, the Number lab and a quiz. Number pronunciation comes from the number's structure, not its spelling (`numberSay` / `numberDev` in `src/lib/frenchNumbers.ts`), so 22 = vant-duh / भाँत्दु but 82 = ka-truh-van-duh / कात्रुभाँदु. Every number in a word table also gets an automatic 🧱 "how it's built" line.
- **Sounds** (The basics unit): `a1-alphabet` (26 letters vs English names, spelling your name/email, accents, vowel groups, nasals, consonant groups, the CaReFuL silent-letter rule) and `a1-liaison` (why silent letters jump, the 3-question test, s/x→z t/d→t n→n f→v, age and price tables, everyday links, when NOT to link, listening quiz). Liaison tables (`liaison: true`) draw a red arc with the sound letter above it; `linkSound()` in `Visual.tsx` skips et, huit, onze, h aspiré and only turns f→v in neuf ans / neuf heures. In linked phrases the pronunciation puts a space where the letter lands: un euro = "uhn nuh-ro" / अँ नुरो.
- **Nepali for all lesson text:** intros, rules, tips, key points, quiz questions and English quiz options show Nepali under the English (or Nepali only in ने mode). Translations live in `src/data/np.ts`, keyed by the exact English text, and render through `<LT en="…" />` (`components/Doc.tsx`). When you write a new lesson, add its English strings to `np.ts`.
- **🎤 Speak & check:** every word table has a 🎤 button (`components/SayCheck.tsx`). The browser's French speech recognition (`lib/listen.ts`) listens, and you see a score (✅ ≥ 85%, 🟡 ≥ 60%) plus what it heard; digits like "22" count as vingt-deux. Practice › **Speak** turns a whole lesson into speaking practice and fills the Speaking bar in My progress. Works in Chrome, Edge, Android and Safari; the button hides itself where there is no speech recognition (Firefox).
- **Fast track** (`/learn/fast-track`, `src/data/fastTrack.ts`): target 1 = NCLC 5, target 2 = NCLC 7, with minimum TEF / TCF scores per skill and what each unlocks; the 10 things to learn first; English → French word patterns (cognates) and false friends; tricks per level (A1, A2, B1 → NCLC 5, B2 → NCLC 7); what examiners expect at NCLC 5 vs 7; habits. The syllabus stages are labelled TARGET 1 / TARGET 2.
- **Liaison in sentence pronunciation:** `frToDev` links a silent last letter to the next word after articles, pronouns, numbers and a few short words (les amis = ले जामी, ils ont = ईल जोँ, six ans = सी जोँ), and skips et, huit, onze and h aspiré.
- **3-month TEF / TCF plan** (`/exam/3-months`): honest expectations for each starting level, a daily 2½–3 h schedule, a 12-week phase plan, a weekly checklist, shadowing, an error log, common exam topics and 10 tutor tips.
- The sidebar order (and so "Next ❯") is defined in **`src/data/sections.ts`**. French Course chapters are generated from `course.ts`.
- **Page pattern** (`src/components/Doc.tsx`): title (English, Nepali, plus a French tag with 🔊) → short explanation → grey **Example** boxes → **Note / Tip / Careful** boxes → **Try it Yourself »** → Exercise → Key points → Next ❯.
- **Lesson pages** read top to bottom. "On this page" links to each section (`#s-2`). Vocabulary uses `VocabTable`; "Try it Yourself »" (`TrySection`) opens flashcards, a quiz and spelling for that section.
- **Language:** instructions are in English and Nepali (EN, ने or EN+ने in the top bar). French appears only as learning content, always with audio and a translation.
- **Colours:** a dark top bar, a light-grey sidebar, white pages, one blue for actions and the active chapter; green = done, red = wrong / careful, amber = tips.

## 4. Project structure

```
src/
├─ data/
│  ├─ course.ts          ← COURSE MAP: levels → units → lessons (titles in FR/EN/NP)
│  ├─ resources.ts       ← trusted free resources shown in the Library
│  └─ lessons/           ← LESSON CONTENT (you edit these most)
│     ├─ 01-nombres.ts
│     └─ index.ts        ← list of all written lessons
├─ components/           ← Layout (top bar, sidebar, bottom tabs), CourseTree, SettingsDialog,
│                           NotesPanel, NoteEditor, Markdown, WordTable, NumberCards, Dialogue, Quiz …
├─ pages/                ← Home, CoursePage, LessonPage, PracticePage, NotebookPage (+ LibraryView), WordsPage
├─ lib/
│  ├─ store.tsx          ← saved data: preferences, progress, notes, words, backup
│  ├─ i18n.tsx           ← interface text in English + Nepali (add new labels here)
│  ├─ practice.ts        ← question generator (quiz, listening, spelling, builder, mock exam)
│  ├─ progress.ts        ← lesson status helpers, accent-free search
│  └─ speech.ts          ← French text-to-speech
├─ types.ts              ← the shape every lesson must follow
├─ index.css             ← colours (light + dark) and fonts
└─ App.tsx               ← routes: /  /course  /lesson/:id  /practice  /notes  /words
public/                  ← icons, _redirects (for Cloudflare)
```

## 5. Add a new lesson

1. Pick a lesson in `src/data/course.ts` (for example `a1-salutations`). That `id` is the lesson's file id.
2. Copy `src/data/lessons/01-nombres.ts` to `02-salutations.ts` and set `id: 'a1-salutations'`, then change the title and content. TypeScript will warn you if anything is missing.
3. Register it in `src/data/lessons/index.ts`:
   ```ts
   import l02 from './02-salutations'
   export const lessons: Lesson[] = [l01, l02]
   ```
4. Run `npm run dev`. The lesson's "Coming soon" badge is replaced by a link automatically.

Section types you can use in a lesson: `cards`, `table`, `tips`, `dialogue`, `quiz`, `summary` (see `src/types.ts`).
Optional extras that make a lesson easier: `simple` on any section, `emoji` / `memo` / `memoNp` on any word, `formula` with `[slots]` and `liaison: true` on tables. See `01-nombres.ts` for examples.
To add a new unit or level, edit `course.ts`.

### Add a feature

- A new kind of section: add it to `Section` in `types.ts`, create a component in `components/`, and add a `case` in `pages/LessonPage.tsx`.
- A new page: create it in `pages/`, add a `<Route>` in `App.tsx`, and (optionally) a tab in `NAV` in `components/Layout.tsx`.
- New interface text: add a `key: ['English', 'नेपाली']` line to `lib/i18n.tsx` and use `<T k="key" />`.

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

## 6b. Deploy with GitHub Pages (current setup)

The site is published at `https://ruainpro.github.io/ruain_french_v1/`.

- `vite.config.ts` has `base: '/ruain_french_v1/'` (must match the repository name), and the router uses the same base automatically.
- `.github/workflows/deploy.yml` builds the site and publishes `dist/` on every push to `main`.
- **One-time:** on GitHub open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions** (not "Deploy from a branch", which shows a blank page because it serves the unbuilt source).
- Check progress in the repository's **Actions** tab. The site updates about a minute after a successful run.

> If the page is blank locally, check `node -v`. It must be 22 or newer: run `nvm use` in this folder.

## 7. Install on iPhone / iPad

Open the site in **Safari**, tap **Share**, then **Add to Home Screen**. It opens full-screen like an app and works offline after the first visit.

## Your own PDF book

"Learn by level → My book (PDF)" shows a PDF you own.

- **On this computer:** put the file at `books.local/guide.pdf`. Git ignores this folder and the build never includes it.
- **On the hosted site:** press "Choose your PDF once". The file stays in that browser only.

Do not add the PDF to `public/` or commit it: the book is copyrighted.
