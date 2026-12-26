/** The colours AnubisUI's `shadcn` preset names, worked out from a few chosen ones. */

export type Mode = 'light' | 'dark'

/** What makes a theme: everything else is mixed from these. */
export interface Seed {
  /** The background and the text in light. */
  paper: string
  ink: string
  /** The background in dark. */
  night: string
  primary: string
  second: string
  third: string
}

export type Palette = Record<string, string>

const WHITE = '#ffffff'
const parts = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

/** `amount` of `b` in `a`, from 0 to 1. */
export function mix(a: string, b: string, amount: number): string {
  const [x, y] = [parts(a), parts(b)]
  return `#${x.map((v, i) => Math.round(v + (y[i]! - v) * amount).toString(16).padStart(2, '0')).join('')}`
}

function luminance(hex: string): number {
  const [r, g, b] = parts(hex).map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}

/** WCAG contrast, from 1 to 21. */
export function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)]
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}

/** `color`, pushed towards `to` until it reads on `on`. */
function readable(color: string, to: string, on: string, least: number): string {
  let result = color
  for (let i = 1; i <= 20 && contrast(result, on) < least; i++) result = mix(color, to, i / 20)
  return result
}

/** The same hue, lighter until it shows on a dark `on`. A grey simply becomes light. */
function lifted(color: string, on: string): string {
  const [r, g, b] = parts(color).map((v) => v / 255) as [number, number, number]
  const [max, min] = [Math.max(r, g, b), Math.min(r, g, b)]
  if (max - min < 0.08) return contrast(color, on) >= 4.5 ? color : mix(WHITE, on, 0.1)
  let l = (max + min) / 2
  // Softer than the original: a full saturation glares on a dark page.
  const s = Math.min(0.85, (max - min) / (1 - Math.abs(2 * l - 1)))
  const h = (max === r ? (g - b) / (max - min) + 6 : max === g ? (b - r) / (max - min) + 2 : (r - g) / (max - min) + 4) % 6
  let result = color
  while (contrast(result, on) < 4.5 && l < 1) {
    l += 0.02
    const c = (1 - Math.abs(2 * l - 1)) * s
    const x = c * (1 - Math.abs((h % 2) - 1))
    const rgb = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(h)]!
    result = `#${rgb.map((v) => Math.round(Math.min(1, v + l - c / 2) * 255).toString(16).padStart(2, '0')).join('')}`
  }
  return result
}

/** The text of a coloured button: white, or a dark tint of the theme's ink, or black when neither reads well enough. */
const over = (color: string, ink: string) => [WHITE, mix(ink, '#000000', 0.45)].find((text) => contrast(color, text) >= 4.5) ?? '#000000'

export function palette(seed: Seed, mode: Mode): Palette {
  const dark = mode === 'dark'
  const background = dark ? seed.night : seed.paper
  const foreground = dark ? mix(WHITE, seed.night, 0.07) : seed.ink
  const card = mix(background, WHITE, dark ? 0.055 : 0.6)
  const muted = mix(background, foreground, dark ? 0.12 : 0.06)
  // A dark colour chosen for a light page is lifted until it shows on a dark one.
  const lift = (color: string) => (dark ? lifted(color, background) : color)
  const primary = lift(seed.primary)
  const second = lift(seed.second)
  const third = lift(seed.third)
  const accent = mix(background, primary, dark ? 0.24 : 0.14)
  const destructive = dark ? '#f1565c' : '#c62f2f'
  return {
    background,
    foreground,
    card,
    'card-foreground': foreground,
    popover: card,
    'popover-foreground': foreground,
    primary,
    'primary-foreground': over(primary, seed.ink),
    secondary: muted,
    'secondary-foreground': foreground,
    muted,
    'muted-foreground': readable(mix(foreground, background, 0.38), foreground, muted, 4.6),
    accent,
    'accent-foreground': foreground,
    destructive,
    'destructive-foreground': dark ? '#1a0506' : WHITE,
    border: mix(background, foreground, dark ? 0.2 : 0.14),
    input: mix(background, foreground, dark ? 0.24 : 0.18),
    ring: mix(background, foreground, 0.4),
    'chart-1': primary,
    'chart-2': second,
    'chart-3': third,
    'chart-4': mix(primary, second, 0.5),
    'chart-5': mix(second, third, 0.5),
    sidebar: mix(background, foreground, dark ? 0.05 : 0.03),
    'sidebar-foreground': foreground,
  }
}

/** The theme as an AnubisUI config file (`anubis.config.json`), light and dark. */
export function anubisConfig(seed: Seed, squircle = false): string {
  const [light, dark] = [palette(seed, 'light'), palette(seed, 'dark')]
  const colors = Object.fromEntries(Object.keys(light).map((name) => [name, { light: light[name], dark: dark[name] }]))
  return JSON.stringify({ ...(squircle ? { global: { corners: 'squircle' } } : {}), extends: 'shadcn', colors }, null, 2)
}
