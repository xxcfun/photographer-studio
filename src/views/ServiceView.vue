<script setup>
import { siteConfig, pricingPackages } from '../data/site.js'
</script>

<template>
  <div class="pt-24 sm:pt-28 pb-section">
    <div class="section-container">
      <div class="text-center mb-14" data-reveal>
        <p class="text-xs tracking-widest uppercase text-stone-400 mb-2">Pricing</p>
        <h1 class="section-title text-3xl sm:text-4xl">服务报价</h1>
        <p class="section-subtitle mx-auto mt-3">
          套餐 ¥{{ siteConfig.priceFrom }} 起，透明报价 · 可根据需求灵活定制
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <article
          v-for="pkg in pricingPackages"
          :key="pkg.id"
          class="card-flat relative flex flex-col"
          :class="pkg.featured ? 'ring-1 ring-film/40 bg-white' : ''"
          data-reveal
        >
          <span
            v-if="pkg.featured"
            class="absolute -top-3 left-6 text-[10px] uppercase tracking-wider bg-film text-cream px-3 py-1 rounded-full"
          >
            热门推荐
          </span>

          <h2 class="text-lg font-semibold text-stone-800">{{ pkg.name }}</h2>
          <p class="text-2xl sm:text-3xl font-semibold text-stone-800 mt-3">{{ pkg.price }}</p>

          <ul class="mt-5 space-y-2 text-sm text-stone-500 border-t border-stone-50 pt-5">
            <li class="flex items-center gap-2">
              <i class="fa-regular fa-clock text-film w-4" />
              拍摄时长：{{ pkg.duration }}
            </li>
            <li class="flex items-center gap-2">
              <i class="fa-regular fa-image text-film w-4" />
              {{ pkg.retouch }}
            </li>
            <li class="flex items-center gap-2">
              <i class="fa-solid fa-location-dot text-film w-4" />
              {{ pkg.location }}
            </li>
          </ul>

          <ul class="mt-4 space-y-2 flex-1">
            <li
              v-for="item in pkg.includes"
              :key="item"
              class="text-sm text-stone-500 flex items-start gap-2"
            >
              <i class="fa-solid fa-check text-film text-xs mt-1 shrink-0" />
              {{ item }}
            </li>
          </ul>

          <RouterLink
            to="/contact"
            class="mt-6 text-center text-sm py-3 rounded-soft transition-colors duration-300"
            :class="pkg.featured ? 'btn-primary' : 'btn-outline'"
          >
            预约此套餐
          </RouterLink>
        </article>
      </div>

      <p class="text-center text-xs text-stone-400 mt-10" data-reveal>
        * 以上为参考报价，特殊场景 / 多机位 / 异地拍摄可私信定制
      </p>
    </div>
  </div>
</template>
