import { computed } from 'vue'
import { useRoute } from 'vue-router'

/** Langue de la page, fixée par l'URL. */
const useLang = () => {
  const route = useRoute()

  return computed(() => route.meta.lang)
}

export default useLang
