<!-- The colours of the theme. A few ready ones for the first colour, and, unfolded, a wheel for all five. -->
<template>
  <div class="k-field k-colours">
    <span id="k-colour">{{ fr ? 'Couleur' : 'Colour' }}</span>
    <div class="k-swatches" role="group" aria-labelledby="k-colour">
      <button v-for="c in colours" :key="c.hex" type="button" :style="{ background: c.hex }" :aria-label="fr ? c.name.fr : c.name.en"
        :aria-pressed="current === c.hex" @click="pick(c.hex)" />
      <label class="k-any" :style="{ '--any': current }">
        <span class="s-sr">{{ fr ? 'Une autre couleur' : 'Another colour' }}</span>
        <input type="color" :value="current" @input="pick(($event.target as HTMLInputElement).value)" />
        <Pipette :size="16" aria-hidden="true" />
      </label>
    </div>

    <button type="button" class="k-unfold" :aria-expanded="open" aria-controls="k-wheel" @click="unfold">
      <Palette :size="16" aria-hidden="true" />{{ fr ? 'Plus de couleurs' : 'More colours' }}<ChevronDown :size="16" aria-hidden="true" />
    </button>

    <div id="k-wheel" class="k-fold" :class="{ on: open }" :inert="!open">
      <div class="k-fold__in"><div class="k-fold__pad">
        <div class="k-roles" role="group" :aria-label="fr ? 'La couleur à régler' : 'The colour to set'">
          <button v-for="r in ROLES" :key="r" type="button" :style="{ background: custom[keyOf(r)], color: inkOn(custom[keyOf(r)]) }"
            :aria-label="nameOf(r)" :title="nameOf(r)" :aria-pressed="role === r" :disabled="r === 'ink' && dark" @click="role = r">
            <PaintBucket v-if="r === 'ground'" :size="16" aria-hidden="true" />
            <Type v-else-if="r === 'ink'" :size="16" aria-hidden="true" />
            <template v-else>{{ ACCENTS.indexOf(r) + 1 }}</template>
          </button>
        </div>

        <p class="k-tone">
          <b>{{ nameOf(role) }}</b><span>{{ tone.h }}°</span>
          <input type="text" class="k-hex" maxlength="7" spellcheck="false" autocapitalize="off" autocomplete="off" :value="draft ?? current"
            :aria-label="fr ? `Code de la couleur, ${nameOf(role)}` : `Colour code, ${nameOf(role)}`"
            @focus="draft = current" @input="type" @change="type($event, true)" @blur="draft = undefined" />
        </p>

        <div class="k-wheel" :class="{ 'k-wheel--held': held }">
          <svg ref="wheel" viewBox="-104 -104 208 208" aria-hidden="true" @pointerdown="press" @pointermove="move" @pointerup="release" @pointercancel="release">
            <path v-for="n in 36" :key="n" :d="slice(n * 10 - 5, n * 10 + 5, 96, 70)" :fill="`hsl(${(n * 10) % 360} 85% 55%)`" />
            <path v-for="(r, i) in ACCENTS" :key="r" class="k-wheel__part" :d="slice(i * 120 - 60, i * 120 + 60, 44, 0)" :fill="custom[r]" />
            <g v-for="r in ACCENTS" :key="r" class="k-wheel__turn" :style="{ transform: `rotate(${spin[r]}deg)` }">
              <line y1="-48" y2="-70" :stroke="custom[r]" />
            </g>
            <circle class="k-wheel__hub" r="8" />
            <g v-for="r in drawn" :key="r" class="k-wheel__turn" :class="{ on: role === r, off: !ACCENTS.includes(r as Accent) && role !== r, focus: focused === r }"
              :style="{ transform: `rotate(${spin[keyOf(r)]}deg)` }">
              <g transform="translate(0 -83)">
                <circle class="k-wheel__ring" r="14.5" />
                <circle class="k-wheel__knob" r="11" :fill="custom[keyOf(r)]" />
                <g class="k-wheel__turn" :style="{ transform: `rotate(${-spin[keyOf(r)]}deg)` }">
                  <text v-if="ACCENTS.includes(r as Accent)" y="4" :fill="inkOn(custom[keyOf(r)])">{{ ACCENTS.indexOf(r as Accent) + 1 }}</text>
                </g>
              </g>
            </g>
          </svg>
          <!-- The keyboard's way to each handle: one slider a colour. -->
          <input v-for="r in ROLES" :key="r" type="range" class="s-sr" min="0" max="359" :value="tones[keyOf(r)].h" :disabled="r === 'ink' && dark"
            :aria-label="fr ? `Teinte, ${nameOf(r)}` : `Hue, ${nameOf(r)}`" :aria-valuetext="`${tones[keyOf(r)].h}°`"
            @focus="focused = role = r" @blur="focused = undefined" @input="turnTo(+($event.target as HTMLInputElement).value)" />
        </div>

        <label class="k-field k-level">
          <span>{{ fr ? 'Saturation' : 'Saturation' }}<b>{{ tone.s }} %</b></span>
          <input type="range" min="0" max="100" :value="tone.s" @input="set({ s: +($event.target as HTMLInputElement).value })" />
        </label>
        <label class="k-field k-level">
          <span>{{ fr ? 'Luminosité' : 'Lightness' }}<b>{{ tone.l }} %</b></span>
          <input type="range" :min="lights[0]" :max="lights[1]" :value="tone.l" @input="set({ l: +($event.target as HTMLInputElement).value })" />
        </label>

        <div class="k-field">
          <span id="k-harmony">{{ fr ? 'Harmonie des trois couleurs' : 'Harmony of the three colours' }}</span>
          <div class="k-harmonies" role="group" aria-labelledby="k-harmony">
            <button v-for="(name, id) in HARMONY_NAMES" :key="id" type="button" :aria-pressed="harmony === id" @click="harmonise(id)">{{ fr ? name.fr : name.en }}</button>
          </div>
        </div>
      </div></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { ChevronDown, PaintBucket, Palette, Pipette, Type } from '@lucide/vue'
