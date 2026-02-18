<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const router = useRouter()
const { t } = useI18n()
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-800 dark:text-slate-200 font-sans selection:bg-rose-200 dark:selection:bg-rose-800 antialiased">
    <SoulmatesNav />

    <main class="min-h-[80vh] flex items-center justify-center px-4">
      <div class="text-center">
        <div class="text-6xl mb-6">
          <div class="i-ri-heart-break-line inline-block text-rose-400" />
        </div>
        <h1 class="text-4xl font-bold mb-4 text-slate-800 dark:text-slate-100">
          404
        </h1>
        <p class="text-slate-500 dark:text-slate-400 mb-8">
          {{ t('404.title') }}
        </p>
        <RouterView />
        <button
          class="px-6 py-3 rounded-xl bg-rose-500 text-white font-medium hover:bg-rose-600 transition-colors"
          @click="router.back()"
        >
          {{ t('404.back') }}
        </button>
      </div>
    </main>

    <SoulmatesFooter />
  </div>
</template>
