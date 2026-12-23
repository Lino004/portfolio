import { createRouter, type RouterHistory } from 'vue-router'

const createAppRouter = (history: RouterHistory) => {
  return createRouter({
    history,
    routes: [
      {
        path: '/',
        name: 'Home',
        component: () => import('@/views/ViewHome.vue'),
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('@/views/ViewNotFound.vue'),
        meta: { status: 404 },
      },
    ],
    scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 },
  })
}

export default createAppRouter
