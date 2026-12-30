<template>
  <button type="button" class="p-round" :aria-label="say('Copier', 'Copy')" @click="copy(text)">
    <Check v-if="copied" :size="18" aria-hidden="true" /><Copy v-else :size="18" aria-hidden="true" />
    <span class="s-sr" role="status">{{ copied ? say('Copié', 'Copied') : '' }}</span>
  </button>
</template>

<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { say } from './i18n'
import { useCopy } from './motion'

defineProps<{ text: string }>()
const { copied, copy } = useCopy()
</script>
