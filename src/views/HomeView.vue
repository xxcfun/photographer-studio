<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import {
  siteConfig,
  services,
  heroSlides,
  equipment,
  portfolioItems,
} from '../data/site.js'

const currentSlide = ref(0)
let timer = null

onMounted(() => {
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % heroSlides.length
  }, 5500)
})
onUnmounted(() => clearInterval(timer))

const previewWorks = portfolioItems.slice(0, 6)
</script>

<template>
  <!-- 全屏首屏轮播 -->
  <section class="relative h-screen min-h-[600px] overflow-hidden">
    <div
      v-for="(slide, index) in heroSlides"
      :key="index"
      class="absolute inset-0 transition-opacity duration-[1.2s] ease-out"
      :class="index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'"
    >
      <img
        :src="slide.image"
        :alt="slide.alt"
        class="w-full h-full object-cover"
        :class="{ 'hero-slide-active': index === currentSlide }"
      />
      <div class="absolute inset-0 bg-stone-900/35" />
    </div>

    <div class="absolute inset-0 z-20 flex flex-col justify-end pb-24 sm:pb-32">
      <div class="section-container text-cream">
        <p class="text-xs sm:text-sm tracking-[0.3em] uppercase text-cream/70 mb-3">
          {{ siteConfig.title }}
        </p>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight max-w-2xl">
          {{ siteConfig.slogan }}
        </h1>
        <p class="text-sm text-cream/80 mt-4">拍摄套餐 ¥{{ siteConfig.priceFrom }} 起</p>
        <div class="flex flex-wrap gap-3 mt-8">
          <RouterLink to="/portfolio" class="btn-primary">
            <i class="fa-solid fa-images" />
            浏览作品
          </RouterLink>
          <RouterLink to="/contact" class="btn-outline border-cream/40 text-cream hover:border-cream hover:text-cream">
            <i class="fa-regular fa-calendar" />
            预约拍摄
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- 轮播指示器 -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
      <button
        v-for="(_, index) in heroSlides"
        :key="index"
        type="button"
        class="h-1 rounded-full transition-all duration-300"
        :class="index === currentSlide ? 'w-8 bg-film' : 'w-4 bg-cream/40'"
        :aria-label="`切换到第 ${index + 1} 张`"
        @click="currentSlide = index"
      />
    </div>
  </section>

  <!-- 业务快捷入口 -->
  <section class="py-section">
    <div class="section-container">
      <div class="text-center mb-12" data-reveal>
        <h2 class="section-title">拍摄业务</h2>
        <p class="section-subtitle mx-auto">全品类摄影服务，精准匹配你的拍摄需求</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <RouterLink
          v-for="(item, i) in services"
          :key="item.id"
          :to="item.to"
          class="card-flat group hover:border-film/30 flex gap-4 items-start"
          data-reveal
          :style="{ transitionDelay: `${i * 60}ms` }"
        >
          <div class="w-11 h-11 rounded-soft bg-stone-50 flex items-center justify-center shrink-0 group-hover:bg-film/10 transition-colors">
            <i :class="`fa-solid ${item.icon} text-film`" />
          </div>
          <div>
            <h3 class="font-medium text-stone-800 group-hover:text-film transition-colors">{{ item.title }}</h3>
            <p class="text-sm text-stone-400 mt-1 leading-relaxed">{{ item.desc }}</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 双设备介绍 -->
  <section class="py-section bg-stone-50/60">
    <div class="section-container">
      <div class="text-center mb-12" data-reveal>
        <h2 class="section-title">双机创作 · 专业布光</h2>
        <p class="section-subtitle mx-auto">索尼高清纪实 + 富士胶片氛围，光影掌控每一帧质感</p>
      </div>

      <div class="grid lg:grid-cols-2 gap-6 mb-8">
        <article class="card-flat overflow-hidden p-0" data-reveal>
          <div class="aspect-[16/10] overflow-hidden">
            <img :src="equipment.sony.image" alt="索尼相机" class="w-full h-full object-cover img-hover group" />
          </div>
          <div class="p-6 sm:p-8">
            <span class="text-xs text-film tracking-widest uppercase">Sony</span>
            <h3 class="text-xl font-semibold text-stone-800 mt-1">{{ equipment.sony.name }}</h3>
            <p class="text-sm text-stone-400 mt-1">{{ equipment.sony.device }}</p>
            <p class="text-sm text-stone-500 mt-4 leading-relaxed">{{ equipment.sony.desc }}</p>
            <ul class="flex flex-wrap gap-2 mt-4">
              <li
                v-for="f in equipment.sony.features"
                :key="f"
                class="text-xs px-3 py-1 bg-stone-50 text-stone-500 rounded-full"
              >
                {{ f }}
              </li>
            </ul>
          </div>
        </article>

        <article class="card-flat overflow-hidden p-0" data-reveal>
          <div class="aspect-[16/10] overflow-hidden">
            <img :src="equipment.fuji.image" alt="富士相机" class="w-full h-full object-cover img-hover" />
          </div>
          <div class="p-6 sm:p-8">
            <span class="text-xs text-morandi-blue tracking-widest uppercase">Fujifilm</span>
            <h3 class="text-xl font-semibold text-stone-800 mt-1">{{ equipment.fuji.name }}</h3>
            <p class="text-sm text-stone-400 mt-1">{{ equipment.fuji.device }}</p>
            <p class="text-sm text-stone-500 mt-4 leading-relaxed">{{ equipment.fuji.desc }}</p>
            <ul class="flex flex-wrap gap-2 mt-4">
              <li
                v-for="f in equipment.fuji.features"
                :key="f"
                class="text-xs px-3 py-1 bg-stone-50 text-stone-500 rounded-full"
              >
                {{ f }}
              </li>
            </ul>
          </div>
        </article>
      </div>

      <div class="card-flat text-center max-w-3xl mx-auto" data-reveal>
        <i class="fa-solid fa-lightbulb text-film text-2xl mb-3" />
        <h3 class="font-semibold text-stone-800">{{ equipment.lighting.title }}</h3>
        <p class="text-sm text-stone-500 mt-3 leading-relaxed">{{ equipment.lighting.desc }}</p>
        <div class="flex flex-wrap justify-center gap-3 mt-5">
          <span
            v-for="p in equipment.lighting.points"
            :key="p"
            class="text-xs px-4 py-2 border border-stone-100 rounded-full text-stone-500"
          >
            {{ p }}
          </span>
        </div>
        <RouterLink to="/style" class="inline-block mt-6 text-sm text-film hover:text-stone-800 transition-colors">
          了解更多拍摄风格 →
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- 摄影师简介 -->
  <section class="py-section">
    <div class="section-container">
      <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div class="aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-card overflow-hidden" data-reveal>
          <img
            src="https://images.unsplash.com/photo-1554048612-b6a482b17f0d?w=800&q=80"
            alt="摄影师"
            class="w-full h-full object-cover"
          />
        </div>
        <div data-reveal>
          <p class="text-xs tracking-widest uppercase text-stone-400 mb-2">About</p>
          <h2 class="section-title">你好，我是 {{ siteConfig.name }}</h2>
          <p class="text-stone-500 mt-6 leading-relaxed">{{ siteConfig.intro }}</p>
          <div class="flex flex-wrap gap-2 mt-6">
            <span
              v-for="tag in siteConfig.tags"
              :key="tag"
              class="text-xs px-3 py-1.5 bg-film/10 text-stone-600 rounded-full"
            >
              {{ tag }}
            </span>
          </div>
          <RouterLink to="/contact" class="btn-primary mt-8">
            与我联系
          </RouterLink>
        </div>
      </div>
    </div>
  </section>

  <!-- 精品作品预览 -->
  <section class="py-section bg-stone-50/60">
    <div class="section-container">
      <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10" data-reveal>
        <div>
          <h2 class="section-title">精选作品</h2>
          <p class="section-subtitle">情绪、光影与瞬间的真实记录</p>
        </div>
        <RouterLink to="/portfolio" class="text-sm text-stone-500 hover:text-film transition-colors shrink-0">
          查看全部作品 →
        </RouterLink>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <RouterLink
          v-for="work in previewWorks"
          :key="work.id"
          to="/portfolio"
          class="group relative overflow-hidden rounded-soft aspect-[3/4]"
          data-reveal
        >
          <img :src="work.image" :alt="work.title" class="w-full h-full object-cover img-hover" />
          <div class="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/25 transition-colors duration-300 flex items-end p-4">
            <span class="text-cream text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {{ work.title }}
            </span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
