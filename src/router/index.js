import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/products',
      name: 'products',
      // route level code-splitting
      // this generates a separate chunk (Products.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ProductsView.vue'),
    },
    {
      path: '/advantages',
      name: 'advantages',
      // route level code-splitting
      // this generates a separate chunk (Advantages.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AdvantagesView.vue'),
    },
    {
      path: '/applications',
      name: 'applications',
      // route level code-splitting
      // this generates a separate chunk (Applications.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ApplicationsView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      // route level code-splitting
      // this generates a separate chunk (Contact.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/product/:id',
      name: 'product',
      // route level code-splitting
      // this generates a separate chunk (ProductDetail.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ProductDetailView.vue'),
    },
  ],
})

export default router
