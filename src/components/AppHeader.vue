<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { siteConfig, navLinks } from '../data/site.js'

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const headerClass = computed(() =>
  scrolled.value || route.path !== '/'
    ? 'bg-cream/95 backdrop-blur-sm border-b border-stone-100'
    : 'bg-transparent'
)

function onScroll() {
  scrolled.value = window.scrollY > 40
}

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="headerClass"
  >
    <div class="section-container flex items-center justify-between h-16 sm:h-20">
      <RouterLink to="/" class="flex flex-col leading-tight group">
        <span class="text-stone-800 font-semibold tracking-wide group-hover:text-film transition-colors">
          {{ siteConfig.name }}
        </span>
        <span class="text-[10px] sm:text-xs text-stone-400 tracking-widest uppercase">
          Photographer
        </span>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-8">
        <RouterLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="text-sm transition-colors duration-300"
          :class="isActive(link.path) ? 'text-stone-800 font-medium' : 'text-stone-500 hover:text-stone-800'"
        >
          {{ link.name }}
        </RouterLink>
        <RouterLink to="/contact" class="btn-primary text-xs py-2.5 px-5">
          <i class="fa-regular fa-calendar-check" />
          预约拍摄
        </RouterLink>
      </nav>

      <button
        type="button"
        class="md:hidden w-10 h-10 flex items-center justify-center text-stone-700"
        aria-label="打开菜单"
        @click="menuOpen = !menuOpen"
      >
        <i :class="menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" class="text-lg" />
      </button>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="menuOpen"
        class="md:hidden border-t border-stone-100 bg-cream/98 backdrop-blur-sm px-5 pb-6 pt-2"
      >
        <RouterLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="block py-3 text-sm border-b border-stone-50 last:border-0"
          :class="isActive(link.path) ? 'text-stone-800 font-medium' : 'text-stone-500'"
          @click="menuOpen = false"
        >
          {{ link.name }}
        </RouterLink>
        <RouterLink to="/contact" class="btn-primary w-full mt-4" @click="menuOpen = false">
          预约拍摄
        </RouterLink>
      </div>
    </Transition>
  </header>
</template>
