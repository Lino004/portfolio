import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import useContentApi from '@/composables/useContentApi'
import useLang from '@/composables/useLang'
import { cvOptions } from '@/queries/content'
import { cvProfile } from '@/router/pages'

/** CV du profil présent dans l'adresse. */
const useCv = () => {
  const route = useRoute()
  const lang = useLang()
  const api = useContentApi()

  return useQuery(computed(() => cvOptions(api, lang.value, cvProfile(route.params))))
}

export default useCv
