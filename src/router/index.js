import { createRouter, createWebHistory } from 'vue-router'
import TokenView from '../views/TokenView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'token',
      component: TokenView,
    },
    {
      path: '/vehiculo',
      name: 'vehiculo',
      component: () => import('../views/Vehiculoview.vue'),
    },
  ],
})

export default router
