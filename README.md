# Nisha Anthraper · Portfolio

Built with **Next.js** (App Router), **React**, **TypeScript** and **UI SDK**. Hosted on **Vercel**.

---

## Run it on your computer

```bash
npm install      # once, and again whenever package.json changes
npm run dev      # live preview at http://localhost:3000
```

Every saved file updates the preview. `Ctrl + C` stops it.

---

## Where everything is

```
nisha-portfolio/
├── src/
│   ├── app/                    ★ ONE FOLDER PER ADDRESS. Next.js turns these into pages.
│   │   ├── layout.tsx          The frame around every page: fonts, CSS, header, footer
│   │   ├── page.tsx            /                    (home)
│   │   ├── about/page.tsx      /about
│   │   ├── contact/page.tsx    /contact
│   │   ├── work/[slug]/page.tsx  /work/<case>       one file serves every case study
│   │   └── not-found.tsx       shown for addresses that don't exist
│   ├── views/                  What each page shows (Home, Case, About, Contact)
│   ├── data/content.tsx        ★ ALL THE WORDS: cases, stats, experience, writing
│   ├── components/             Parts used on several pages: header, footer, case rows, icons
│   ├── effects/                Animations: entrance, footer sky, pixel dissolve, sound
│   ├── lib/                    Helpers: easing maths, the star shape, small React hooks
│   └── styles/                 The CSS. Colours, fonts and spacing are at the top of base.css
├── public/                     Files served as they are: hero and About photos, signature, icon
├── next.config.ts              Next.js settings
├── vercel.json                 Tells Vercel this is a Next.js project
├── eslint.config.mjs           Lint rules (npm run lint)
├── tsconfig.json               TypeScript settings
├── AGENTS.md                   Notes for AI coding tools (Claude Code)
└── package.json                Packages and commands
```

**How addresses work:** a folder in `src/app` with a `page.tsx` inside becomes an address.
`src/app/about/page.tsx` is `yourdomain.com/about`. A folder name in square brackets,
like `[slug]`, fills in from data: `work/[slug]` becomes `/work/avalara`,
`/work/claude-design-program` and so on, one for each case in `content.tsx`.

**Server and client:** files that start with `'use client'` run in the visitor's browser
(anything with clicks, state or animation). Files without it run when the site is built,
and send finished HTML. That's why every page now arrives with its text already in it,
which search engines can read.

---

## Common edits

| I want to… | Open |
|---|---|
| Change a stat, a case's text, my experience | `src/data/content.tsx` |
| Fill a placeholder | Search the project for `<Ph>` |
| Add a case study | Copy one object in `CASES` in `content.tsx`. It appears at `/work/<its slug>` |
| Add a new page | Make a folder in `src/app` with a `page.tsx` inside |
| Change a page's browser-tab title | The `metadata` line in that page's `page.tsx` |
| Change colours, fonts, spacing | `src/styles/base.css`, the `:root` block |
| Swap the hero photo | Replace `public/hero.jpg` and `public/hero-bw.jpg` |
| Swap the About photo | Replace `public/about.jpg` |

---

## Publishing

The site is hosted on **Vercel**, connected to the GitHub repository.

- **Push to `main`** deploys to production automatically.
- **Push to any other branch** builds a **Preview** with its own link (Deployments tab in Vercel).

**Small changes** go straight to `main`:

```bash
git add .
git commit -m "What changed"
git push
```

**Bigger changes** go through a branch and a pull request:

```bash
git checkout -b my-change          # new branch
# edit, then:
git add .
git commit -m "What changed"
git push -u origin my-change       # first push of a branch; plain git push after
```

Check the Preview link, then open a pull request on GitHub and merge it into `main`
to go live.

**Domain:** the domain's DNS is managed in **Squarespace**. The records there point
the domain at Vercel. Change them in Squarespace, not in Vercel.

---

## Commands

```bash
npm run dev      # live preview
npm run build    # build the site and check for errors (what Vercel runs)
npm start        # run the built site locally, after npm run build
npm run lint     # point out likely mistakes
```
