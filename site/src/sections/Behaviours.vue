<!-- Classes that set how a thing behaves. `smooth` and `position` come with Anubis; the others are declared in `anubis.config.json`. -->
<template>
  <section ref="root" class="p-families">
    <h2>{{ say('Il manque un petit rebond', 'It’s missing a little bounce') }}</h2>
    <p class="p-lead">{{ say(
      'Le rythme d’une animation, le curseur, ce qui défile ou se superpose : une classe règle aussi le comportement.',
      'The pace of an animation, the cursor, what scrolls or sits on top: a class sets the behaviour too.',
    ) }}</p>

    <div class="p-grid">
      <article class="p-cell p-cell--wide">
        <div class="p-row"><div class="p-lanes" aria-hidden="true">
          <div class="p-lane"><code>smooth-quickest</code><span><i class="bg-primary smooth-quickest" :class="{ on }" /></span></div>
          <div class="p-lane"><code>smooth-slow</code><span><i class="bg-primary smooth-slow" :class="{ on }" /></span></div>
          <div class="p-lane"><code>smooth-slowest</code><span><i class="bg-primary smooth-slowest" :class="{ on }" /></span></div>
        </div></div>
        <h3>{{ say('La durée', 'How long') }}</h3><code>smooth-quickest … smooth-slowest</code>
      </article>
      <article class="p-cell p-cell--wide">
        <div class="p-row"><div class="p-lanes" aria-hidden="true">
          <div class="p-lane"><code>ease-in</code><span><i class="bg-chart-2 smooth-slowest ease-in" :class="{ on }" /></span></div>
          <div class="p-lane"><code>ease-in-out</code><span><i class="bg-chart-2 smooth-slowest ease-in-out" :class="{ on }" /></span></div>
          <div class="p-lane"><code>ease-spring</code><span><i class="bg-chart-2 smooth-slowest ease-spring" :class="{ on }" /></span></div>
        </div></div>
        <h3>{{ say('L’élan', 'The pace') }}</h3><code>ease-in, ease-in-out, ease-spring</code>
      </article>
      <article class="p-cell p-cell--wide">
        <div class="p-row p-row--cursors">
          <span class="cursor"><Pointer :size="26" aria-hidden="true" />cursor</span>
          <span class="cursor-grab"><Grab :size="26" aria-hidden="true" />grab</span>
          <span class="cursor-help"><CircleQuestionMark :size="26" aria-hidden="true" />help</span>
          <span class="cursor-zoom"><ZoomIn :size="26" aria-hidden="true" />zoom</span>
          <span class="cursor-blocked"><Ban :size="26" aria-hidden="true" />blocked</span>
        </div>
        <h3>{{ say('Le curseur', 'The cursor') }}</h3><code>cursor, cursor-grab … cursor-blocked</code>
      </article>
      <article class="p-cell p-cell--wide">
        <div class="p-row p-row--bars" aria-hidden="true">
          <i class="bg-chart-3 smooth-slowest" :class="{ on }" /><i class="bg-chart-3 smooth-slowest delay" :class="{ on }" /><i class="bg-chart-3 smooth-slowest delay-slow" :class="{ on }" /><i class="bg-chart-3 smooth-slowest delay-slower" :class="{ on }" /><i class="bg-chart-3 smooth-slowest delay-slowest" :class="{ on }" />
        </div>
        <h3>{{ say('L’attente', 'The wait') }}</h3><code>delay, delay-slow … delay-slowest</code>
      </article>
      <article class="p-cell p-cell--wide">
        <div class="p-row p-row--scroll">
          <div><p class="overflow-hidden">{{ LONG }}</p><span>hidden</span></div>
          <div><p ref="scroller" class="overflow-scroll" tabindex="0">{{ LONG }}</p><span>scroll</span></div>
        </div>
        <h3>{{ say('Ce qui dépasse', 'What sticks out') }}</h3><code>overflow-hidden, overflow-scroll</code>
      </article>
      <article class="p-cell p-cell--wide">
        <div class="p-row p-row--position">
          <div class="position-relative bg-muted rounded-lg"><b class="bg-chart-2 rounded-very" />relative</div>
          <div class="position-relative bg-muted rounded-lg"><b class="position-absolute bg-chart-2 rounded-very" />absolute</div>
        </div>
        <h3>{{ say('La place', 'The place') }}</h3><code>position-relative, position-absolute</code>
      </article>
    </div>

    <div class="p-own">
      <div>
        <h3>{{ say('Ajoutez les vôtres.', 'Add your own.') }}</h3>
        <p>{{ say(
          'smooth et position sont fournis avec AnubisUI. Les autres classes de cette partie sont déclarées dans la configuration de la page, comme ici. Votre liste remplace celle de départ :',
          'smooth and position come with AnubisUI. The other classes of this part are declared in the configuration of this page, like here. Your list takes the place of the default one:',
        ) }} <a href="https://github.com/HugoLMTY/anubis-ui/blob/main/src/config/utilities.config.json" target="_blank" rel="noopener">{{ say('copiez-la d’abord', 'copy it first') }}</a>.</p>
      </div>
      <div class="p-snippet"><pre tabindex="0"><code>{{ SNIPPET }}</code></pre><CopyButton :text="SNIPPET" /></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Ban, CircleQuestionMark, Grab, Pointer, ZoomIn } from '@lucide/vue'
import CopyButton from '../shell/CopyButton.vue'
import { say } from '../shell/i18n'
import { useSteps } from '../shell/motion'

// Back and forth, with time to see the slowest one arrive.
const root = ref<HTMLElement>()
const { step } = useSteps(root, 2, 1, () => 1700)
const on = computed(() => step.value === 1)

// The second text scrolls by itself, unless someone is reading it.
const scroller = ref<HTMLElement>()
watch(on, (down) => {
  const box = scroller.value!
  if (!box.matches(':hover, :focus')) box.scrollTo({ top: down ? box.scrollHeight : 0, behavior: 'smooth' })
})

const LONG = computed(() => say(
  'Départ au lever du jour, pause au lac, puis la crête jusqu’au refuge. Prévoir de l’eau et une veste.',
  'Leave at dawn, a break by the lake, then the ridge up to the hut. Bring water and a jacket.',
))

const SNIPPET = `// anubis.config.json, "utilities"
{
  "prefix": "cursor",
  "declaration": "cursor: \${value}",
  "variations": {
    "default": "pointer",
    "grab": "grab",
    "blocked": "not-allowed"
  }
}`
</script>
