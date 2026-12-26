# waowfolio

**waow** is SUGOI's portfolio site for Solana coding and coin projects. This repo is a static [Astro](https://astro.build) site, ready to host on Vercel. Nothing is deployed from this repository yet.

## Commands

```sh
npm install
npm run dev       # local preview at http://localhost:4321
npm run build     # static output in dist/
npm run preview   # preview the production build
npm run check     # TypeScript / Astro diagnostics
```

## Where content lives

| Piece | File |
| --- | --- |
| Solana wallet address | `src/config.ts` → `SOL_WALLET_ADDRESS` |
| GitHub username and profile URL | `src/config.ts` → `GITHUB_USER`, `GITHUB_URL` |
| X / Twitter placeholder URL and handle | `src/config.ts` |
| Homepage About copy | `src/data/about.ts` |
| X feed posts | `src/data/x-feed.ts` |
| Personality 88×31 buttons | `src/data/buttons.ts` → `personalityButtons` |
| Affiliate 88×31 buttons | `src/data/buttons.ts` → `affiliateButtons` |
| Marquee placeholder text | `src/data/marquee.ts` |
| Guestbook preview entries | `src/data/guestbook.ts` |
| Featured projects | `src/content/projects/*.md` |
| GitHub contribution calendar fetch + fallback | `src/lib/contributions.ts` |
| Window chrome | `src/components/Window.astro` |
| Homepage layout | `src/pages/index.astro` |
| Fonts and starfield | `public/fonts/`, `public/spacebg.png` |
| Placeholder images | `public/placeholders/` |

Placeholder copy is labeled as placeholder on purpose. Do not replace it with invented addresses, handles, or URLs.

The navbar wallet icon copies `SOL_WALLET_ADDRESS`.

## GitHub commits

At build time the homepage fetches the public contribution calendar for `waow-pls`. If the request fails or returns nothing usable, the COMMITS window shows a labeled placeholder calendar instead.

## Pages

- `/` homepage
- `/about`, `/blog`, `/sitemap`, `/projects`, `/guestbook` — stub pages that say `under construction`
