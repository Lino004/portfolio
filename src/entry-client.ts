import { createWebHistory } from 'vue-router'
import createApp from '@/main'

const { app, router } = createApp(createWebHistory(import.meta.env.BASE_URL))

await router.isReady()
app.mount('#app')
