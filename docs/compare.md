# Compared to

How AnubisUI (1.5.0) sits next to Tailwind CSS and UnoCSS. Both are far larger and more complete. The facts about them
were read on their own pages (see [Sources](#sources)); if one is wrong or out of date, please open an issue.

| | AnubisUI | Tailwind CSS | UnoCSS |
| --- | --- | --- | --- |
| Layout and spacing utilities by default | no | yes | through presets |
| Responsive variants | no | yes | |
| State variants | `hover`, `not-hover` | many | |
| Where the vocabulary comes from | your `anubis.config.json` | default theme, `@theme` | presets and your rules |
| Dynamic class names detected | no (`force` list) | no (`@source inline()`) | not at build time (safelist) |
| Licence | MIT | MIT | MIT |
| Latest stable npm release | 1.5.0 | 4.3.5, Nov 2026 | 66.14.0, Dec 2026 |

An empty cell means we did not check, not that the feature is missing.

## Tailwind CSS

Tailwind covers the whole of CSS: flex, grid, spacing, sizing, typography, transforms, animation, with responsive,
focus, dark and container-query variants, editor tooling, a large ecosystem and years of documentation. For most
projects it is the better choice, and nothing here replaces it.

AnubisUI generates a much smaller set: colours (background, text), borders, inner borders, shadows, radius, blur,
transition duration, position, font size and weight. You name the colours and give each a light and a dark value; the
plugin writes the CSS variables, nine opacity steps per colour, SCSS tokens and the classes your files use. Every
utility rule carries `!important`, and there is no layout or spacing class unless you add utilities to the config.

Tailwind can also build a token vocabulary of your own: `@theme` variables create utilities and CSS variables, and the
default theme can be reset. The difference is mostly the format (a JSON file with light/dark pairs, SCSS output) and
the size of what you learn.

**Pick Tailwind if** you want to style the whole interface with classes.

## UnoCSS

UnoCSS is an engine for atomic CSS: the core ships no utilities, presets supply them (Tailwind-like, attributify, icons,
web fonts, typography) and you can write your own rules. It can be shaped into a small custom vocabulary like AnubisUI's,
and much further. It also offers a runtime for classes that only exist at run time.

AnubisUI has no engine to program: a utility is an entry with a prefix, a CSS declaration and its variations, in JSON.

**Pick UnoCSS if** you want to design your own utility system with room to grow.

## Where AnubisUI fits

A narrow case:

- a project already laid out with its own CSS or with a component framework, especially **Quasar**: the plugin adds its
  tokens to `quasar.variables.scss`, overrides some Quasar variables, and themes switch on the `body--light` /
  `body--dark` classes Quasar uses;
- a team that wants a short, token-first vocabulary (`bg-primary-low`, `border-line-thin`) generated from one config,
  with themes through CSS variables.

It needs Vite and Sass, and it reads class names as text, so write them out in full.

**Pick AnubisUI if** that describes your project. Otherwise pick one of the two above.

## Sources

All checked 2026-12-22.

- Tailwind CSS: <https://raw.githubusercontent.com/tailwindlabs/tailwindcss/main/README.md>,
  <https://tailwindcss.com/docs/theme>, <https://tailwindcss.com/docs/detecting-classes-in-source-files>,
  <https://tailwindcss.com/docs/hover-focus-and-other-states>, <https://registry.npmjs.org/tailwindcss>
- UnoCSS: <https://unocss.dev/guide/>, <https://unocss.dev/guide/extracting>, <https://unocss.dev/presets/>,
  <https://registry.npmjs.org/unocss>
