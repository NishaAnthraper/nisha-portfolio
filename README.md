# Nisha Anthraper · Portfolio

My portfolio, built with **React**, **TypeScript**, **Vite** and **UI SDK**.

---

## 1. Run it on your computer

You need **Node.js** (version 20 or newer). Get it from nodejs.org.

Open Terminal in this folder and run:

```bash
npm install      # once: downloads React, Vite and UI SDK into node_modules/
npm run dev      # starts a live preview at http://localhost:5173
```

Leave `npm run dev` running. Every time you save a file, the browser updates by itself.
Press `Ctrl + C` in Terminal to stop it.

---

## 2. Where everything is

```
nisha-portfolio/
├── index.html              The one HTML page. React draws everything inside <div id="root">.
├── public/                 Files served as they are: photos, favicon.
│   ├── hero.jpg            Hero photo, colour (shown on hover)
│   └── hero-bw.jpg         Hero photo, black and white
├── src/
│   ├── main.tsx            Starts React and loads the CSS.
│   ├── App.tsx             The frame: header, the current page, footer. Picks the page from the address.
│   ├── data/
│   │   └── content.tsx     ★ ALL THE WORDS. Cases, stats, experience, writing. Edit copy here.
│   ├── pages/              One file per page.
│   │   ├── Home.tsx        Hero, photo, stats, case tabs
│   │   ├── CasePage.tsx    A case study, with the step player
│   │   ├── About.tsx
│   │   └── Contact.tsx
│   ├── components/         Pieces used on more than one page.
│   │   ├── Header.tsx      Nav, Projects sheet, phone menu
│   │   ├── Footer.tsx      The red footer
│   │   ├── CaseRow.tsx     One case in the home list
│   │   ├── Icons.tsx       Line icons and the red star
│   │   ├── Thumb.tsx       The small schematics beside each case
│   │   └── Ph.tsx          <Ph> placeholder (dashed underline) and the meta line
│   ├── effects/            The animations. Plain TypeScript that draws on <canvas>.
│   │   ├── intro.ts        The red entrance, once per session
│   │   ├── footerSky.ts    Footer: red in bits, stars, Taurus, pointer links
│   │   ├── pixelDissolve.ts  Headlines break into pixels near the pointer
│   │   └── sound.ts        The little arcade notes
│   ├── lib/                Helpers: easing maths, the star shape, small React hooks.
│   ├── styles/             The CSS, one file per area. Tokens (colours, type, spacing) are in base.css.
│   └── assets/signature.svg
├── AGENTS.md               Notes for AI coding agents (Claude Code) working in this project.
└── .github/workflows/deploy.yml   Publishes to GitHub Pages on every push (optional, see 4b).
```

**The pattern to learn:** words live in `data/`, layout lives in `pages/` and `components/`,
looks live in `styles/`, motion lives in `effects/`. Each kind of change has one home.

---

## 3. Common edits

| I want to… | Open |
|---|---|
| Change a stat, a case's text, my experience | `src/data/content.tsx` |
| Fill a placeholder | Search the project for `<Ph>` |
| Add a case study | Copy one object in `CASES` in `content.tsx`. Its `slug` becomes the address: `#my-new-case` |
| Change a colour, font or spacing everywhere | `src/styles/base.css`, the `:root` block at the top |
| Change the hero headline | `src/pages/Home.tsx` |
| Swap the hero photo | Replace `public/hero.jpg` and `public/hero-bw.jpg` (same names) |
| Add an About photo | Put `about.jpg` in `public/`. It appears by itself. |

---

## 4. Put it on GitHub and online

### 4a. First time: put the code on GitHub

1. On github.com, click **New repository**. Name it `nisha-portfolio`. Leave every box unticked. Create.
2. In Terminal, in this folder:

```bash
git init                         # start tracking this folder
git add .                        # stage every file (node_modules/ and dist/ are skipped by .gitignore)
git commit -m "First version"    # save a snapshot
git branch -M main               # name the main line "main"
git remote add origin https://github.com/YOUR-USERNAME/nisha-portfolio.git
git push -u origin main          # upload
```

### 4b. Publish it. Pick one.

**Vercel (simplest):** sign in at vercel.com with GitHub → **Add New → Project** → pick `nisha-portfolio` → **Deploy**.
It detects Vite by itself. You get an address like `nisha-portfolio.vercel.app`, and you can add your own domain later.

**GitHub Pages (free, stays inside GitHub):** in your repository go to **Settings → Pages**, and under **Source** choose **GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` then builds and publishes the site on every push, at
`https://YOUR-USERNAME.github.io/nisha-portfolio/`.

### 4c. Every change after that

```bash
npm run dev                       # preview while you edit
git add .
git commit -m "Say what changed"  # e.g. "Add BMS AI case"
git push                          # the live site updates in about a minute
```

---

## 5. Where UI SDK is used

UI SDK (`@ui-sdk/react`, from Vercel Labs) supplies **behaviour without looks**: keyboard support,
focus and screen reader labels. All the styling is ours, hooked onto the `data-*` attributes it adds.

| Where | Component | What it handles | Styled by |
|---|---|---|---|
| Home, case tabs | `Tabs`, `TabsList`, `TabsTab`, `TabsPanel`, `TabsIndicator` | Arrow keys, ARIA, measuring the underline | `.tab[data-selected]`, `.tabs__bar` in `home.css` |
| Case, step player | `Tabs` (controlled) | Arrow keys between steps, ARIA | `.fn[data-selected]`, `.detail` in `case.css` |

Docs: https://ui-sdk.dev/docs, and offline in `node_modules/@ui-sdk/react/docs/`.

---

## 6. The words you'll see

- **Component**: a function that returns a piece of page, like `<Footer />`. Written in `.tsx` files.
- **Props**: what you pass into a component, like `<CaseRow c={case} />`.
- **State** (`useState`): a value that, when it changes, redraws the component. The selected tab is state.
- **Effect** (`useEffect`): code that runs after drawing, to talk to the browser (start an animation, listen for scroll).
- **TypeScript**: JavaScript with types. `type Case = { title: string, … }` means every case must have a title, and the editor warns you if one doesn't.
- **Build** (`npm run build`): turns all of this into plain HTML, CSS and JS in `dist/`. That folder is what goes online.

---

## Commands

```bash
npm run dev       # live preview
npm run build     # check types and build into dist/
npm run preview   # serve the built dist/ to check it before publishing
npm run lint      # point out likely mistakes
```
