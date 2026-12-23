import useToast from '@/composables/useToast'

/** Copie un texte et le confirme ; à appeler depuis un geste. */
const useCopy = () => {
  const toast = useToast()

  return async (text: string, copied: string, failed: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast(copied)
    } catch {
      toast(failed)
    }
  }
}

export default useCopy
