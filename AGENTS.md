# Notes for coding agents

Before using ui-sdk, follow the ui-sdk skill if it's installed, and read
`node_modules/@ui-sdk/react/docs/llms.txt`. To build a new component, also search
`node_modules/@ui-sdk/react/docs/core.md` by heading, and read `rendering.md` next to it.

## This project

- React 19 + TypeScript + Vite. Hash routes (`#home`, `#about`, a case slug) so it runs on any static host.
- All copy lives in `src/data/content.tsx`. `<Ph>` marks copy still to write: never invent numbers to fill one.
- Styles are plain CSS in `src/styles/`; tokens are in `base.css` `:root`. Style UI SDK parts through their `data-*` attributes.
- Canvas animations live in `src/effects/` and are framework-free; keep them that way.
- Copy rule: short copy (stats, leads) stays within two lines at desktop width.
- Run `npm run build` and `npm run lint` before committing.