import { contrast } from './palette'
import { adjust, custom } from './state'
import { between, harmonised, hexOf, hexOfTone, pointed, slice, toneOf, turned, type Harmony, type Tone } from './wheel'

/** The three colours of the wheel's harmonies, then the page itself. */
const ACCENTS = ['primary', 'second', 'third'] as const
const ROLES = [...ACCENTS, 'ground', 'ink'] as const
type Accent = (typeof ACCENTS)[number]
type Role = (typeof ROLES)[number]
const KEYS = [...ACCENTS, 'paper', 'night', 'ink'] as const
type Key = (typeof KEYS)[number]

const NAMES: Record<Role, { fr: string; en: string }> = {
  primary: { fr: 'Primaire', en: 'Primary' },
  second: { fr: 'Secondaire', en: 'Secondary' },
  third: { fr: 'Tertiaire', en: 'Tertiary' },
  ground: { fr: 'Fond', en: 'Background' },
  ink: { fr: 'Texte', en: 'Text' },
}
const HARMONY_NAMES: Record<Harmony, { fr: string; en: string }> = {
  free: { fr: 'Libre', en: 'Free' },
  analogous: { fr: 'Analogue', en: 'Analogous' },
  triad: { fr: 'Triade', en: 'Triad' },
  split: { fr: 'Complémentaire', en: 'Complementary' },
}

const props = defineProps<{ fr: boolean; colours: { hex: string; name: { fr: string; en: string } }[] }>()
/** Sent before the wheel opens or closes: the panel is about to change height. */
const emit = defineEmits<{ fold: [open: boolean] }>()
const nameOf = (r: Role) => NAMES[r][props.fr ? 'fr' : 'en']

const open = ref(false)
const role = ref<Role>('primary')
const harmony = ref<Harmony>('free')
const dark = computed(() => custom.mode === 'dark')
/** The background is the paper in light and the night in dark: two colours of the theme, one at a time. */
const keyOf = (r: Role): Key => (r === 'ground' ? (dark.value ? 'night' : 'paper') : r)
const current = computed(() => custom[keyOf(role.value)])
/** What reads on a colour: white, or nearly black. */
const inkOn = (hex: string) => (contrast(hex, '#ffffff') >= 3 ? '#ffffff' : '#14110d')

// Folded, the ready colours are for the first colour, as they always were.
function unfold() {
  emit('fold', !open.value)
  open.value = !open.value
  if (!open.value) role.value = 'primary'
}
// In dark, the text is worked out from the background: there is nothing to set.
watch(dark, (now) => {
  if (now && role.value === 'ink') role.value = 'primary'
})

// Each colour as the wheel sees it. A colour that comes from elsewhere (a theme, the tour) is read again; one set here
// keeps its own hue and saturation, which a grey or a white would lose.
const tones = reactive(Object.fromEntries(KEYS.map((k) => [k, toneOf(custom[k])])) as Record<Key, Tone>)
/** The same hues without their turns taken off, so that a handle goes the short way round. */
const spin = reactive(Object.fromEntries(KEYS.map((k) => [k, tones[k].h])) as Record<Key, number>)
let writing = false
watch(() => KEYS.map((k) => custom[k]), (now, was) => {
  KEYS.forEach((k, i) => {
    if (!writing && hexOfTone(tones[k]) !== now[i]) tones[k] = toneOf(now[i]!, tones[k])
    spin[k] += between(turned(spin[k]), tones[k].h)
  })
  // Another theme has its own three colours: they are not asked to follow a harmony.
  if (!writing && ACCENTS.some((k, i) => now[i] !== was[i])) harmony.value = 'free'
}, { flush: 'sync' })

