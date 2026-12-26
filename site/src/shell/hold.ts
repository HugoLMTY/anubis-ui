// Keeps what the visitor is using at the same place on screen while the page around it changes height: a font that
// changes rewraps titles all over the page. The scroll takes up the difference, frame by frame, before it is painted.

/** How long the page is watched after a change. A font still loading extends it. */
const WATCH_MS = 1200

let anchor: Element | undefined
/** Where the anchor has to stay, from the top of the window. */
let top = 0
/** The scroll as it was left: what it moved by since then is the visitor's own. */
let left = 0
let until = 0
let frame = 0

/** To whole screen pixels, as browsers place the scroll. */
function snapped(px: number) {
  const ratio = devicePixelRatio || 1
  return Math.round(px * ratio) / ratio
}

/**
 * The browser's own scroll anchoring is off meanwhile: it would count twice, and its scroll would be taken for the
 * visitor's. On the body as well: on the root alone, Chrome keeps the anchor it already has.
 */
const roots = () => [document.documentElement, document.body]

function release() {
  anchor = undefined
  for (const root of roots()) root.style.removeProperty('overflow-anchor')
}

function step(now: number) {
  frame = 0
  if (!anchor?.isConnected) return release()
  // The wheel, a finger or the keyboard still scroll the page: the anchor is expected to have followed.
  top -= scrollY - left
  const shift = snapped(anchor.getBoundingClientRect().top - top)
  if (shift) scrollBy({ top: shift, behavior: 'instant' })
  left = scrollY
  if (now < until || document.fonts.status === 'loading') frame = requestAnimationFrame(step)
  else release()
}

/** Call before the change: `el` then stays where it is on screen until the page has settled. */
export function holdInPlace(el: Element) {
  for (const root of roots()) root.style.setProperty('overflow-anchor', 'none')
  anchor = el
  top = el.getBoundingClientRect().top
  left = scrollY
  until = performance.now() + WATCH_MS
  frame ||= requestAnimationFrame(step)
}

/** For a block of controls: holds the one that was just used. */
export function holdControl(event: Event) {
  const control = (event.target as Element).closest?.('button, label, input, select')
  if (control) holdInPlace(control)
}
