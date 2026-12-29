import { computed } from 'vue'
import useLang from '@/composables/useLang'
import MESSAGES from '@/i18n'

/** Textes d'interface dans la langue de la page. */
const useMessages = () => {
  const lang = useLang()

  return computed(() => MESSAGES[lang.value])
}

export default useMessages
