<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## This project

- Nisha Anthraper's portfolio: Next.js (App Router) + React + TypeScript, deployed on Vercel.
- Before using ui-sdk, follow the ui-sdk skill if it's installed, and read `node_modules/@ui-sdk/react/docs/llms.txt`.
  To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.
- Pages live in `src/app/` (one folder per address). What each page shows lives in `src/views/`.
- All copy lives in `src/data/content.tsx`. `<Ph>` marks copy still to write. These placeholders are intentional and tracked in `BACKLOG.md`: never invent numbers or copy to fill one.
- Styles are plain CSS in `src/styles/`; tokens are in `base.css` `:root`. Style UI SDK parts through their `data-*` attributes.
- Canvas animations live in `src/effects/` and are framework-free; keep them that way.
- Copy rule: short copy (stats, leads) stays within two lines at desktop width.
- Run `npm run build` and `npm run lint` before committing.
- Work on a branch for anything bigger than a small fix.
- Never commit `.env` files.
- Don't change any copy in `src/data/content.tsx` unless asked.
