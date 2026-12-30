# The public page

Put online from `main` by `.github/workflows/site.yml`: https://hugolmty.github.io/anubis-ui/

```sh
npm ci            # at the root of the repository: its install builds the plugin the page uses
cd site
npm ci
npm run dev
```

## Link preview

The card a shared link shows, and the tags of `index.html` that point to it. The address of the site is set in one place,
`VITE_SITE_URL` in [`.env`](.env) (with its trailing slash).

`public/og.png` (drawn by `og/card.html`) and `public/apple-touch-icon.png` (from the favicon) are committed. To make
them again, after a change of address, text or favicon: `npm run og` (needs Playwright installed globally,
`npm i -g playwright && playwright install chromium`; it is not a dependency of the site).
