<script lang="ts" setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCoupleConfig } from '../composables'

const { t } = useI18n()
const coupleConfig = useCoupleConfig()

// 计算恋爱时间
const timeElapsed = ref({
  days: 0,
  hours: 0,
  mins: 0,
  secs: 0,
})

const updateTimer = () => {
  const start = new Date(coupleConfig.value.startDate)
  const now = new Date()
  const diff = now.getTime() - start.getTime()

  if (diff < 0) {
    // 如果还没开始恋爱，显示0
    timeElapsed.value = { days: 0, hours: 0, mins: 0, secs: 0 }
    return
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const mins = Math.floor((diff / 1000 / 60) % 60)
  const secs = Math.floor((diff / 1000) % 60)

  timeElapsed.value = { days, hours, mins, secs }
}

// 格式化数字，补零
const padZero = (num: number) => String(num).padStart(2, '0')

let timer: ReturnType<typeof setInterval> | null = null

onMounted(() => {
  updateTimer()
  timer = setInterval(updateTimer, 1000)
})

onUnmounted(() => {
  if (timer)
    clearInterval(timer)
})
</script>

<template>
  <div class="sm-timer text-center">
    <h2 class="text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] text-sm mb-4">
      {{ t('home.love_timer') }}
    </h2>

    <div class="flex gap-4 sm:gap-8 items-baseline justify-center">
      <!-- Days -->
      <div class="flex flex-col">
        <span class="text-5xl sm:text-7xl font-black text-rose-500 dark:text-rose-400">
          {{ timeElapsed.days }}
        </span>
        <span class="text-xs text-slate-400 font-bold uppercase">{{ t('home.days') }}</span>
      </div>

      <span class="text-3xl font-light text-rose-200 dark:text-rose-700">:</span>

      <!-- Hours -->
      <div class="flex flex-col">
        <span class="text-3xl sm:text-5xl font-bold text-rose-400 dark:text-rose-500">
          {{ padZero(timeElapsed.hours) }}
        </span>
        <span class="text-xs text-slate-400 font-bold uppercase">{{ t('home.hours') }}</span>
      </div>

      <!-- Minutes -->
      <div class="flex flex-col">
        <span class="text-3xl sm:text-5xl font-bold text-rose-400 dark:text-rose-500">
          {{ padZero(timeElapsed.mins) }}
        </span>
        <span class="text-xs text-slate-400 font-bold uppercase">{{ t('home.mins') }}</span>
      </div>

      <!-- Seconds -->
      <div class="flex flex-col">
        <span class="text-3xl sm:text-5xl font-bold text-rose-300 dark:text-rose-600">
          {{ padZero(timeElapsed.secs) }}
        </span>
        <span class="text-xs text-slate-400 font-bold uppercase">{{ t('home.secs') }}</span>
      </div>
    </div>
  </div>
</template>
