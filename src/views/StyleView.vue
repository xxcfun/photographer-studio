<script setup>
import { equipment } from '../data/site.js'

const styleBlocks = [
  {
    title: '情绪氛围人像',
    desc: '以自然光与柔光为主，捕捉真实情绪与微表情。画面干净留白，突出人物气质与故事感。',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&q=80',
    tag: '个人写真',
  },
  {
    title: '婚礼纪实叙事',
    desc: '索尼机身高速连拍 + 弱光控噪，不打扰仪式进程。用光影层次记录誓言、拥抱与泪水。',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=80',
    tag: '婚礼跟拍',
  },
  {
    title: '胶片感生活记录',
    desc: '富士经典负片色调，低饱和莫兰迪配色。适合户外漫步、闺蜜情侣、领证外景氛围。',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc791c5?w=900&q=80',
    tag: '户外生活',
  },
]
</script>

<template>
  <div class="pt-24 sm:pt-28 pb-section">
    <div class="section-container">
      <div class="text-center mb-14" data-reveal>
        <p class="text-xs tracking-widest uppercase text-stone-400 mb-2">Style & Gear</p>
        <h1 class="section-title text-3xl sm:text-4xl">拍摄风格 & 设备</h1>
        <p class="section-subtitle mx-auto mt-3">
          双机型切换不同视觉语言，专业布光打造高级质感
        </p>
      </div>

      <!-- 索尼板块 -->
      <article class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-20" data-reveal>
        <div class="order-2 lg:order-1">
          <span class="text-xs text-film tracking-[0.2em] uppercase">01 · Sony Alpha</span>
          <h2 class="text-2xl sm:text-3xl font-semibold text-stone-800 mt-2">{{ equipment.sony.name }}</h2>
          <p class="text-stone-400 text-sm mt-1">{{ equipment.sony.device }}</p>
          <p class="text-stone-500 mt-6 leading-relaxed">{{ equipment.sony.desc }}</p>
          <ul class="mt-6 space-y-3">
            <li v-for="f in equipment.sony.features" :key="f" class="flex items-center gap-3 text-sm text-stone-600">
              <i class="fa-solid fa-circle-check text-film text-xs" />
              {{ f }}
            </li>
          </ul>
        </div>
        <div class="order-1 lg:order-2 aspect-[4/3] rounded-card overflow-hidden">
          <img :src="equipment.sony.image" alt="索尼拍摄风格" class="w-full h-full object-cover" />
        </div>
      </article>

      <!-- 富士板块 -->
      <article class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-20" data-reveal>
        <div class="aspect-[4/3] rounded-card overflow-hidden">
          <img :src="equipment.fuji.image" alt="富士拍摄风格" class="w-full h-full object-cover" />
        </div>
        <div>
          <span class="text-xs text-morandi-blue tracking-[0.2em] uppercase">02 · Fujifilm</span>
          <h2 class="text-2xl sm:text-3xl font-semibold text-stone-800 mt-2">{{ equipment.fuji.name }}</h2>
          <p class="text-stone-400 text-sm mt-1">{{ equipment.fuji.device }}</p>
          <p class="text-stone-500 mt-6 leading-relaxed">{{ equipment.fuji.desc }}</p>
          <ul class="mt-6 space-y-3">
            <li v-for="f in equipment.fuji.features" :key="f" class="flex items-center gap-3 text-sm text-stone-600">
              <i class="fa-solid fa-circle-check text-morandi-blue text-xs" />
              {{ f }}
            </li>
          </ul>
        </div>
      </article>

      <!-- 布光理念 -->
      <section class="card-flat mb-16" data-reveal>
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span class="text-xs tracking-widest uppercase text-stone-400">Lighting</span>
            <h2 class="text-xl sm:text-2xl font-semibold text-stone-800 mt-2">{{ equipment.lighting.title }}</h2>
            <p class="text-stone-500 mt-4 leading-relaxed">{{ equipment.lighting.desc }}</p>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div
              v-for="p in equipment.lighting.points"
              :key="p"
              class="p-4 bg-stone-50 rounded-soft text-center text-sm text-stone-600"
            >
              <i class="fa-solid fa-sun text-film mb-2 block" />
              {{ p }}
            </div>
          </div>
        </div>
      </section>

      <!-- 风格案例 -->
      <h2 class="section-title text-center mb-10" data-reveal>风格呈现</h2>
      <div class="space-y-16">
        <article
          v-for="(block, index) in styleBlocks"
          :key="block.title"
          class="grid md:grid-cols-2 gap-8 items-center"
          data-reveal
        >
          <div
            class="aspect-[4/3] rounded-card overflow-hidden"
            :class="index % 2 === 1 ? 'md:order-2' : ''"
          >
            <img :src="block.image" :alt="block.title" class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />
          </div>
          <div :class="index % 2 === 1 ? 'md:order-1' : ''">
            <span class="text-xs text-film px-3 py-1 bg-film/10 rounded-full">{{ block.tag }}</span>
            <h3 class="text-xl font-semibold text-stone-800 mt-4">{{ block.title }}</h3>
            <p class="text-stone-500 mt-3 leading-relaxed">{{ block.desc }}</p>
          </div>
        </article>
      </div>

      <div class="text-center mt-16" data-reveal>
        <RouterLink to="/service" class="btn-primary">
          查看服务报价
        </RouterLink>
      </div>
    </div>
  </div>
</template>
