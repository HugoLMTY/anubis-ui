<template>
  <section id="start" class="p-start" tabindex="-1">
    <h2>{{ say('Trois étapes pour commencer.', 'Three steps to start.') }}</h2>
    <p class="p-lead">{{ say('AnubisUI est un plugin Vite. Il va avec Vue, et il sait aussi régler les variables de Quasar.', 'AnubisUI is a Vite plugin. It goes with Vue, and can also set Quasar’s variables.') }}</p>

    <ol class="p-steps">
      <li v-for="(s, i) in STEPS" :key="i">
        <h3>{{ tr(s.title) }}</h3>
        <div class="p-snippet"><pre tabindex="0"><code>{{ s.code }}</code></pre><CopyButton :text="s.code" /></div>
      </li>
    </ol>

    <ul class="p-notes-list">
      <li v-for="(n, i) in NOTES" :key="i"><b>{{ tr(n.title) }}</b> {{ tr(n.text) }}</li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import CopyButton from '../shell/CopyButton.vue'
import { say, tr } from '../shell/i18n'

const STEPS = [
  { title: { fr: 'Installer', en: 'Install' }, code: 'npm install -D anubis-ui sass' },
  {
    title: { fr: 'Brancher le plugin', en: 'Plug it in' },
    code: `// vite.config.js
import anubis from 'anubis-ui'
import vue from '@vitejs/plugin-vue'

export default {
  plugins: [anubis.plugin, vue()],
}`,
  },
  {
    title: { fr: 'Charger le CSS, choisir le mode', en: 'Load the CSS, choose the mode' },
    code: `// src/main.js
import './css/_anubis.scss'

document.body.classList.add('body--light') // body--dark`,
  },
]

const NOTES = [
  { title: { fr: 'Ce qui est généré.', en: 'What gets generated.' }, text: { fr: 'Les règles de fond et de texte existent pour chaque couleur ; les autres, seulement si vous écrivez la classe.', en: 'Background and text rules exist for every colour; the others only when you write the class.' } },
  { title: { fr: 'Écrivez les classes en entier.', en: 'Write class names in full.' }, text: { fr: 'Un nom assemblé par du code n’est pas vu : ajoutez-le à la liste « force ».', en: 'A name put together by code is not seen: add it to the “force” list.' } },
  { title: { fr: 'Partez d’une base.', en: 'Start from a preset.' }, text: { fr: '« extends: shadcn » donne les noms de couleurs de shadcn. Vous ne changez que les vôtres.', en: '“extends: shadcn” brings shadcn’s colour names. You only change yours.' } },
]
</script>
