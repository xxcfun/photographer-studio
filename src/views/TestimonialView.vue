<script setup>
import { testimonials } from '../data/site.js'
</script>

<template>
  <div class="pt-24 sm:pt-28 pb-section">
    <div class="section-container">
      <div class="text-center mb-14" data-reveal>
        <p class="text-xs tracking-widest uppercase text-stone-400 mb-2">Testimonials</p>
        <h1 class="section-title text-3xl sm:text-4xl">客片好评</h1>
        <p class="section-subtitle mx-auto mt-3">
          真实客户反馈，每一句好评都是信任的回响
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        <article
          v-for="item in testimonials"
          :key="item.id"
          class="card-flat flex flex-col"
          data-reveal
        >
          <div class="flex items-center gap-3">
            <img
              :src="item.avatar"
              :alt="item.name"
              class="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 class="text-sm font-medium text-stone-800">{{ item.name }}</h3>
              <p class="text-xs text-stone-400">{{ item.type }}</p>
            </div>
            <div class="ml-auto flex gap-0.5 text-film text-xs">
              <i v-for="n in item.rating" :key="n" class="fa-solid fa-star" />
            </div>
          </div>

          <p class="text-sm text-stone-500 mt-4 leading-relaxed flex-1">
            「{{ item.text }}」
          </p>

          <div class="mt-4 pt-4 border-t border-stone-50">
            <img
              :src="item.photo"
              :alt="`${item.name}的客片`"
              class="w-full h-32 sm:h-36 object-cover rounded-soft"
              loading="lazy"
            />
          </div>
        </article>
      </div>

      <div class="text-center mt-14" data-reveal>
        <RouterLink to="/contact" class="btn-primary">
          成为下一位满意客户
        </RouterLink>
      </div>
    </div>
  </div>
</template>
