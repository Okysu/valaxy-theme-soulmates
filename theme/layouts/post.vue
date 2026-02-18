<script lang="ts" setup>
import { computed } from 'vue'
import { useFrontmatter } from 'valaxy'
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
import { getContentType } from '../composables'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const frontmatter = useFrontmatter()

// 根据路径判断内容类型
const contentType = computed(() => getContentType(route.path))

// 根据内容类型获取样式配置
const layoutConfig = computed(() => {
  const configs = {
    milestone: {
      icon: 'i-ri-calendar-heart-fill',
      iconBg: 'bg-rose-500/10 dark:bg-rose-500/20',
      iconColor: 'text-rose-500',
      label: t('nav.milestones'),
    },
    gallery: {
      icon: 'i-ri-camera-lens-fill',
      iconBg: 'bg-pink-500/10 dark:bg-pink-500/20',
      iconColor: 'text-pink-500',
      label: t('nav.gallery'),
    },
    bucketlist: {
      icon: 'i-ri-list-check',
      iconBg: 'bg-amber-500/10 dark:bg-amber-500/20',
      iconColor: 'text-amber-500',
      label: t('nav.bucketlist'),
    },
  }

  return configs[contentType.value as keyof typeof configs] || {
    icon: 'i-ri-article-line',
    iconBg: 'bg-slate-500/10 dark:bg-slate-500/20',
    iconColor: 'text-slate-500',
    label: 'Post',
  }
})

// 格式化日期
const formatDate = (date: string | Date) => {
  if (!date) return ''
  const d = new Date(date)
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// 返回上一页
const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-800 dark:text-slate-200 font-sans selection:bg-rose-200 dark:selection:bg-rose-800 antialiased">
    <SoulmatesNav />

    <main class="max-w-4xl mx-auto px-4 py-24">
      <!-- Article Card -->
      <article class="glass-card overflow-hidden">
        <!-- Cover Image -->
        <div v-if="frontmatter.image || frontmatter.cover" class="relative h-64 sm:h-80 overflow-hidden">
          <img
            :src="String(frontmatter.image || frontmatter.cover)"
            :alt="String(frontmatter.alt || frontmatter.title || '')"
            class="w-full h-full object-cover"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        <!-- Header -->
        <div class="p-6 sm:p-8">
          <!-- Type Badge & Category -->
          <div class="flex flex-wrap items-center gap-2 mb-4">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" :class="layoutConfig.iconBg">
              <div :class="[layoutConfig.icon, layoutConfig.iconColor]" />
              <span :class="layoutConfig.iconColor">{{ layoutConfig.label }}</span>
            </span>
            <span v-if="frontmatter.category" class="px-3 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              {{ frontmatter.category }}
            </span>
            <span v-if="frontmatter.importance === 'high'" class="px-3 py-1 rounded-full text-xs bg-rose-500/10 text-rose-500">
              {{ t('milestones.importance_high') }}
            </span>
          </div>

          <!-- Title -->
          <h1 class="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
            {{ frontmatter.title }}
          </h1>

          <!-- Meta Info -->
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400 mb-6 pb-6 border-b border-slate-200/50 dark:border-slate-700/50">
            <!-- Date -->
            <div v-if="frontmatter.date || frontmatter.milestone_date" class="flex items-center gap-1.5">
              <div class="i-ri-calendar-line" />
              <span>{{ formatDate(frontmatter.milestone_date || frontmatter.date) }}</span>
            </div>

            <!-- Location -->
            <div v-if="frontmatter.location" class="flex items-center gap-1.5">
              <div class="i-ri-map-pin-line" />
              <span>{{ frontmatter.location }}</span>
            </div>

            <!-- Photographer -->
            <div v-if="frontmatter.photographer" class="flex items-center gap-1.5">
              <div class="i-ri-camera-line" />
              <span>{{ frontmatter.photographer }}</span>
            </div>

            <!-- Priority -->
            <div v-if="frontmatter.priority" class="flex items-center gap-1.5">
              <div class="i-ri-flag-line" />
              <span class="capitalize">{{ frontmatter.priority }}</span>
            </div>

            <!-- Status for bucketlist -->
            <div v-if="frontmatter.done !== undefined" class="flex items-center gap-1.5">
              <div :class="frontmatter.done ? 'i-ri-check-line text-green-500' : 'i-ri-time-line text-amber-500'" />
              <span :class="frontmatter.done ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'">
                {{ frontmatter.done ? t('bucketlist.completed') : t('bucketlist.pending') }}
              </span>
            </div>

            <!-- Target Date -->
            <div v-if="frontmatter.target_date && !frontmatter.done" class="flex items-center gap-1.5">
              <div class="i-ri-calendar-check-line" />
              <span>{{ t('bucketlist.target_date') }}: {{ frontmatter.target_date }}</span>
            </div>

            <!-- Completed Date -->
            <div v-if="frontmatter.completed_date" class="flex items-center gap-1.5">
              <div class="i-ri-checkbox-circle-line text-green-500" />
              <span>{{ t('bucketlist.completed_on') }} {{ frontmatter.completed_date }}</span>
            </div>
          </div>

          <!-- Content -->
          <div class="prose dark:prose-invert max-w-none prose-headings:text-slate-800 dark:prose-headings:text-slate-100 prose-a:text-rose-500 dark:prose-a:text-rose-400 prose-img:rounded-xl">
            <slot>
              <RouterView />
            </slot>
          </div>

          <!-- Back Button -->
          <div class="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
            <button
              class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors"
              @click="goBack"
            >
              <div class="i-ri-arrow-left-line" />
              <span>{{ t('post.back') }}</span>
            </button>
          </div>
        </div>
      </article>
    </main>

    <SoulmatesFooter />
  </div>
</template>

<style lang="scss" scoped>
.glass-card {
  @apply rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-600/30 shadow-xl shadow-rose-500/5;
}
</style>
