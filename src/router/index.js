import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import InboxView from '@/views/InboxView.vue'
import OrderForm from '@/components/OrderForm.vue'
import OrderingView from '@/views/OrderingView.vue'
import OrdersView from '@/views/OrdersView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { requiresAuth: false }
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true }
    },
    {
      path: '/inbox',
      name: 'inbox',
      component: InboxView,
      meta: { requiresAuth: true }
    },
    {
      path: '/orders',
      name: 'orders',
      component: OrderingView,
      meta: { requiresAuth: true }
    },
    {
      path: '/list-orders',
      name: 'list-orders',
      component: OrdersView,
      meta: { requiresAuth: true }
    }
  ],
})

// Navegación Guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('accessToken')

  if (to.meta.requiresAuth && !token) {
    // Si la ruta requiere autenticación y no hay token, redirigir al login
    next('/login')
  } else if (to.path === '/login' && token) {
    // Si ya está autenticado y trata de ir al login, redirigir al home
    next('/home')
  } else {
    next()
  }
})

export default router
