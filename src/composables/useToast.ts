import { inject } from 'vue'
import { TOAST_KEY } from '@/types/ui'

const useToast = () => {
  const toast = inject(TOAST_KEY)

  return (message: string) => {
    if (toast) toast.value = { id: (toast.value?.id ?? 0) + 1, message }
  }
}

export default useToast
