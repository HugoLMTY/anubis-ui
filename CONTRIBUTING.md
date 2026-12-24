# Contributing

AnubisUI is a side project, and for now I keep the code in my own hands: **pull requests from outside are not accepted
yet**. What helps today:

- an issue, for a bug, a question or an idea;
- a fork: the project is MIT-licensed, so take it where you need it;
- telling what you built with it.

The rest of this page is for working on the code in a fork. It is also how the repository itself is worked on.

## Set up

Node 24 is what CI uses.

```sh
git clone https://github.com/HugoLMTY/anubis-ui.git
cd anubis-ui
npm ci
```

`npm ci` also builds `dist/`.

## Check a change

```sh
npm run test:run
npm run build
```

`npm run build` compiles the TypeScript, so it is also the type check. `npm test` runs the tests in watch mode.

CI does not run these tests: run them yourself. On this repository it builds the public page when `src/`, `site/` or
`package-lock.json` change, so run that too:

```sh
cd site
npm ci
npm run typecheck
npm run build
```

`npm run dev` at the root rebuilds `dist/` and runs the generator once on this repository. The files it writes are
ignored by git.

## Where things are

| Path | Content |
| --- | --- |
| `index.js`, `index.d.ts` | the Vite plugin |
| `src/config/` | the default configuration and the colour presets |
| `src/tools/` | class extraction, rule generation and file output ([architecture](README.md#architecture)) |
| `tests/` | Vitest tests ([`tests/README.md`](tests/README.md)) |
| `site/` | the public page, which runs the real rule engine in the browser; not published to npm |

## Behaviour and API

- The [README](README.md) describes what users can rely on: the classes, the configuration keys and the generated files.
  A change to any of them comes with its README update in the same change.
- A change of behaviour comes with a test.
- Add a line about your change to [`CHANGELOG.md`](CHANGELOG.md), under an *Unreleased* heading at the top (create it if
  it is not there). Do not change `version` in `package.json`.

## Releases

`.github/workflows/release.yml` publishes from `main`: when the `version` of `package.json` is not on npm yet, it builds
and publishes the package (npm trusted publishing, no token stored), tags the commit `v<version>` and makes a GitHub
release from that version's section of `CHANGELOG.md`. To release, the maintainer sets the version (`package.json` and
`package-lock.json`), dates its section of the changelog, and merges to `main`. A version with a hyphen (`1.7.0-rc.1`)
goes out under the dist-tag `next`.

## Reporting a bug

Use the bug report form. What helps most:

- the versions of `anubis-ui`, Vite and Node, and the framework if there is one (Vue, Quasar);
- the relevant part of `anubis.config.json` and of your Vite config;
- the class you wrote, the file it is in, and the CSS you got in `src/css/_anubis.scss`;
- what you expected instead.

The plugin's logs are off by default: add `"global": { "silent": false }` to `anubis.config.json` to see them.

For a security problem, do not open an issue: see [`SECURITY.md`](SECURITY.md).
