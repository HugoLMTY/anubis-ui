<!-- A small invented application. It never changes shape: only its colours, its corners and its words do, all in motion. -->
<template>
  <div class="k-app" aria-hidden="true">
    <header class="k-bar">
      <span class="k-logo"><Transition name="k-fade"><component :is="theme.icon" :key="theme.id" /></Transition></span>
      <b><Fade :text="tr(theme.who)" :font="font" /></b>
      <i class="k-tab k-tab--on" /><i class="k-tab" /><i class="k-tab" />
      <span class="k-dot" />
    </header>

    <div class="k-body">
      <section class="k-main">
        <h3><Fade :text="tr(theme.title)" :font="font" /></h3>
        <div class="k-tiles">
          <i class="k-art k-art--1" /><i class="k-art k-art--2" /><i class="k-art k-art--3" />
          <div class="k-chart"><i v-for="(h, i) in bars" :key="i" :class="{ on: i === 5 }" :style="{ transform: `scaleY(${h})` }" /></div>
        </div>
        <div class="k-foot"><span class="k-button"><Fade :text="tr(theme.action)" :font="font" /></span><span class="k-button k-button--quiet"><i /></span></div>
      </section>

      <aside class="k-win">
        <div class="k-win__bar"><i /><i /><i /></div>
        <p v-for="([what, value], i) in theme.rows" :key="i" :class="{ on: i === 1 }"><Fade :text="tr(what)" :font="font" /><b><Fade :text="word(value)" :font="font" /></b></p>
        <div class="k-meter"><i /></div>
        <div class="k-switches"><i class="on" /><i /><i class="on" /></div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { tr, type Text } from '../shell/i18n'
import Fade from './Fade.vue'
import { THEMES, type ThemePreset } from './themes'

const props = defineProps<{ theme: ThemePreset; font: string }>()

const word = (value: string | Text) => (typeof value === 'string' ? value : tr(value))
/** Heights that differ a little from one theme to the next, so that the bars move too. */
const bars = computed(() => {
  const shift = THEMES.indexOf(props.theme)
  return [0.42, 0.55, 0.48, 0.68, 0.6, 0.94, 0.76, 0.63].map((h, i) => (i === 5 ? h : +(h + 0.16 * Math.sin(shift * 1.9 + i * 1.3)).toFixed(2)))
})
</script>
