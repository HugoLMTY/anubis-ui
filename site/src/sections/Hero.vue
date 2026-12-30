<!-- A class is typed, its rule appears, the card takes it. Every rule comes from the real engine. -->
<template>
  <section ref="root" class="p-hero g-dots g-fade-down">
    <div class="p-hero__text">
      <h1><span>{{ say('Encore un fichier', 'Yet another') }}</span> <span>{{ say('CSS à ouvrir ?', 'CSS file to open?') }}</span></h1>
      <p>{{ say(
        'AnubisUI lit vos composants et écrit le CSS de leurs classes à votre place. Vos couleurs tiennent dans un fichier, en clair et en sombre.',
        'AnubisUI reads your components and writes the CSS of their classes for you. Your colours live in one file, light and dark.',
      ) }}</p>
      <div class="p-actions">
        <a class="p-cta" href="#play" @click.prevent="$emit('go', 'play')">{{ say('Essayer dans la page', 'Try it here') }}</a>
        <a class="p-cta p-cta--quiet" href="#start" @click.prevent="$emit('go', 'start')">{{ say('L’installer', 'Install it') }}</a>
      </div>
    </div>

    <div class="p-show" aria-hidden="true">
      <div class="p-code">
        <p class="p-code__file">Card.vue</p>
        <p class="p-code__html">&lt;article class="<span v-for="(c, i) in TYPED" :key="c" :class="{ in: i < shown }">{{ `${c} ` }}</span><i class="p-caret" />"&gt;</p>
        <p class="p-code__file">_anubis.scss</p>
        <div class="p-code__css"><Rule v-for="(r, i) in RESULTS" :key="r.name" :rule="r.rule" :class="{ in: i < shown }" /></div>
      </div>

      <div class="p-room" :class="dark ? 'a-dark' : 'a-light'">
        <component :is="'style'">{{ SHEET }}</component>
        <div class="p-card" :class="TYPED.slice(0, shown)">
          <Mountain :size="54" :stroke-width="1.5" />
          <b>{{ say('Refuge du col', 'Pass hut') }}</b>
          <span>{{ say('Ouvert ce soir', 'Open tonight') }}</span>
        </div>
        <span class="p-room__mode"><component :is="dark ? Moon : Sun" :size="16" />body--{{ dark ? 'dark' : 'light' }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Moon, Mountain, Sun } from '@lucide/vue'
import { run, scoped } from '../engine'
import { say } from '../shell/i18n'
import { useSteps } from '../shell/motion'
import Rule from '../shell/Rule.vue'

defineEmits<{ go: [id: string] }>()

const TYPED = ['bg-primary-lower', 'text-primary-highest', 'rounded-xl', 'border-primary-thiner', 'size-2xl', 'shadow-primary-widest']
const RESULTS = run(TYPED.join(' '))
const SHEET = scoped(RESULTS, '.p-room')

// One step per class, then a pause, then the same card in the dark.
const root = ref<HTMLElement>()
const LAST = TYPED.length
const { step } = useSteps(root, LAST + 3, LAST, (s) => (s === 0 ? 700 : s < LAST ? 950 : s === LAST ? 1900 : s === LAST + 1 ? 2600 : 1400))
const shown = computed(() => Math.min(step.value, LAST))
const dark = computed(() => step.value === LAST + 1)
</script>
