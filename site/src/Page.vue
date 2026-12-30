<template>
  <div class="p-page">
    <header class="p-top">
      <span class="p-brand"><Mark />AnubisUI</span>
      <div class="p-langs" role="group" :aria-label="say('Langue', 'Language')">
        <button v-for="l in LOCALES" :key="l" type="button" :aria-pressed="locale === l" :lang="l" @click="setLocale(l)">{{ l.toUpperCase() }}</button>
      </div>
    </header>

    <main>
      <Hero @go="go" />
      <Playground />
      <Levels />
      <Themes />
      <Families />
      <Behaviours />
      <Origin />
      <Start />

      <section class="p-end g-dots g-fade-up">
        <h2>{{ say('Et vous, quelle couleur ?', 'So, which colour?') }}</h2>
        <div class="p-actions">
          <a class="p-cta" href="https://github.com/HugoLMTY/anubis-ui" target="_blank" rel="noopener">GitHub</a>
          <a class="p-cta p-cta--quiet" href="https://www.npmjs.com/package/anubis-ui" target="_blank" rel="noopener">npm</a>
        </div>
        <p>{{ say('Sous licence MIT, avec le soutien d’', 'MIT licence, with the support of ') }}<a href="https://improba.fr/" target="_blank" rel="noopener">Improba</a>.
          {{ say('Sa structure principale vient d’', 'Its main structure comes from ') }}<a :href="ETEM.href" target="_blank" rel="noopener">{{ ETEM.name }}</a>{{ say(', le design system d’', ', the design system of ') }}<a :href="ETEM.studio.href" target="_blank" rel="noopener">{{ ETEM.studio.name }}</a>.
          {{ say('AnubisUI donne leurs couleurs aux composants', 'AnubisUI gives their colours to the components of') }} <a href="https://hugolmty.github.io/mastok/" target="_blank" rel="noopener">mastok</a>{{ say(', à voir en mouvement sur la page de', ', to see in motion on the page of') }} <a href="https://hugolmty.github.io/gesture-os/" target="_blank" rel="noopener">GestureOS</a>.</p>
      </section>
    </main>

    <div class="p-tools">
      <button type="button" class="p-round" :aria-label="pageMode === 'dark' ? say('Passer au thème clair', 'Switch to the light theme') : say('Passer au thème sombre', 'Switch to the dark theme')" @click="toggleMode">
        <Sun v-if="pageMode === 'dark'" :size="18" aria-hidden="true" /><Moon v-else :size="18" aria-hidden="true" />
      </button>
      <button v-if="!still" type="button" class="p-round" :aria-label="paused ? say('Lancer les animations', 'Play the animations') : say('Mettre les animations en pause', 'Pause the animations')" @click="paused = !paused">
        <Play v-if="paused" :size="18" aria-hidden="true" /><Pause v-else :size="18" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { Moon, Pause, Play, Sun } from '@lucide/vue'
import { say } from './shell/i18n'
import { paused, still } from './shell/motion'
import { ETEM } from './shell/origin'
import { locale, setLocale, setTheme, theme } from './shell/prefs'
import Mark from './shell/Mark.vue'
import Behaviours from './sections/Behaviours.vue'
import Families from './sections/Families.vue'
import Hero from './sections/Hero.vue'
import Levels from './sections/Levels.vue'
import Origin from './sections/Origin.vue'
import Playground from './sections/Playground.vue'
import Start from './sections/Start.vue'
import Themes from './themes/Themes.vue'
import { chosen, custom, setMode, style } from './themes/state'

const LOCALES = ['fr', 'en'] as const

// The page's own colours come from Anubis (`anubis.config.json`). A theme chosen in the gallery is laid over them.
const pageMode = computed(() => (chosen.value ? custom.mode : theme.value))
function toggleMode() {
  const value = pageMode.value === 'dark' ? 'light' : 'dark'
  setTheme(value)
  setMode(value)
}
watch(pageMode, (mode) => {
  document.body.classList.toggle('body--light', mode === 'light')
  document.body.classList.toggle('body--dark', mode === 'dark')
}, { immediate: true })

const laid = new Set<string>()
watch([chosen, style], () => {
  const body = document.body.style
  if (!chosen.value) {
    for (const name of laid) body.removeProperty(name)
    laid.clear()
    return
  }
  // The opacities Anubis writes for each colour follow the theme too.
  const faded = ['primary', 'card'].flatMap((name) => [20, 40, 60, 80].map((n) => [`--${name}-${n}`, `color-mix(in srgb, var(--${name}) ${n}%, transparent)`] as const))
  for (const [name, value] of [...Object.entries(style.value), ...faded]) {
    if (!name.startsWith('--')) continue
    body.setProperty(name, value)
    laid.add(name)
  }
})

function go(id: string) {
  const target = document.getElementById(id)
  target?.scrollIntoView({ behavior: still.value ? 'instant' : 'smooth' })
  target?.focus({ preventScroll: true })
}
</script>
