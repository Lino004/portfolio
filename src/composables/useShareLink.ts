import { useRoute } from 'vue-router'
import useCopy from '@/composables/useCopy'
import useMessages from '@/composables/useMessages'

/** Copie l'adresse de la page, sans paramètres ; à appeler depuis un geste. */
const useShareLink = () => {
  const route = useRoute()
  const t = useMessages()
  const copy = useCopy()

  return (copied: string) => copy(location.origin + route.path, copied, t.value.copyFailed)
}

export default useShareLink
