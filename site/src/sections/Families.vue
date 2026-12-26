<!-- What a class can set. The samples use the classes for real: the plugin finds them in this file. -->
<template>
  <section class="p-families">
    <h2>{{ say('C’était quoi déjà, ce 12px ?', 'What was that 12px again?') }}</h2>
    <p class="p-lead">{{ say('Ces exemples sont écrits avec les classes que vous voyez.', 'These samples are written with the very classes you see.') }}</p>

    <div class="p-grid">
      <article class="p-cell p-cell--wide">
        <div class="p-row p-row--fill"><i class="bg-primary-20" /><i class="bg-primary-40" /><i class="bg-primary-60" /><i class="bg-primary-80" /><i class="bg-primary" /></div>
        <h3>{{ say('Fond et opacité', 'Background and opacity') }}</h3><code>bg-primary-20 … bg-primary</code>
      </article>
      <article class="p-cell">
        <div class="p-row"><i class="bg-primary rounded-square" /><i class="bg-primary rounded-md" /><i class="bg-primary rounded-xl" /><i class="bg-primary rounded-full" /></div>
        <h3>{{ say('Arrondis', 'Corners') }}</h3><code>rounded-square … rounded-full</code>
      </article>
      <article class="p-cell">
        <div class="p-row p-row--text"><span class="size-md">Aa</span><span class="size-2xl">Aa</span><span class="size-5xl">Aa</span></div>
        <h3>{{ say('Taille du texte', 'Text size') }}</h3><code>size-md, size-2xl, size-5xl</code>
      </article>
      <article class="p-cell">
        <div class="p-row p-row--text"><span class="size-4xl weight-thin">Aa</span><span class="size-4xl weight-medium">Aa</span><span class="size-4xl weight-bold">Aa</span></div>
        <h3>{{ say('Graisse', 'Weight') }}</h3><code>weight-thin … weight-bold</code>
      </article>
      <article class="p-cell">
        <div class="p-row"><i class="border-primary-thinest rounded-lg" /><i class="border-primary-thin rounded-lg" /><i class="border-primary-thicker rounded-lg" /></div>
        <h3>{{ say('Contour', 'Border') }}</h3><code>border-primary-thin</code>
      </article>
      <article class="p-cell">
        <div class="p-row"><i class="inner-border-primary-thinest rounded-lg" /><i class="inner-border-primary rounded-lg" /><i class="inner-border-primary-thickest rounded-lg" /></div>
        <h3>{{ say('Contour intérieur', 'Inner border') }}</h3><code>inner-border-primary</code>
      </article>
      <article class="p-cell">
        <div class="p-row"><i class="bg-card rounded-lg shadow-primary-densest" /><i class="bg-card rounded-lg shadow-primary" /><i class="bg-card rounded-lg shadow-primary-widest" /></div>
        <h3>{{ say('Ombre colorée', 'Coloured shadow') }}</h3><code>shadow-primary-widest</code>
      </article>
      <article class="p-cell">
        <div class="p-row p-row--blur"><i class="bg-chart-2" /><i class="bg-chart-3" /><b class="blur bg-card-40 rounded-lg" /></div>
        <h3>{{ say('Flou', 'Blur') }}</h3><code>blur bg-card-40</code>
      </article>
      <article class="p-cell">
        <div class="p-row p-row--text"><span class="size-2xl text-underline">Aa</span><span class="size-2xl text-primary">Aa</span><span class="size-2xl text-muted-foreground">Aa</span></div>
        <h3>{{ say('Texte', 'Text') }}</h3><code>text-underline, text-primary</code>
      </article>
      <article class="p-cell p-cell--wide p-cell--hover">
        <div class="p-row"><button type="button" class="bg-muted text-foreground rounded-lg smooth-slower hover:bg-primary hover:text-primary-foreground hover:shadow-primary-widest">{{ say('Passez dessus', 'Hover me') }}</button></div>
        <h3>{{ say('Au survol, en douceur', 'On hover, smoothly') }}</h3><code>smooth-slower hover:bg-primary</code>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import { say } from '../shell/i18n'
</script>
