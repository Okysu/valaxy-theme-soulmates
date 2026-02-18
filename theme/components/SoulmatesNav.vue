<script lang="ts" setup>
import { useAppStore, useSiteConfig } from 'valaxy'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'
import { computed } from 'vue'

const route = useRoute()
const appStore = useAppStore()
const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()
const { t } = useI18n()

// 当前激活的导航项
const currentPath = computed(() => route.path)
</script>

<template>
  <!-- Fixed Nav Container - prevent layout shift -->
  <div class="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 pointer-events-none">
    <nav class="sm-nav flex items-center gap-2 px-2 py-2 rounded-2xl pointer-events-auto
                bg-white/70 dark:bg-slate-800/70 
                backdrop-blur-xl 
                border border-white/50 dark:border-slate-600/50 
                shadow-xl shadow-rose-500/5 dark:shadow-black/20">
      <!-- Logo -->
      <RouterLink 
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition-colors" 
        to="/"
      >
        <div class="i-ri-heart-3-fill text-lg" />
        <span class="text-sm font-bold hidden sm:inline">{{ siteConfig.title || 'Soulmates' }}</span>
      </RouterLink>

      <!-- Divider -->
      <div class="w-px h-5 bg-rose-200/50 dark:bg-rose-700/50" />

      <!-- Navigation Tabs -->
      <div class="flex gap-1">
        <RouterLink
          v-for="item in themeConfig.nav"
          :key="item.link"
          :to="item.link"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all text-sm font-medium"
          :class="[
            currentPath === item.link
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
              : 'text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-500'
          ]"
        >
          <div v-if="item.icon" :class="item.icon" class="text-base" />
          <span class="hidden sm:inline">{{ item.text }}</span>
        </RouterLink>
      </div>

      <!-- Divider -->
      <div class="w-px h-5 bg-rose-200/50 dark:bg-rose-700/50" />

      <!-- Dark Mode Toggle -->
      <button
        type="button"
        :aria-label="t('dark_mode.toggle')"
        class="w-8 h-8 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-900/30 hover:text-rose-500 transition-colors"
        @click="appStore.toggleDarkWithTransition"
      >
        <div v-if="!appStore.isDark" class="i-ri-sun-line text-lg" />
        <div v-else class="i-ri-moon-line text-lg" />
      </button>
    </nav>
  </div>
</template>
