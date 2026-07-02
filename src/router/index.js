import { createRouter, createWebHistory } from 'vue-router'
import { nextTick } from 'vue'
import { initScrollReveal } from '../composables/useScrollReveal.js'
import { siteConfig } from '../data/site.js'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { title: '首页' },
  },
  {
    path: '/portfolio',
    name: 'portfolio',
    component: () => import('../views/PortfolioView.vue'),
    meta: { title: '作品合集' },
  },
  {
    path: '/style',
    name: 'style',
    component: () => import('../views/StyleView.vue'),
    meta: { title: '拍摄风格' },
  },
  {
    path: '/service',
    name: 'service',
    component: () => import('../views/ServiceView.vue'),
    meta: { title: '服务报价' },
  },
  {
    path: '/testimonial',
    name: 'testimonial',
    component: () => import('../views/TestimonialView.vue'),
    meta: { title: '客片好评' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactView.vue'),
    meta: { title: '预约联系' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

router.afterEach(async (to) => {
  const base = `${siteConfig.name} · 独立摄影师`
  document.title = to.meta.title ? `${to.meta.title} | ${base}` : base

  await nextTick()
  requestAnimationFrame(() => {
    initScrollReveal()
  })
})

export default router
