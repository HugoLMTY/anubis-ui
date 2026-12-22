<!-- The real engine, in the page: what is typed here goes through the same code as in an app. -->
<template>
  <section id="play" class="p-play" tabindex="-1">
    <h2>{{ say('Et si on l’arrondissait un peu ?', 'Maybe a bit rounder?') }}</h2>
    <p class="p-lead">{{ say(
      'Changez une classe et regardez. C’est le vrai moteur d’AnubisUI qui tourne ici, avec ses couleurs de départ.',
      'Change a class and look. This is the real AnubisUI engine, running here with its default colours.',
    ) }}</p>

    <div class="p-bench">
      <div class="p-bench__edit">
        <div class="p-seg" role="group" :aria-label="say('Objet', 'Object')">
          <button v-for="o in OBJECTS" :key="o.id" type="button" :aria-pressed="object.id === o.id" @click="pick(o)">{{ tr(o.name) }}</button>
        </div>

        <label class="p-field">
          <span>class="…"</span>
          <textarea v-model="text" rows="4" spellcheck="false" autocapitalize="off" autocomplete="off" />
        </label>

        <div v-for="g in CHIPS" :key="g.label.en" class="p-chips">
          <span>{{ tr(g.label) }}</span>
          <div role="group" :aria-label="tr(g.label)">
            <button v-for="c in g.classes" :key="c" type="button" :aria-pressed="names.includes(c)" @click="toggle(c)">{{ c }}</button>
          </div>
        </div>
      </div>

      <div class="p-bench__see">
        <component :is="'style'">{{ sheet }}</component>
        <div class="p-stage g-lines" :class="dark ? 'a-dark' : 'a-light'">
          <button v-if="object.id === 'button'" type="button" class="p-thing p-thing--button" :class="names">{{ say('Réserver', 'Book') }}</button>
          <article v-else-if="object.id === 'card'" class="p-thing p-thing--card" :class="names"><b>{{ say('Refuge du col', 'Pass hut') }}</b><br />{{ say('Douze lits, une soupe et la vue.', 'Twelve beds, a soup and the view.') }}</article>
          <span v-else class="p-thing p-thing--badge" :class="names">{{ say('Nouveau', 'New') }}</span>
          <button type="button" class="p-round" :aria-label="dark ? say('Voir en clair', 'See it in light') : say('Voir en sombre', 'See it in dark')" @click="dark = !dark">
            <Sun v-if="dark" :size="18" aria-hidden="true" /><Moon v-else :size="18" aria-hidden="true" />
          </button>
        </div>

        <div class="p-out" role="region" tabindex="0" :aria-label="say('CSS généré', 'Generated CSS')">
          <TransitionGroup name="p-line"><Rule v-for="r in known" :key="r.name" :rule="r.rule" /></TransitionGroup>
          <p v-if="!known.length" class="p-out__none">{{ say('Écrivez une classe, sa règle apparaîtra ici.', 'Write a class, its rule will show here.') }}</p>
        </div>
        <p class="p-unknown" role="status">{{ unknown.length ? say(`Sans règle dans AnubisUI : ${unknown.join(', ')}`, `No rule in AnubisUI: ${unknown.join(', ')}`) : '' }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import { run, scoped } from '../engine'
import { say, tr, type Text } from '../shell/i18n'
import { theme } from '../shell/prefs'
import Rule from '../shell/Rule.vue'

interface Thing { id: string; name: Text; classes: string }
const OBJECTS: Thing[] = [
  { id: 'button', name: { fr: 'Bouton', en: 'Button' }, classes: 'bg-primary-lower text-primary-highest rounded-lg size-lg weight-semi-bold smooth-slow hover:bg-primary-low hover:shadow-primary-widest' },
  { id: 'card', name: { fr: 'Carte', en: 'Card' }, classes: 'bg-neutral-lowest text-neutral-higher border-neutral-low-thinest rounded-xl size-lg shadow-neutral-lower' },
  { id: 'badge', name: { fr: 'Pastille', en: 'Badge' }, classes: 'bg-success-lower text-success-highest rounded-very size-md weight-bold inner-border-success-thiner' },
]
const CHIPS: { label: Text; classes: string[] }[] = [
  { label: { fr: 'Fond', en: 'Background' }, classes: ['bg-primary-lower', 'bg-success-lower', 'bg-warning-lower', 'bg-danger-lower', 'bg-primary-20'] },
  { label: { fr: 'Arrondis', en: 'Corners' }, classes: ['rounded-square', 'rounded-sm', 'rounded-lg', 'rounded-xl', 'rounded-very'] },
  { label: { fr: 'Contour', en: 'Border' }, classes: ['border-primary-thinest', 'border-danger-thin', 'inner-border-warning-thick'] },
  { label: { fr: 'Ombre', en: 'Shadow' }, classes: ['shadow-none', 'shadow-neutral-dense', 'shadow-primary-wide', 'shadow-danger-widest'] },
  { label: { fr: 'Texte', en: 'Text' }, classes: ['size-sm', 'size-2xl', 'size-4xl'] },
  { label: { fr: 'Mouvement', en: 'Motion' }, classes: ['smooth-slowest', 'delay-slower', 'ease-spring'] },
  { label: { fr: 'Curseur', en: 'Cursor' }, classes: ['cursor-grab', 'cursor-help', 'cursor-blocked'] },
  { label: { fr: 'Au survol', en: 'On hover' }, classes: ['hover:bg-danger-lower', 'hover:rounded-very', 'hover:shadow-accent-widest'] },
]

const object = shallowRef(OBJECTS[0]!)
const text = ref(object.value.classes)
const dark = ref(theme.value === 'dark')

const results = computed(() => run(text.value))
const names = computed(() => results.value.map((r) => r.name))
const known = computed(() => results.value.filter((r) => r.rule))
const unknown = computed(() => results.value.filter((r) => !r.rule).map((r) => r.name))
const sheet = computed(() => scoped(results.value, '.p-stage'))

function pick(thing: Thing) {
  object.value = thing
  text.value = thing.classes
}
/** Takes the place of the class that does the same thing: two backgrounds would fight. */
function toggle(name: string) {
  // An inner border is drawn as a shadow: the two share one place.
  const head = (c: string) => c.replace('inner-border', 'shadow').replace(/-.*$/, '')
  const on = names.value.includes(name)
  const kept = names.value.filter((c) => c !== name && head(c) !== head(name))
  text.value = [...kept, ...(on ? [] : [name])].join(' ')
}
watch(theme, (value) => (dark.value = value === 'dark'))
</script>
