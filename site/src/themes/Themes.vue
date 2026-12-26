<!-- One small application, two dozen themes, and a few settings to make another. -->
<template>
  <section id="themes" ref="root" class="p-themes" tabindex="-1" @click.capture="holdControl" @input.capture="holdControl">
    <h2>{{ fr ? 'Le client préfère finalement le vert' : 'The client now prefers green' }}</h2>
    <p>{{ fr
      ? 'Un musée, une école et une salle de sport n’ont pas le même visage. Ici, seules les valeurs changent : les classes, elles, restent les mêmes. Choisissez un thème, et toute cette page le prend.'
      : 'A museum, a school and a gym do not look alike. Here only the values change: the classes stay the same. Choose a theme, and this whole page takes it.' }}</p>

    <div class="k-studio">
      <div class="k-frame" :style="style"><ThemeApp :theme="preset" :font="FONTS[custom.font]" /></div>

      <div class="k-panel" role="group" :aria-label="fr ? 'Régler le thème' : 'Adjust the theme'">
        <p class="k-panel__name"><component :is="preset.icon" :size="20" aria-hidden="true" />{{ tr(preset.who) }}</p>

        <div class="k-modes" role="group" :aria-label="fr ? 'Clair ou sombre' : 'Light or dark'">
          <button type="button" :aria-pressed="custom.mode === 'light'" @click="setMode('light')"><Sun :size="16" aria-hidden="true" />{{ fr ? 'Clair' : 'Light' }}</button>
          <button type="button" :aria-pressed="custom.mode === 'dark'" @click="setMode('dark')"><Moon :size="16" aria-hidden="true" />{{ fr ? 'Sombre' : 'Dark' }}</button>
        </div>

        <div class="k-field">
          <span id="k-colour">{{ fr ? 'Couleur' : 'Colour' }}</span>
          <div class="k-swatches" role="group" aria-labelledby="k-colour">
            <button v-for="c in COLOURS" :key="c.hex" type="button" :style="{ background: c.hex }" :aria-label="tr(c.name)"
              :aria-pressed="custom.primary === c.hex" @click="adjust({ primary: c.hex })" />
            <label class="k-any" :style="{ '--any': custom.primary }">
              <span class="s-sr">{{ fr ? 'Une autre couleur' : 'Another colour' }}</span>
              <input type="color" :value="custom.primary" @input="adjust({ primary: ($event.target as HTMLInputElement).value })" />
              <Pipette :size="16" aria-hidden="true" />
            </label>
          </div>
        </div>

        <label class="k-field">
          <span>{{ fr ? 'Arrondis' : 'Corners' }}</span>
          <input type="range" min="0" max="30" :value="custom.radius" @input="adjust({ radius: +($event.target as HTMLInputElement).value })" />
        </label>

        <label class="k-check">
          <input type="checkbox" :checked="custom.squircle" @change="adjust({ squircle: ($event.target as HTMLInputElement).checked })" />
          <span>{{ fr ? 'Coins continus (squircle)' : 'Continuous corners (squircle)' }}</span>
          <small v-if="!squircleDrawn">{{ fr ? 'Ce navigateur les garde ronds' : 'This browser keeps them round' }}</small>
        </label>

        <div class="k-field">
          <span id="k-font">{{ fr ? 'Police' : 'Font' }}</span>
          <div class="k-fonts" role="group" aria-labelledby="k-font">
            <button v-for="(family, name) in FONTS" :key="name" type="button" :style="{ fontFamily: family }" :aria-label="fontName(family)"
              :aria-pressed="custom.font === name" @click="adjust({ font: name })">Aa</button>
          </div>
        </div>

        <button type="button" class="k-copy" @click="copy(anubisConfig(seed, custom.squircle))">
          <Check v-if="copied" :size="16" aria-hidden="true" /><Copy v-else :size="16" aria-hidden="true" />
          {{ copied ? (fr ? 'Couleurs copiées' : 'Colours copied') : (fr ? 'Copier pour AnubisUI' : 'Copy for AnubisUI') }}
        </button>
        <span class="s-sr" role="status">{{ copied ? (fr ? 'Couleurs copiées' : 'Colours copied') : '' }}</span>
      </div>
    </div>

    <h3>{{ fr ? `${THEMES.length} idées pour commencer` : `${THEMES.length} ideas to start from` }}</h3>
    <div class="k-wall" role="group" :aria-label="fr ? 'Choisir un thème' : 'Choose a theme'">
      <button v-for="(theme, i) in THEMES" :key="theme.id" type="button" class="k-tile" :style="tiles[i]" :aria-pressed="preset.id === theme.id" @click="choose(theme)">
        <span class="k-tile__top"><component :is="theme.icon" :size="20" aria-hidden="true" /><i /><i /><i /></span>
        <b>{{ tr(theme.who) }}</b>
        <span class="k-tile__foot" aria-hidden="true"><i /><i /></span>
      </button>
    </div>
    <button type="button" class="p-cta p-cta--quiet k-reset" :disabled="!chosen" @click="reset">{{ fr ? 'Rendre ses couleurs à la page' : 'Give the page its colours back' }}</button>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Check, Copy, Moon, Pipette, Sun } from '@lucide/vue'
import { holdControl } from '../shell/hold'
import { fr, tr } from '../shell/i18n'
import { stopped, useCopy } from '../shell/motion'
import ThemeApp from './ThemeApp.vue'
import { anubisConfig } from './palette'
import { adjust, choose, chosen, custom, modeOf, next, preset, reset, seed, setMode, squircleDrawn, style, themeStyle } from './state'
import { FONTS, THEMES } from './themes'

const root = ref<HTMLElement>()
const tiles = computed(() => THEMES.map((t) => themeStyle(t.seed, modeOf(t), t.radius, t.font)))
const fontName = (family: string) => family.split("'")[1]!.replace(' Variable', '')

const COLOURS = [
  { hex: '#e5383b', name: { fr: 'Rouge', en: 'Red' } },
  { hex: '#ff8a1f', name: { fr: 'Orange', en: 'Orange' } },
  { hex: '#f5fb5f', name: { fr: 'Jaune', en: 'Yellow' } },
  { hex: '#2f9e5b', name: { fr: 'Vert', en: 'Green' } },
  { hex: '#12a5b5', name: { fr: 'Turquoise', en: 'Turquoise' } },
  { hex: '#2f5de0', name: { fr: 'Bleu', en: 'Blue' } },
  { hex: '#7b3ff2', name: { fr: 'Violet', en: 'Purple' } },
  { hex: '#e6399b', name: { fr: 'Rose', en: 'Pink' } },
  { hex: '#22262b', name: { fr: 'Encre', en: 'Ink' } },
]

// The tour: one theme after the other while the section is on screen, until someone chooses.
const visible = ref(false)
let timer = 0
watch([visible, stopped, chosen, preset], () => {
  clearTimeout(timer)
  if (visible.value && !stopped.value && !chosen.value) timer = window.setTimeout(next, 2200)
})

let seen: IntersectionObserver | undefined
let near: IntersectionObserver | undefined
onMounted(() => {
  const frame = root.value!.querySelector('.k-frame')!
  seen = new IntersectionObserver(([entry]) => (visible.value = entry!.isIntersecting), { threshold: 0.35 })
  seen.observe(frame)
  near = new IntersectionObserver(([entry]) => {
    if (!entry!.isIntersecting) return
    near!.disconnect()
    void import('./fonts')
  }, { rootMargin: '1200px' })
  near.observe(root.value!)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  seen?.disconnect()
  near?.disconnect()
})

const { copied, copy } = useCopy()
</script>
