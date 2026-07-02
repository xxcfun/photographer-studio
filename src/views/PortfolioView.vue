<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { portfolioCategories, portfolioItems } from '../data/site.js'

const route = useRoute()
const activeCategory = ref('all')

onMounted(() => {
  const cat = route.query.cat
  if (cat && portfolioCategories.some((c) => c.id === cat)) {
    activeCategory.value = cat
  }
})

watch(
  () => route.query.cat,
  (cat) => {
    if (cat && portfolioCategories.some((c) => c.id === cat)) {
      activeCategory.value = cat
    } else if (!cat) {
      activeCategory.value = 'all'
    }
  }
)

const filteredItems = computed(() =>
  activeCategory.value === 'all'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeCategory.value)
)
</script>

<template>
  <div class="pt-24 sm:pt-28 pb-section">
    <div class="section-container">
      <div class="text-center mb-10 sm:mb-14" data-reveal>
        <p class="text-xs tracking-widest uppercase text-stone-400 mb-2">Portfolio</p>
        <h1 class="section-title text-3xl sm:text-4xl">作品合集</h1>
        <p class="section-subtitle mx-auto mt-3">
          按分类浏览拍摄作品，点击图片可放大预览
        </p>
      </div>

      <!-- 分类筛选 -->
      <div class="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10" data-reveal>
        <button
          v-for="cat in portfolioCategories"
          :key="cat.id"
          type="button"
          class="text-xs sm:text-sm px-4 py-2 rounded-full transition-all duration-300"
          :class="
            activeCategory === cat.id
              ? 'bg-stone-800 text-cream'
              : 'bg-white/80 text-stone-500 border border-stone-100 hover:border-stone-300'
          "
          @click="activeCategory = cat.id"
        >
          {{ cat.label }}
        </button>
      </div>

      <!-- 瀑布流画廊 -->
      <div class="masonry">
        <figure
          v-for="item in filteredItems"
          :key="item.id"
          class="masonry-item group relative overflow-hidden rounded-soft cursor-pointer"
          data-reveal
        >
          <img
            :src="item.image"
            :alt="item.title"
            class="w-full rounded-soft object-cover img-hover"
            :class="item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'"
            loading="lazy"
          />
          <figcaption
            class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-stone-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <span class="text-cream text-sm">{{ item.title }}</span>
          </figcaption>
        </figure>
      </div>

      <p v-if="filteredItems.length === 0" class="text-center text-stone-400 py-20">
        该分类暂无作品，敬请期待
      </p>
    </div>
  </div>
</template>
