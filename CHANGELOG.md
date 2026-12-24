# Changelog

Reconstructed from the published npm packages and the git history. Dates are the npm publication dates (UTC).
There is no 1.2.17 on npm.

## 1.6.0 (2026-12-24)

- Continuous corners: `"corners": "squircle"` in the `global` section adds a `@supports (corner-shape: squircle)` block to the generated stylesheet. Every element takes the squircle shape, the px variations of the radius utility grow by a third, and the round ones (`rounded-full`, `rounded-half`, `rounded-very`) stay round. Without the setting nothing changes.
- New default utility `corner-{round|squircle}` (`corner-shape`).
- Doc site: a *Continuous corners (squircle)* check in the theme studio (the copied config then carries `"global": { "corners": "squircle" }`) and a *Squircle* check in the playground, which shows the rules the setting adds.

## 1.5.0 (2026-12-14)

- `"extends": "shadcn"` starts the colours from a built-in preset; your `colors` are merged per key on top, and `null` removes a key.
- `"packages": [...]` adds the classes a dependency lists in its `anubis.force.json`.

## 1.4.4 (2026-04-29)

- New `silent` setting in a `global` section, `true` by default: the plugin's logs are now hidden.
- The default configuration files are now included in the package (`dist/config`). The 1.4.0 to 1.4.3 packages did not contain them.

## 1.4.3 (2026-03-18)

- A changed file now refreshes the CSS without running the whole initialisation again.

## 1.4.2 (2026-03-09)

- A colour can define a light value only.

## 1.4.1 (2026-02-20)

- Fixed the imports of the generated mixins and tokens (`@use … as *`).

## 1.4.0 (2026-02-04)

- Added SCSS colour tokens, Quasar variable overrides from utilities and the update of `quasar.variables.scss`.
- Reorganised the sources around a single entry point.
- The package now ships the built `dist/` instead of the sources.

## 1.3.1 (2025-11-14)

- Removed the `text`, `text-invert` and `text-link` colours from the default colours.
- README: quick start.

## 1.3.0 (2025-11-14)

No notes for this version.

## 1.2.26 (2025-11-12)

- New `export: "all"` setting that generates the classes for every colour; `export-variations` was replaced by `export`.

## 1.2.25 (2025-11-05)

- The presets and quality-of-life settings became `utilities`.

## 1.2.24 (2025-11-03)

- Added the text decoration utilities `text-underline`, `text-dashed` and `text-dotted`.
- Fixed the matching of variations when several utilities share a prefix.

## 1.2.23 (2025-11-03)

- Fixed the detection of utilities used without a variation.

## 1.2.22 (2025-11-03)

- Fixed the detection of utility classes.

## 1.2.21 (2025-11-03)

- The version shown at start-up is read from a generated file instead of `package.json`; fewer logs.

## 1.2.20 (2025-11-03)

- Removed `rootDir` from `tsconfig.json`.

## 1.2.19 (2025-10-15)

- `typescript` became a runtime dependency.

## 1.2.18 (2025-10-15)

- `tsc-alias` became a runtime dependency.

## 1.2.16 (2025-10-15)

- Colours are declared with their light and dark values instead of a list of names; a colour can be dark only.
- Added validation of the colour configuration, and tests.
- Presets and quality-of-life settings were reorganised into utilities, with a separate `force` configuration file.
- Fixed colour opacity detection.

## 1.2.15 (2025-10-01)

- Fixed a wrong preset variation being picked.
- Renamed two preset variations: `thin` to `thin2`, `denser` to `lower`.

## 1.2.14 (2025-10-01)

- Fixed quality-of-life classes that are not standalone during class mapping.

## 1.2.13 (2025-06-18)

- Fixed class extraction.

## 1.2.12 (2025-06-18)

- Fixed a crash in prefix detection.

## 1.2.11 (2025-06-18)

- Added `blur` and `position` to the default quality-of-life classes.

## 1.2.10 (2025-05-21)

- Added `text` to the default presets.
- A user configuration is now added to the default one instead of replacing it.

## 1.2.9 (2025-05-19)

- Removed debug logging.

## 1.2.8 (2025-05-16)

- Changed the install scripts (`prepare`).

## 1.2.7 (2025-05-15)

- Improved the `force` configuration.

## 1.2.6 (2025-05-15)

- Added `force`: classes to generate even when they are not found in the code.

## 1.2.5 (2025-05-14)

- Fixed variation detection.
- Fixed the `xl` radius written `16s` instead of `16px`.

## 1.2.4 (2025-04-30)

- The plugin logs a message and stops when it runs outside Node.

## 1.2.3 (2025-04-30)

- Added TypeScript types for the plugin.

## 1.2.2 (2025-04-30)

- The module now exports `plugin` and `config`.

## 1.2.1 (2025-04-30)

- Fixed a crash when there is no configuration file.

## 1.2.0 (2025-04-30)

- Added quality-of-life classes and states.
- Reworked the class mapping.

## 1.1.0 (2025-04-25)

- A user `anubis.config.json` can override the default configuration.
- The licence is now MIT.

## 1.0.14 (2025-04-24)

- Fixed the watcher ignoring the wrong generated file.

## 1.0.13 (2025-04-24)

- Fixed an inverted condition in the watcher.

## 1.0.12 (2025-04-24)

- Tried to stop the watcher from reacting to its own output.

## 1.0.11 (2025-04-24)

- Fixed the path of the generated CSS file.

## 1.0.10 (2025-04-24)

- Fixed the path of the generated CSS file.

## 1.0.9 (2025-04-24)

- The CSS file is generated in the project's sources instead of `node_modules`.

## 1.0.8 (2025-04-24)

- Fixed the path of the configuration folder.

## 1.0.7 (2025-04-24)

- Compile target set to ES2019.

## 1.0.6 (2025-04-24)

- Added npm keywords; README update.

## 1.0.5 (2025-04-24)

- README update, a header in the generated CSS file and code clean-up.

## 1.0.4 (2025-04-24)

- Fixed the plugin entry point.

## 1.0.3 (2025-04-24)

- Added the `index.js` entry point.

## 1.0.2 (2025-04-24)

- README update.

## 1.0.1 (2025-04-24)

- First publication of the sources and README.

## 1.0.0 (2025-04-18)

- First publication on npm.
