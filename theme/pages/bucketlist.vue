<script lang="ts" setup>
import type { Post } from 'valaxy'
import { onMounted, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useBucketlist, useBucketlistStats } from '../composables'

const { t } = useI18n()
const bucketlist = useBucketlist()
const stats = useBucketlistStats()

// Filter state
const filter = ref<'all' | 'todo' | 'done'>('all')

// Filtered list
const filteredList = computed(() => {
  if (filter.value === 'todo') {
    return bucketlist.value.filter(item => !item.done)
  }
  if (filter.value === 'done') {
    return bucketlist.value.filter(item => item.done)
  }
  return bucketlist.value
})

// Modal state
const selectedItem = ref<Post | null>(null)

const openModal = (item: Post) => {
  selectedItem.value = item
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedItem.value = null
  document.body.style.overflow = ''
}

// Keyboard navigation
onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && selectedItem.value) {
      closeModal()
    }
  })
})
</script>

<template>
  <div class="sm-bucketlist min-h-screen py-24 px-4 sm:px-6">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 mb-4">
          <div class="i-ri-list-check text-3xl text-rose-500" />
        </div>
        <h1 class="text-3xl font-bold text-slate-800 dark:text-slate-100">
          {{ t('bucketlist.title') }}
        </h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2">{{ t('bucketlist.subtitle') }}</p>
      </div>

      <!-- Progress -->
      <div v-if="stats.total > 0" class="glass-card p-6 mb-8">
        <div class="flex items-center justify-between mb-3">
          <span class="text-sm font-medium text-slate-600 dark:text-slate-300">{{ t('bucketlist.progress') }}</span>
          <span class="text-2xl font-bold text-rose-500">{{ stats.percent }}%</span>
        </div>
        <div class="h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            class="h-full bg-gradient-to-r from-rose-400 to-rose-500 rounded-full transition-all duration-700"
            :style="{ width: `${stats.percent}%` }"
          />
        </div>
        <div class="flex justify-between text-xs text-slate-400 mt-2">
          <span>{{ stats.completed }} {{ t('bucketlist.completed') }}</span>
          <span>{{ stats.total - stats.completed }} {{ t('bucketlist.pending') }}</span>
        </div>
      </div>

      <!-- Filter Tabs -->
      <div v-if="bucketlist.length > 0" class="flex justify-center gap-2 mb-8">
        <button
          v-for="f in [{ key: 'all', label: t('bucketlist.filter_all') }, { key: 'todo', label: t('bucketlist.filter_todo') }, { key: 'done', label: t('bucketlist.filter_done') }]"
          :key="f.key"
          class="px-4 py-2 rounded-xl text-sm font-medium transition-all"
          :class="[
            filter === f.key
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
              : 'bg-white/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-slate-700'
          ]"
          @click="filter = f.key"
        >
          {{ f.label }}
          <span class="ml-1 opacity-70">
            {{ f.key === 'all' ? bucketlist.length : f.key === 'todo' ? bucketlist.filter(i => !i.done).length : bucketlist.filter(i => i.done).length }}
          </span>
        </button>
      </div>

      <!-- Bucket List -->
      <div v-if="filteredList.length > 0" class="grid gap-4">
        <div
          v-for="(item, index) in filteredList"
          :key="index"
          class="glass-card p-5 cursor-pointer group"
          :class="{ 'opacity-60': item.done }"
          @click="openModal(item)"
        >
          <div class="flex items-start gap-4">
            <!-- Checkbox -->
            <div
              class="w-7 h-7 rounded-xl flex items-center justify-center transition-all flex-shrink-0 mt-0.5"
              :class="[
                item.done
                  ? 'bg-rose-500 text-white'
                  : 'border-2 border-slate-200 dark:border-slate-600 group-hover:border-rose-300 dark:group-hover:border-rose-700'
              ]"
            >
              <div v-if="item.done" class="i-ri-check-line text-base" />
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h3 
                  class="text-lg font-medium transition-colors"
                  :class="[
                    item.done
                      ? 'line-through text-slate-400 dark:text-slate-500'
                      : 'text-slate-800 dark:text-slate-100 group-hover:text-rose-500'
                  ]"
                >
                  {{ item.title }}
                </h3>
                
                <!-- Priority badge -->
                <span
                  v-if="item.priority && !item.done"
                  class="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                  :class="{
                    'bg-red-100 dark:bg-red-900/30 text-red-500': item.priority === 'high',
                    'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400': item.priority === 'normal',
                    'bg-slate-100 dark:bg-slate-700 text-slate-500': item.priority === 'low',
                  }"
                >
                  {{ item.priority === 'high' ? t('bucketlist.priority_high') : item.priority === 'normal' ? t('bucketlist.priority_normal') : t('bucketlist.priority_low') }}
                </span>
              </div>

              <!-- Date info -->
              <div class="flex items-center gap-2 mt-2 text-xs text-slate-400">
                <template v-if="item.done && item.completed_date">
                  <div class="i-ri-check-double-line" />
                  <span>{{ t('bucketlist.completed_on') }} {{ item.completed_date }}</span>
                </template>
                <template v-else-if="!item.done && item.target_date">
                  <div class="i-ri-calendar-line" />
                  <span>{{ t('bucketlist.target_date') }}: {{ item.target_date }}</span>
                </template>
              </div>

              <!-- Excerpt preview -->
              <p v-if="item.excerpt" class="text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-1">
                {{ item.excerpt }}
              </p>
            </div>
          </div>

          <!-- Click hint -->
          <div class="flex items-center justify-end gap-1 text-xs text-rose-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <span>{{ t('bucketlist.view_details') }}</span>
            <div class="i-ri-arrow-right-line" />
          </div>
        </div>
      </div>

      <!-- Empty state for filter -->
      <div v-else-if="bucketlist.length > 0" class="text-center py-12">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
          <div class="i-ri-filter-line text-3xl text-slate-300 dark:text-slate-600" />
        </div>
        <p class="text-slate-500 dark:text-slate-400">
          {{ filter === 'todo' ? t('bucketlist.no_todo') : t('bucketlist.no_done') }}
        </p>
      </div>

      <!-- Empty state -->
      <div v-else class="text-center py-20">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
          <div class="i-ri-list-check-2 text-4xl text-slate-300 dark:text-slate-600" />
        </div>
        <p class="text-slate-500 dark:text-slate-400">{{ t('bucketlist.empty') }}</p>
        <p class="text-sm text-slate-400 dark:text-slate-500 mt-2">
          {{ t('bucketlist.empty_hint') }}
        </p>
      </div>
    </div>

    <!-- Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="selectedItem"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          @click.self="closeModal"
        >
          <div class="glass-modal max-w-md w-full">
            <!-- Close button -->
            <button
              class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 dark:bg-slate-700/50 flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition-colors z-10"
              @click="closeModal"
            >
              <div class="i-ri-close-line text-lg" />
            </button>

            <div class="p-6">
              <!-- Status badge -->
              <div class="flex items-center gap-2 mb-4">
                <span
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                  :class="[
                    selectedItem.done
                      ? 'bg-rose-500/10 dark:bg-rose-500/20 text-rose-500'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                  ]"
                >
                  <div :class="selectedItem.done ? 'i-ri-check-line' : 'i-ri-time-line'" />
                  {{ selectedItem.done ? t('bucketlist.completed') : t('bucketlist.pending') }}
                </span>
                <span
                  v-if="selectedItem.priority"
                  class="text-xs px-2 py-0.5 rounded-full"
                  :class="{
                    'bg-red-100 dark:bg-red-900/30 text-red-500': selectedItem.priority === 'high',
                    'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600': selectedItem.priority === 'normal',
                    'bg-slate-100 dark:bg-slate-700 text-slate-500': selectedItem.priority === 'low',
                  }"
                >
                  {{ selectedItem.priority === 'high' ? t('bucketlist.priority_high') : selectedItem.priority === 'normal' ? t('bucketlist.priority_normal') : t('bucketlist.priority_low') }}
                </span>
              </div>

              <!-- Title -->
              <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                {{ selectedItem.title }}
              </h2>

              <!-- Date info -->
              <div class="space-y-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
                <div v-if="selectedItem.done && selectedItem.completed_date" class="flex items-center gap-2">
                  <div class="i-ri-calendar-check-line" />
                  <span>{{ t('bucketlist.completed_on') }} {{ selectedItem.completed_date }}</span>
                </div>
                <div v-if="!selectedItem.done && selectedItem.target_date" class="flex items-center gap-2">
                  <div class="i-ri-calendar-line" />
                  <span>{{ t('bucketlist.target_date') }}: {{ selectedItem.target_date }}</span>
                </div>
                <div v-if="selectedItem.date" class="flex items-center gap-2">
                  <div class="i-ri-add-circle-line" />
                  <span>{{ t('bucketlist.added_on') }} {{ selectedItem.date }}</span>
                </div>
              </div>

              <!-- Content -->
              <div v-if="selectedItem.excerpt" class="prose dark:prose-invert max-w-none mb-6">
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {{ selectedItem.excerpt }}
                </p>
              </div>

              <!-- View full post -->
              <RouterLink
                v-if="selectedItem.path"
                :to="selectedItem.path"
                class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors"
                @click="closeModal"
              >
                <span>{{ t('bucketlist.view_full_post') }}</span>
                <div class="i-ri-arrow-right-line" />
              </RouterLink>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
.glass-card {
  @apply rounded-2xl 
         bg-white/70 dark:bg-slate-800/70 
         backdrop-blur-xl 
         border border-white/50 dark:border-slate-600/30 
         shadow-xl shadow-rose-500/5 
         transition-all duration-300
         hover:shadow-2xl hover:shadow-rose-500/10
         hover:-translate-y-0.5;
}

.glass-modal {
  @apply relative rounded-2xl 
         bg-white/90 dark:bg-slate-800/90 
         backdrop-blur-xl 
         border border-white/50 dark:border-slate-600/30 
         shadow-2xl;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
  
  > div {
    transform: scale(0.95) translateY(10px);
  }
}
</style>
