<!-- A text that melts into the next one, in place. The one that leaves keeps its own font until it is gone. -->
<template>
  <span class="k-fade"><Transition name="k-fade"><span :key="`${text}|${font}`" :style="{ fontFamily: font }">{{ text }}</span></Transition></span>
</template>

<script setup lang="ts">
defineProps<{ text: string; font: string }>()
</script>
