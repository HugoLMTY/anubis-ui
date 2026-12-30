<!-- One line of generated CSS, with its class name, its property and its value told apart. -->
<template>
  <code class="p-rule"><span class="p-rule__name">{{ parts.name }}</span> { <template v-for="(d, i) in parts.list" :key="i"><span class="p-rule__key">{{ d[0] }}</span>: {{ d[1] }}; </template>}</code>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ rule: string }>()

const parts = computed(() => {
  const open = props.rule.indexOf(' { ')
  const list = props.rule.slice(open + 3, -2).split(';').map((d) => d.trim()).filter(Boolean)
  return { name: props.rule.slice(0, open), list: list.map((d) => [d.slice(0, d.indexOf(':')), d.slice(d.indexOf(':') + 1).trim()] as const) }
})
</script>
