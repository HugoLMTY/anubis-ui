<!-- Where the structure comes from: Etëm UI, the design system of Etëm Design. What is said of it is what its own page says. -->
<template>
  <section class="p-origin">
    <div>
      <h2>{{ say('Et tout ça, ça vient d’où ?', 'And where does all this come from?') }}</h2>
      <p class="p-lead">{{ say('AnubisUI doit sa structure principale à ', 'AnubisUI owes its main structure to ') }}<a :href="ETEM.href" target="_blank" rel="noopener">{{ ETEM.name }}</a>{{ say(', le design system d’', ', the design system of ') }}<a :href="ETEM.studio.href" target="_blank" rel="noopener">{{ ETEM.studio.name }}</a>{{ say(
        '. Il change d’habillage d’un client à l’autre sans toucher à la structure de ses composants, et c’est cette organisation qu’AnubisUI reprend dans vos classes.',
        '. It changes its look from one client to the next without touching the structure of its components, and that is the organisation AnubisUI brings to your classes.',
      ) }}</p>
    </div>

    <article class="p-source g-dots g-fade-up">
      <p class="p-source__kind"><Component :size="18" aria-hidden="true" /><span>{{ say('Le design system d’', 'The design system of ') }}<a :href="ETEM.studio.href" target="_blank" rel="noopener">{{ ETEM.studio.name }}</a></span></p>
      <h3>{{ ETEM.name }}</h3>
      <p>{{ say(
        'Un design system Figma pensé pour plusieurs clients, construit sur Tailwind CSS et shadcn/ui. Ses variables s’empilent en cinq couches, de la valeur brute jusqu’à l’identité de chaque client.',
        'A Figma design system made for several clients, built on Tailwind CSS and shadcn/ui. Its variables stack in five layers, from the raw value up to each client’s identity.',
      ) }}</p>
      <ol class="p-source__axes" :aria-label="say('Les cinq couches de variables', 'The five layers of variables')">
        <li v-for="l in LAYERS" :key="l.name"><component :is="l.icon" :size="18" aria-hidden="true" />{{ l.name }}</li>
      </ol>
      <div class="p-actions">
        <a class="p-cta" :href="ETEM.href" target="_blank" rel="noopener">{{ say(`Découvrir ${ETEM.name}`, `Discover ${ETEM.name}`) }}<ArrowUpRight :size="18" aria-hidden="true" /></a>
        <a class="p-cta p-cta--quiet" :href="ETEM.studio.href" target="_blank" rel="noopener">{{ say(`Le site d’${ETEM.studio.name}`, `${ETEM.studio.name}’s site`) }}<ArrowUpRight :size="18" aria-hidden="true" /></a>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRight, Atom, Component, MonitorSmartphone, Palette, SunMoon, Tag } from '@lucide/vue'
import { say } from '../shell/i18n'
import { ETEM } from '../shell/origin'

// The names of its Figma variable collections, in their order: they are not translated.
const LAYERS = [
  { icon: Atom, name: 'Primitives' },
  { icon: SunMoon, name: 'Mode' },
  { icon: Palette, name: 'Theme' },
  { icon: MonitorSmartphone, name: 'Device' },
  { icon: Tag, name: 'Brand' },
]
</script>