const tone = computed(() => tones[keyOf(role.value)])
/** How light the chosen colour may be made by its slider: a background stays one a text reads on. A code can say otherwise. */
const lights = computed(() => (role.value !== 'ground' ? [0, 100] : dark.value ? [0, 40] : [55, 100]))
/** The handles, the chosen one last so that it is drawn over the others. */
const drawn = computed(() => [...ROLES].sort((a, b) => +(a === role.value) - +(b === role.value)))

function write(changes: Partial<Record<Key, Tone>>) {
  writing = true
  for (const [k, value] of Object.entries(changes) as [Key, Tone][]) tones[k] = value
  adjust(Object.fromEntries(Object.entries(changes).map(([k, value]) => [k, hexOfTone(value)])))
  writing = false
}
/** The second and third colour, where the harmony puts them for this first hue. */
function following(h: number): Partial<Record<Key, Tone>> {
  const hues = harmonised(h, harmony.value)
  return hues ? { second: { ...tones.second, h: hues[0] }, third: { ...tones.third, h: hues[1] } } : {}
}

function set(change: Partial<Tone>) {
  write({ [keyOf(role.value)]: { ...tone.value, ...change } })
}
/** The chosen colour to this hue. In a harmony the three turn together. */
function turnTo(h: number) {
  const key = keyOf(role.value)
  const by = between(tones[key].h, h)
  if (!by) return
  if (harmony.value === 'free' || !ACCENTS.includes(key as Accent)) return set({ h: turned(h) })
  write(Object.fromEntries(ACCENTS.map((k) => [k, { ...tones[k], h: turned(tones[k].h + by) }])))
}
/** A whole colour for the chosen one: a ready one, the system's picker, a code. */
function pick(hex: string) {
  const key = keyOf(role.value)
  const next = toneOf(hex, tones[key])
  // A second or third colour chosen by hand leaves the harmony.
  if (key === 'second' || key === 'third') harmony.value = 'free'
  writing = true
  tones[key] = next
  if (key === 'primary') Object.assign(tones, following(next.h))
  adjust({ [key]: hex, ...(key === 'primary' ? { second: hexOfTone(tones.second), third: hexOfTone(tones.third) } : {}) })
  writing = false
}
function harmonise(name: Harmony) {
  harmony.value = name
  const changes = following(tones.primary.h)
  if (Object.keys(changes).length) write(changes)
}

// The code, typed: taken as soon as it is whole, and in its short form once the field is left.
const draft = ref<string>()
function type(event: Event, done = false) {
  const text = (event.target as HTMLInputElement).value
  draft.value = done ? undefined : text
  const hex = hexOf(text)
  if (hex && (done || text.replace('#', '').trim().length === 6) && hex !== current.value) pick(hex)
}

// The wheel under a pointer.
const wheel = ref<SVGSVGElement>()
const held = ref(false)
const focused = ref<Role>()
/** Between the hue under the pointer and the handle it holds. */
let grip = 0
const at = (event: PointerEvent) => {
  const box = wheel.value!.getBoundingClientRect()
  const { h, far } = pointed(event.clientX, event.clientY, box)
  // The drawing leaves a margin around the wheel: 1 is the rim of the ring.
  return { h, far: (far * 104) / 96 }
}
function press(event: PointerEvent) {
  if (event.button) return
  const { h, far } = at(event)
  if (far > 1.12) return
  // The middle: the three colours, one a third.
  if (far < 0.58) return void (role.value = ACCENTS[Math.floor(turned(h + 60) / 120)]!)
  const near = (r: Role) => Math.abs(between(tones[keyOf(r)].h, h))
  const shown = ROLES.filter((r) => ACCENTS.includes(r as Accent) || r === role.value)
  const hit = shown.filter((r) => near(r) <= 10).sort((a, b) => +(b === role.value) - +(a === role.value) || near(a) - near(b))[0]
  if (hit) role.value = hit
  grip = hit ? between(h, tones[keyOf(hit)].h) : 0
  held.value = true
  wheel.value!.setPointerCapture(event.pointerId)
  event.preventDefault()
  if (!hit) turnTo(h)
}
function move(event: PointerEvent) {
  if (held.value) turnTo(turned(at(event).h + grip))
}
function release() {
  held.value = false
}
</script>

