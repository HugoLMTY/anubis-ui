<!-- Where the structure comes from: Etem UI, the design system AnubisUI follows. What is said of it is what its author says. -->
<template>
  <section class="p-origin">
    <div>
      <h2>{{ say('Et tout ça, ça vient d’où ?', 'And where does all this come from?') }}</h2>
      <p class="p-lead">{{ say(
        `AnubisUI doit sa structure principale à ${ETEM.name}, un design system construit dans Figma. Ses couleurs, ses tailles et ses thèmes y sont rangés pour qu’un composant passe de l’un à l’autre sans être redessiné, et c’est cette organisation qu’AnubisUI reprend dans vos classes.`,
        `AnubisUI owes its main structure to ${ETEM.name}, a design system built in Figma. Its colours, sizes and themes are arranged so that a component moves from one to the other without being redrawn, and that is the organisation AnubisUI brings to your classes.`,
      ) }}</p>
    </div>

    <article class="p-source g-dots g-fade-up">
      <p class="p-source__kind"><Component :size="18" aria-hidden="true" />{{ say('Design system pour Figma', 'Design system for Figma') }}</p>
      <h3>{{ ETEM.name }}</h3>
      <p>{{ say(
        'Chaque composant s’y règle sur cinq axes, par les variables et les variantes de Figma.',
        'Each of its components is set along five axes, through Figma’s variables and variants.',
      ) }}</p>
      <ul class="p-source__axes">
        <li v-for="a in AXES" :key="a.text.en"><component :is="a.icon" :size="18" aria-hidden="true" />{{ tr(a.text) }}</li>
      </ul>
      <a v-if="ETEM.href" class="p-cta" :href="ETEM.href" target="_blank" rel="noopener">{{ say(`Voir ${ETEM.name}`, `See ${ETEM.name}`) }}<ArrowUpRight :size="18" aria-hidden="true" /></a>
    </article>
  </section>
</template>

<script setup lang="ts">
import { ArrowUpRight, Component, MonitorSmartphone, Palette, Rows3, Scaling, SunMoon } from '@lucide/vue'
import { say, tr } from '../shell/i18n'
import { ETEM } from '../shell/origin'

const AXES = [
  { icon: Palette, text: { fr: 'Couleur', en: 'Colour' } },
  { icon: Scaling, text: { fr: 'Taille', en: 'Size' } },
  { icon: Rows3, text: { fr: 'Densité', en: 'Density' } },
  { icon: MonitorSmartphone, text: { fr: 'Appareil', en: 'Device' } },
  { icon: SunMoon, text: { fr: 'Thème', en: 'Theme' } },
]
</script>
