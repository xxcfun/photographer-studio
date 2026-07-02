<script setup>
import { ref } from 'vue'
import { siteConfig, shootingNotes } from '../data/site.js'

const form = ref({
  name: '',
  phone: '',
  service: '',
  date: '',
  message: '',
})
const submitted = ref(false)

const serviceOptions = [
  '个人情绪写真',
  '婚礼全天跟拍',
  '领证氛围跟拍',
  '宝宝周岁礼',
  '二次元漫展',
  '户外生活写真',
  '情侣闺蜜合照',
  '其他 / 定制',
]

function handleSubmit() {
  if (!form.value.name || !form.value.phone) return
  submitted.value = true
  // 纯静态：可接入 Formspree / 金数据等，或引导用户加微信
}
</script>

<template>
  <div class="pt-24 sm:pt-28 pb-section">
    <div class="section-container">
      <div class="text-center mb-14" data-reveal>
        <p class="text-xs tracking-widest uppercase text-stone-400 mb-2">Contact</p>
        <h1 class="section-title text-3xl sm:text-4xl">预约联系</h1>
        <p class="section-subtitle mx-auto mt-3">
          填写预约信息或直接微信联系，通常 24 小时内回复
        </p>
      </div>

      <div class="grid lg:grid-cols-5 gap-10 lg:gap-14">
        <!-- 联系方式 -->
        <div class="lg:col-span-2 space-y-5" data-reveal>
          <div class="card-flat">
            <h2 class="font-medium text-stone-800 mb-4">联系方式</h2>
            <ul class="space-y-4 text-sm text-stone-500">
              <li class="flex items-start gap-3">
                <i class="fa-brands fa-weixin text-film text-lg mt-0.5" />
                <div>
                  <p class="text-stone-400 text-xs">微信</p>
                  <p class="text-stone-700 font-medium">{{ siteConfig.wechat }}</p>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <i class="fa-solid fa-phone text-film text-lg mt-0.5" />
                <div>
                  <p class="text-stone-400 text-xs">电话</p>
                  <p class="text-stone-700 font-medium">{{ siteConfig.phone }}</p>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <i class="fa-solid fa-location-dot text-film text-lg mt-0.5" />
                <div>
                  <p class="text-stone-400 text-xs">拍摄地区</p>
                  <p class="text-stone-700 font-medium">{{ siteConfig.location }}</p>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <i class="fa-regular fa-envelope text-film text-lg mt-0.5" />
                <div>
                  <p class="text-stone-400 text-xs">邮箱</p>
                  <p class="text-stone-700 font-medium">{{ siteConfig.email }}</p>
                </div>
              </li>
            </ul>
          </div>

          <div class="card-flat">
            <h2 class="font-medium text-stone-800 mb-4">拍摄须知</h2>
            <ul class="space-y-2">
              <li
                v-for="(note, i) in shootingNotes"
                :key="i"
                class="text-sm text-stone-500 flex items-start gap-2"
              >
                <span class="text-film text-xs mt-1">{{ i + 1 }}.</span>
                {{ note }}
              </li>
            </ul>
          </div>
        </div>

        <!-- 预约表单 -->
        <div class="lg:col-span-3" data-reveal>
          <form
            v-if="!submitted"
            class="card-flat space-y-5"
            @submit.prevent="handleSubmit"
          >
            <h2 class="font-medium text-stone-800">预约留言</h2>

            <div class="grid sm:grid-cols-2 gap-4">
              <label class="block">
                <span class="text-xs text-stone-400 mb-1.5 block">姓名 *</span>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  placeholder="您的称呼"
                  class="w-full px-4 py-3 bg-stone-50/80 border border-stone-100 rounded-soft text-sm focus:outline-none focus:border-stone-300 transition-colors"
                />
              </label>
              <label class="block">
                <span class="text-xs text-stone-400 mb-1.5 block">手机 *</span>
                <input
                  v-model="form.phone"
                  type="tel"
                  required
                  placeholder="方便联系的手机号"
                  class="w-full px-4 py-3 bg-stone-50/80 border border-stone-100 rounded-soft text-sm focus:outline-none focus:border-stone-300 transition-colors"
                />
              </label>
            </div>

            <label class="block">
              <span class="text-xs text-stone-400 mb-1.5 block">拍摄类型</span>
              <select
                v-model="form.service"
                class="w-full px-4 py-3 bg-stone-50/80 border border-stone-100 rounded-soft text-sm focus:outline-none focus:border-stone-300 transition-colors text-stone-600"
              >
                <option value="" disabled>请选择拍摄类型</option>
                <option v-for="opt in serviceOptions" :key="opt" :value="opt">{{ opt }}</option>
              </select>
            </label>

            <label class="block">
              <span class="text-xs text-stone-400 mb-1.5 block">期望日期</span>
              <input
                v-model="form.date"
                type="date"
                class="w-full px-4 py-3 bg-stone-50/80 border border-stone-100 rounded-soft text-sm focus:outline-none focus:border-stone-300 transition-colors"
              />
            </label>

            <label class="block">
              <span class="text-xs text-stone-400 mb-1.5 block">留言备注</span>
              <textarea
                v-model="form.message"
                rows="4"
                placeholder="拍摄风格偏好、人数、场景想法等..."
                class="w-full px-4 py-3 bg-stone-50/80 border border-stone-100 rounded-soft text-sm focus:outline-none focus:border-stone-300 transition-colors resize-none"
              />
            </label>

            <button type="submit" class="btn-primary w-full sm:w-auto">
              <i class="fa-regular fa-paper-plane" />
              提交预约
            </button>

            <p class="text-xs text-stone-400">
              提交后请添加微信 <strong class="text-stone-600">{{ siteConfig.wechat }}</strong> 确认档期。如需接入在线表单，可对接 Formspree 等服务。
            </p>
          </form>

          <div v-else class="card-flat text-center py-16">
            <i class="fa-solid fa-circle-check text-film text-4xl mb-4" />
            <h2 class="text-xl font-semibold text-stone-800">预约信息已记录</h2>
            <p class="text-stone-500 text-sm mt-3 max-w-sm mx-auto leading-relaxed">
              请添加微信 <strong>{{ siteConfig.wechat }}</strong> 并备注「预约 + 姓名」，我会尽快与您确认档期。
            </p>
            <button type="button" class="btn-outline mt-8" @click="submitted = false">
              继续填写
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
