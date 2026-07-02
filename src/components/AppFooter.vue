<script setup>
import { siteConfig, navLinks } from '../data/site.js'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-stone-100 bg-stone-50/50">
    <div class="section-container py-12 sm:py-16">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-10">
        <div>
          <h3 class="text-stone-800 font-semibold text-lg">{{ siteConfig.name }}</h3>
          <p class="text-stone-400 text-sm mt-2 leading-relaxed">{{ siteConfig.slogan }}</p>
          <p class="text-stone-400 text-xs mt-4">
            <i class="fa-solid fa-location-dot text-film mr-1.5" />
            {{ siteConfig.location }}
          </p>
        </div>

        <div>
          <h4 class="text-xs uppercase tracking-widest text-stone-400 mb-4">导航</h4>
          <nav class="flex flex-col gap-2">
            <RouterLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              class="text-sm text-stone-500 hover:text-stone-800 transition-colors"
            >
              {{ link.name }}
            </RouterLink>
          </nav>
        </div>

        <div>
          <h4 class="text-xs uppercase tracking-widest text-stone-400 mb-4">联系</h4>
          <ul class="space-y-2 text-sm text-stone-500">
            <li>
              <i class="fa-brands fa-weixin text-film mr-2" />
              {{ siteConfig.wechat }}
            </li>
            <li>
              <i class="fa-solid fa-phone text-film mr-2" />
              {{ siteConfig.phone }}
            </li>
            <li>
              <i class="fa-regular fa-envelope text-film mr-2" />
              {{ siteConfig.email }}
            </li>
          </ul>
        </div>
      </div>

      <div class="divider-line mt-10 mb-6" />
      <p class="text-center text-xs text-stone-400">
        © {{ year }} {{ siteConfig.name }} · 保留所有权利
      </p>
    </div>
  </footer>
</template>
