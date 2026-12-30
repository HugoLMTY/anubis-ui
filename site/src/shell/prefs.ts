import { ref, watch } from 'vue'

export type Locale = 'fr' | 'en'
export type Theme = 'light' | 'dark'

// Storage can be refused (private window, blocked site data): the choice then lasts the visit.
function read<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const value = localStorage.getItem(`anubis-site.${key}`) as T | null
    return value && allowed.includes(value) ? value : null
  } catch {
    return null
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(`anubis-site.${key}`, value)
  } catch {
    /* kept in memory only */
  }
}

export const locale = ref<Locale>(read('locale', ['en', 'fr']) ?? (navigator.language.startsWith('fr') ? 'fr' : 'en'))
export const theme = ref<Theme>(read('theme', ['light', 'dark']) ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))

watch(locale, (value) => (document.documentElement.lang = value), { immediate: true })

// Only an explicit choice is stored: until then the browser's settings keep ruling.
export function setLocale(value: Locale) {
  locale.value = value
  save('locale', value)
}
export function setTheme(value: Theme) {
  theme.value = value
  save('theme', value)
}
