import { useRoute } from 'vue-router'
import useMessages from '@/composables/useMessages'
import useToast from '@/composables/useToast'

/** Copie l'adresse de la page, sans paramètres ; à appeler depuis un geste. */
const useShareLink = () => {
  const route = useRoute()
  const t = useMessages()
  const toast = useToast()

  return async (copied: string) => {
    try {
      await navigator.clipboard.writeText(location.origin + route.path)
      toast(copied)
    } catch {
      toast(t.value.copyFailed)
    }
  }
}

export default useShareLink
