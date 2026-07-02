import { createApp } from 'vue'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './style.css'
import App from './App.vue'
import router from './router'
import { initScrollReveal } from './composables/useScrollReveal.js'

const app = createApp(App)
app.use(router)

router.isReady().then(() => {
  app.mount('#app')
  requestAnimationFrame(() => initScrollReveal())
})
