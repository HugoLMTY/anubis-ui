import { computed } from 'vue'
import { locale } from './prefs'

export interface Text { en: string; fr: string }

export const fr = computed(() => locale.value === 'fr')
export const tr = (text: Text) => text[locale.value]
/** The text in the language of the page: `say('Bonjour', 'Hello')`. */
export const say = (french: string, english: string) => (fr.value ? french : english)
