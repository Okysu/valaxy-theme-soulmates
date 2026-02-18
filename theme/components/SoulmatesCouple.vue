<script lang="ts" setup>
import { useCoupleConfig } from '../composables'

const coupleConfig = useCoupleConfig()
</script>

<template>
  <div
    class="sm-couple flex items-center gap-8 mb-12"
    :class="coupleConfig.reverseAvatars ? 'flex-row-reverse' : 'flex-row'"
  >
    <!-- Partner 1 -->
    <div class="text-center">
      <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-slate-700 shadow-xl overflow-hidden mb-4 hover:scale-105 transition-transform bg-white">
        <img
          :src="coupleConfig.partner1.avatar"
          :alt="coupleConfig.partner1.name"
          class="w-full h-full object-cover"
        >
      </div>
      <p class="font-bold text-lg text-slate-700 dark:text-slate-200">
        {{ coupleConfig.partner1.name }}
      </p>
    </div>

    <!-- Heart Connector -->
    <div class="flex flex-col items-center gap-2">
      <div class="i-ri-heart-fill text-rose-500 text-3xl animate-pulse" />
      <div class="h-px w-12 bg-rose-200 dark:bg-rose-700" />
    </div>

    <!-- Partner 2 -->
    <div class="text-center">
      <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-slate-700 shadow-xl overflow-hidden mb-4 hover:scale-105 transition-transform bg-white">
        <img
          :src="coupleConfig.partner2.avatar"
          :alt="coupleConfig.partner2.name"
          class="w-full h-full object-cover"
        >
      </div>
      <p class="font-bold text-lg text-slate-700 dark:text-slate-200">
        {{ coupleConfig.partner2.name }}
      </p>
    </div>
  </div>
</template>