<style lang="scss">
// Sizes and line heights are fixed: the panel is as tall with any font of the studio.
.k-unfold {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 12px;
  border: 1px solid var(--s-line);
  border-radius: calc(var(--k-radius, 18px) * 2 / 3);
  background: transparent;
  color: var(--foreground);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  cursor: pointer;

  svg:last-child {
    margin-left: auto;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  &[aria-expanded='true'] svg:last-child {
    transform: rotate(180deg);
  }
}

// Beside a panel that the wheel makes taller, the preview keeps the height it had and stays in view.
@media (min-width: 961px) {
  .k-frame--held {
    position: sticky;
    top: 16px;
    align-self: start;
    box-sizing: border-box;
    height: var(--k-held);
  }
}

// Opens and closes by its height, what is under it slides.
.k-fold {
  display: grid;
  grid-template-rows: 0fr;
  margin-top: -10px;
  visibility: hidden;
  opacity: 0;
  transition: grid-template-rows 0.3s cubic-bezier(0.4, 0, 0.2, 1), margin-top 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s, visibility 0s 0.3s;

  &.on {
    grid-template-rows: 1fr;
    margin-top: 0;
    visibility: visible;
    opacity: 1;
    transition-delay: 0s;
  }
}
.k-fold__in {
  min-height: 0;
  // Room for the rings around what is chosen or focused, which the fold would cut.
  margin: 0 -6px;
  overflow: hidden;
}
.k-fold__pad {
  display: grid;
  gap: 14px;
  padding: 6px 6px 2px;
}

.k-roles {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;

  button {
    display: grid;
    place-items: center;
    height: 40px;
    padding: 0;
    border: 1px solid rgb(127 127 127 / 0.4);
    border-radius: calc(var(--k-radius, 18px) * 2 / 3);
    font: 700 14px/1 system-ui, sans-serif;
    cursor: pointer;
    transition: opacity 0.3s;
  }
  [aria-pressed='true'] {
    box-shadow: 0 0 0 2px var(--card), 0 0 0 4px var(--foreground);
  }
  :disabled {
    opacity: 0.3;
    cursor: default;
  }
}

.k-tone {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  margin: 0;
  font-size: 15px;
  line-height: 20px;

  b {
    overflow: hidden;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  span {
    margin-right: auto;
    color: var(--s-dim);
    font: 500 13px/20px ui-monospace, 'IBM Plex Mono', monospace;
  }
}
.k-hex {
  flex: none;
  box-sizing: border-box;
  width: 104px;
  height: 40px;
  padding: 0 10px;
  border: 1px solid var(--s-line);
  border-radius: calc(var(--k-radius, 18px) * 2 / 3);
  background: transparent;
  color: var(--foreground);
  font: 500 16px/20px ui-monospace, 'IBM Plex Mono', monospace;
  text-transform: uppercase;
}

.k-wheel {
  position: relative;
  width: min(100%, 248px);
  margin: 0 auto;

  svg {
    display: block;
    width: 100%;
    aspect-ratio: 1;
    overflow: visible;
    // A finger on the wheel turns it: the page does not scroll from here.
    touch-action: none;
    cursor: pointer;
    user-select: none;
  }
  path {
    stroke: var(--card);
    stroke-width: 0.8;
  }
  line {
    stroke-width: 2.5;
    stroke-linecap: round;
  }
  text {
    font: 700 11px system-ui, sans-serif;
    text-anchor: middle;
    pointer-events: none;
  }
}
// Fills and places glide like the rest of the theme, except under the pointer that moves them.
.k-wheel__part,
.k-wheel__knob,
.k-wheel line {
  transition: fill 0.9s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.9s cubic-bezier(0.4, 0, 0.2, 1);
}
.k-wheel__turn {
  transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;

  &.off {
    opacity: 0;
  }
}
.k-wheel--held {
  svg {
    cursor: grabbing;
  }
  .k-wheel__turn,
  .k-wheel__part,
  .k-wheel__knob,
  line {
    transition-duration: 0s, 0.3s;
  }
}
.k-wheel__hub {
  fill: var(--card);
}
.k-wheel__knob {
  stroke: var(--card);
  stroke-width: 3;
}
.k-wheel__ring {
  fill: none;
  stroke: var(--foreground);
  stroke-width: 2;
  opacity: 0;
  transition: opacity 0.3s;

  .on > g > & {
    opacity: 1;
  }
  .focus > g > & {
    stroke-width: 3.5;
  }
}

.k-level > span {
  display: flex;
  justify-content: space-between;
  line-height: 18px;

  b {
    font: 500 13px/18px ui-monospace, 'IBM Plex Mono', monospace;
  }
}

.k-harmonies {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;

  button {
    min-height: 40px;
    padding: 0 4px;
    overflow: hidden;
    border: 1px solid var(--s-line);
    border-radius: calc(var(--k-radius, 18px) * 2 / 3);
    background: transparent;
    color: var(--foreground);
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    line-height: 18px;
    white-space: nowrap;
    cursor: pointer;

    &[aria-pressed='true'] {
      border-color: var(--foreground);
      background: var(--foreground);
      color: var(--background);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .k-fold,
  .k-unfold svg,
  .k-wheel *,
  .k-roles button {
    transition: none;
  }
}
</style>
