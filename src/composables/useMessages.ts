import { computed } from 'vue'
import useLang from '@/composables/useLang'
import en from '@/i18n/en'
import fr from '@/i18n/fr'
import type { Lang, Messages } from '@/types/i18n'

const MESSAGES: Record<Lang, Messages> = { fr, en }

/** Textes d'interface dans la langue de la page. */
const useMessages = () => {
  const lang = useLang()

  return computed(() => MESSAGES[lang.value])
}

export default useMessages
