import { mapClassesIntoRules } from '@engine/rules'
import { config } from './config'

type Colors = Record<string, { light: string; dark: string }>
export const COLORS = config.colors as Colors
export const LEVELS = ['lowest', 'lower', 'low', 'medium', 'high', 'higher', 'highest'] as const
export const FAMILIES = ['primary', 'secondary', 'neutral', 'success', 'warning', 'danger'] as const

export interface Result {
  name: string
  /** What Anubis writes for this class. Empty when it does not know it. */
  rule: string
}

/** Runs Anubis on a `class="…"` attribute. */
export function run(classes: string): Result[] {
  const names = [...new Set(classes.split(/\s+/).filter(Boolean))]
  return names.map((name) => ({ name, rule: /^[\w:-]+$/.test(name) ? mapClassesIntoRules([name]).rules : '' }))
}

/** The same rules, kept inside one part of the page. */
export const scoped = (results: Result[], scope: string) =>
  results.filter((r) => r.rule).map((r) => `${scope} ${r.rule}`).join('\n')

const rgba = (hex: string, alpha: number) =>
  `rgba(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')}, ${alpha})`

/** The CSS variables Anubis exports: the colours with their opacities, the text sizes and weights. */
function variables(mode: 'light' | 'dark'): string {
  const lines: string[] = []
  for (const [name, value] of Object.entries(COLORS)) {
    const color = value[mode]
    lines.push(`--${name}: ${color};`)
    if (color !== 'transparent') for (let n = 1; n < 10; n++) lines.push(`--${name}-${n}0: ${rgba(color, n / 10)};`)
  }
  for (const u of config.utilities) {
    if (u.export === 'variations') for (const [name, value] of Object.entries(u.variations ?? {})) lines.push(`--${u.prefix}-${name}: ${value};`)
  }
  return lines.join('')
}

/** Puts them in the page once, for `.a-light` and `.a-dark` only: the page itself has its own colours. */
export function installVariables() {
  const style = document.createElement('style')
  style.textContent = `.a-light{${variables('light')}color-scheme:light}.a-dark{${variables('dark')}color-scheme:dark}`
  document.head.append(style)
}
