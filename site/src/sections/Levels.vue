<!-- The default colours: six families, seven levels, and the same classes on both sides of the line. -->
<template>
  <section class="p-levels">
    <h2>{{ say('Et le soir, on y voit encore ?', 'Still readable at night?') }}</h2>
    <p class="p-lead">{{ say(
      'Chaque couleur va du plus discret au plus fort. En sombre, l’échelle se retourne : le texte reste lisible sans changer une seule classe.',
      'Each colour goes from the quietest to the strongest. In the dark the scale turns over: text stays readable without changing a single class.',
    ) }}</p>

    <div ref="root" class="p-split" :class="{ 'p-split--sway': held === undefined, 'p-split--hold': stopped }" :style="held === undefined ? undefined : { '--split': `${held}%` }">
      <div v-for="mode in MODES" :key="mode" class="p-side" :class="`a-${mode} p-side--${mode}`" :aria-hidden="mode === 'dark'">
        <div class="p-notes">
          <p v-for="n in NOTES" :key="n.family" :style="{ background: `var(--${n.family}-lower)`, color: `var(--${n.family}-highest)` }"><component :is="n.icon" :size="20" aria-hidden="true" />{{ tr(n.text) }}</p>
        </div>
        <div v-for="family in FAMILIES" :key="family" class="p-scale">
          <code>{{ family }}</code>
          <i v-for="level in LEVELS" :key="level" :style="{ background: `var(--${family}-${level})` }" />
        </div>
        <div class="p-scale p-scale--names"><code /><span v-for="level in LEVELS" :key="level">{{ level }}</span></div>
      </div>
      <span class="p-split__line" aria-hidden="true"><MoveHorizontal :size="20" /></span>
      <input type="range" min="0" max="100" :value="held ?? 50" :aria-label="say('Part du mode clair', 'Share of the light mode')" @input="held = +($event.target as HTMLInputElement).value" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CircleCheck, MoveHorizontal, OctagonAlert, TriangleAlert } from '@lucide/vue'
import { FAMILIES, LEVELS } from '../engine'
import { say, tr } from '../shell/i18n'
import { stopped } from '../shell/motion'

const MODES = ['light', 'dark'] as const
const NOTES = [
  { family: 'success', icon: CircleCheck, text: { fr: 'C’est enregistré', en: 'Saved' } },
  { family: 'warning', icon: TriangleAlert, text: { fr: 'Plus que deux places', en: 'Two seats left' } },
  { family: 'danger', icon: OctagonAlert, text: { fr: 'Paiement refusé', en: 'Payment refused' } },
]
/** Where the visitor left the line. Until then it sways by itself. */
const held = ref<number>()
</script>
