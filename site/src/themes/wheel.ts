/** A colour as the wheel sees it: hue in degrees (0 at the top of the wheel, red), saturation and lightness from 0 to 100. */
export interface Tone {
  h: number
  s: number
  l: number
}

/** Second and third colour, in degrees from the first. `free` leaves them where they are. */
export const HARMONIES = {
  free: undefined,
  analogous: [-30, 30],
  triad: [120, 240],
  split: [150, 210],
} as const satisfies Record<string, readonly [number, number] | undefined>
export type Harmony = keyof typeof HARMONIES

/** Into 0 to 359. */
export const turned = (h: number) => ((Math.round(h) % 360) + 360) % 360

/** The shortest way from one hue to another, from -180 to 179. */
export const between = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180

/** `#rrggbb` or `#rgb`, as `#rrggbb` in lower case. Nothing for anything else. */
export function hexOf(text: string): string | undefined {
  const found = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim())?.[1]?.toLowerCase()
  if (!found) return undefined
  return `#${found.length === 3 ? [...found].map((c) => c + c).join('') : found}`
}

/**
 * A grey has no hue, and black and white have no saturation either: they take those of `keep`, so that a handle does
 * not jump back to red when its colour goes through grey.
 */
export function toneOf(hex: string, keep?: Tone): Tone {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number]
  const [max, min] = [Math.max(r, g, b), Math.min(r, g, b)]
  const l = (max + min) / 2
  const spread = max - min
  if (!spread) return { h: keep?.h ?? 0, s: l === 0 || l === 1 ? (keep?.s ?? 0) : 0, l: Math.round(l * 100) }
  const s = spread / (1 - Math.abs(2 * l - 1))
  const h = max === r ? ((g - b) / spread + 6) % 6 : max === g ? (b - r) / spread + 2 : (r - g) / spread + 4
  return { h: turned(h * 60), s: Math.round(s * 100), l: Math.round(l * 100) }
}

export function hexOfTone({ h, s, l }: Tone): string {
  const [sat, light] = [s / 100, l / 100]
  const c = (1 - Math.abs(2 * light - 1)) * sat
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const rgb = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][Math.floor(turned(h) / 60) % 6]!
  return `#${rgb.map((v) => Math.round((v + light - c / 2) * 255).toString(16).padStart(2, '0')).join('')}`
}

/** The hues of the second and third colour for a first one. */
export function harmonised(h: number, harmony: Harmony): [number, number] | undefined {
  const steps = HARMONIES[harmony]
  return steps && [turned(h + steps[0]), turned(h + steps[1])]
}

/** Where a pointer is on the wheel: the hue it points at, and how far from the centre (1 at the rim). */
export function pointed(x: number, y: number, box: { left: number; top: number; width: number; height: number }) {
  const [dx, dy] = [x - box.left - box.width / 2, y - box.top - box.height / 2]
  return { h: turned((Math.atan2(dx, -dy) * 180) / Math.PI), far: Math.hypot(dx, dy) / (box.width / 2) }
}

/** A point of the wheel, for a hue and a radius. */
export function spot(h: number, radius: number): [number, number] {
  const a = (h * Math.PI) / 180
  // `+ 0` leaves no minus sign on a zero.
  return [+(Math.sin(a) * radius).toFixed(2) + 0, +(-Math.cos(a) * radius).toFixed(2) + 0]
}

/** A slice of a ring, as an SVG path, clockwise from one hue to the other. */
export function slice(from: number, to: number, outer: number, inner: number): string {
  const [a, b, c, d] = [spot(from, outer), spot(to, outer), spot(to, inner), spot(from, inner)]
  const large = to - from > 180 ? 1 : 0
  const back = inner ? `L${c} A${inner} ${inner} 0 ${large} 0 ${d}` : 'L0 0'
  return `M${a} A${outer} ${outer} 0 ${large} 1 ${b} ${back}Z`
}
