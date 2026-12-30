# AnubisUI starter

Plain HTML and Vite with the published `anubis-ui` package: an `anubis.config.json` with light and dark colours, a card
and a button built from generated classes, and a theme toggle.

[Open in StackBlitz](https://stackblitz.com/github/HugoLMTY/anubis-ui/tree/main/examples/starter)

```sh
npm install
npm run dev     # or: npm run build
```

It is standalone: copy the folder anywhere. Edit `anubis.config.json` or add a class in `index.html` and the plugin
rewrites `src/css/_anubis.scss`. `sass` is needed because the generated files are SCSS.
