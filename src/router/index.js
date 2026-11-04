import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'overview',
    component: () => import('@/views/Dashboard.vue'),
    meta: { title: 'Overview' },
  },
  {
    path: '/markets',
    name: 'markets',
    component: () => import('@/views/Markets.vue'),
    meta: { title: 'Markets' },
  },
  {
    path: '/portfolio',
    name: 'portfolio',
    component: () => import('@/views/Portfolio.vue'),
    meta: { title: 'Portfolio' },
  },
  {
    path: '/activity',
    name: 'activity',
    component: () => import('@/views/Activity.vue'),
    meta: { title: 'Activity' },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/About.vue'),
    meta: { title: 'About' },
  },
  { path: '/:pathMatch(.*)*', redirect: { name: 'overview' } },
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
