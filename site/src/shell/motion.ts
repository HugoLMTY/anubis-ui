import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
/** The visitor asked for no motion. */
export const still = ref(reduced.matches)
reduced.addEventListener('change', () => (still.value = reduced.matches))

/** One switch for everything that moves by itself. */
export const paused = ref(false)
export const stopped = computed(() => still.value || paused.value)

/** Counts from 0 to `count - 1` in a loop while `root` is on screen. Shows `rest` when nothing may move. */
export function useSteps(root: Ref<HTMLElement | undefined>, count: number, rest: number, wait: (step: number) => number) {
  const step = ref(still.value ? rest : 0)
  const visible = ref(false)
  let timer = 0
  let observer: IntersectionObserver | undefined
  watch([step, visible, stopped], () => {
    clearTimeout(timer)
    if (visible.value && !stopped.value) timer = window.setTimeout(() => (step.value = (step.value + 1) % count), wait(step.value))
  })
  watch(still, (value) => value && (step.value = rest))
  onMounted(() => {
    observer = new IntersectionObserver(([entry]) => (visible.value = entry!.isIntersecting), { threshold: 0.25 })
    observer.observe(root.value!)
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    clearTimeout(timer)
  })
  return { step, visible }
}

/** Copies, then says so for a moment. */
export function useCopy() {
  const copied = ref(false)
  let timer = 0
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return // The browser refused: the button keeps its first label.
    }
    copied.value = true
    clearTimeout(timer)
    timer = window.setTimeout(() => (copied.value = false), 2200)
  }
  onBeforeUnmount(() => clearTimeout(timer))
  return { copied, copy }
}
