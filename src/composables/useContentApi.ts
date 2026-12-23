import { inject } from 'vue'
import { CONTENT_API_KEY } from '@/types/content'

const useContentApi = () => {
  const api = inject(CONTENT_API_KEY)
  if (!api) throw new Error('ContentApi absente : voir createApp')
  return api
}

export default useContentApi
