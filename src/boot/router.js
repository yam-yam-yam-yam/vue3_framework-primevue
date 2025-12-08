import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'MainLayout',
    component: () => import('@/pages/MainLayout.vue'),
  },
  {
    path: '/auth',
    name: 'AuthLayout',
    component: () => import('@/pages/AuthLayout.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
