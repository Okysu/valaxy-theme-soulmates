<script lang="ts" setup>
import type { Post } from 'valaxy'
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useMilestones } from '../composables'

const { t } = useI18n()
const milestones = useMilestones()

// Modal state
const selectedMilestone = ref<Post | null>(null)

const openModal = (milestone: Post) => {
  selectedMilestone.value = milestone
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedMilestone.value = null
  document.body.style.overflow = ''
}

// Keyboard navigation
onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && selectedMilestone.value) {
      closeModal()
    }
  })
})
</script>

<template>
  <div class="sm-milestones min-h-screen py-24 px-4 sm:px-6">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <div
          class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 mb-4">
          <div class="i-ri-calendar-event-fill text-3xl text-rose-500" />
        </div>
        <h1 class="text-3xl font-bold text-slate-800 dark:text-slate-100">
          {{ t('milestones.title') }}
        </h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2">{{ t('milestones.subtitle') }}</p>
      </div>

      <!-- Timeline -->
      <div v-if="milestones.length > 0" class="relative">
        <!-- Timeline line -->
        <div
          class="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-300 via-rose-400 to-rose-500 dark:from-rose-700 dark:via-rose-600 dark:to-rose-700" />

        <div class="space-y-8">
          <div v-for="(milestone, index) in milestones" :key="index" class="relative flex items-start"
            :class="index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'">
            <!-- Timeline dot -->
            <div
              class="absolute left-4 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-rose-500 border-4 border-white dark:border-slate-900 shadow-lg z-10" />

            <!-- Content card -->
            <div class="ml-12 sm:ml-0 sm:w-[calc(50%-2rem)] glass-card cursor-pointer group"
              :class="index % 2 === 0 ? 'sm:mr-auto sm:pr-8' : 'sm:ml-auto sm:pl-8'" @click="openModal(milestone)">
              <!-- Date badge -->
              <div
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 dark:bg-rose-500/20 text-rose-500 text-xs font-medium mb-3">
                <div class="i-ri-calendar-line" />
                {{ milestone.milestone_date || milestone.date }}
              </div>

              <!-- Title -->
              <h3
                class="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-rose-500 transition-colors">
                {{ milestone.title }}
              </h3>

              <!-- Category & Importance -->
              <div class="flex items-center gap-2 mb-3">
                <span v-if="milestone.category"
                  class="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {{ milestone.category }}
                </span>
                <span v-if="milestone.importance === 'high'"
                  class="text-xs px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500">
                  {{ t('milestones.importance_high') }}
                </span>
              </div>

              <!-- Excerpt -->
              <p v-if="milestone.excerpt" class="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">
                {{ milestone.excerpt }}
              </p>

              <!-- Preview image -->
              <div v-if="milestone.cover" class="mt-3 rounded-xl overflow-hidden">
                <img :src="milestone.cover" :alt="String(milestone.title || '')"
                  class="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300">
              </div>

              <!-- Click hint -->
              <div
                class="flex items-center gap-1 text-xs text-rose-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>{{ t('milestones.view_details') }}</span>
                <div class="i-ri-arrow-right-line" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div v-else class="text-center py-20">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
          <div class="i-ri-calendar-heart-line text-4xl text-slate-300 dark:text-slate-600" />
        </div>
        <p class="text-slate-500 dark:text-slate-400">{{ t('milestones.empty') }}</p>
        <p class="text-sm text-slate-400 dark:text-slate-500 mt-2">
          {{ t('milestones.empty_hint') }}
        </p>
      </div>
    </div>

    <!-- Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="selectedMilestone"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          @click.self="closeModal">
          <div class="glass-modal max-w-lg w-full max-h-[80vh] overflow-y-auto">
            <!-- Close button -->
            <button
              class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/50 dark:bg-slate-700/50 flex items-center justify-center text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 transition-colors z-10"
              @click="closeModal">
              <div class="i-ri-close-line text-lg" />
            </button>

            <!-- Cover image -->
            <div v-if="selectedMilestone.cover" class="rounded-t-2xl overflow-hidden">
              <img :src="selectedMilestone.cover" :alt="String(selectedMilestone.title || '')"
                class="w-full h-48 object-cover">
            </div>

            <div class="p-6">
              <!-- Date & Category -->
              <div class="flex items-center gap-2 mb-3">
                <span
                  class="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-500/10 dark:bg-rose-500/20 text-rose-500 text-xs font-medium">
                  <div class="i-ri-calendar-line" />
                  {{ selectedMilestone.milestone_date || selectedMilestone.date }}
                </span>
                <span v-if="selectedMilestone.category"
                  class="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {{ selectedMilestone.category }}
                </span>
              </div>

              <!-- Title -->
              <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                {{ selectedMilestone.title }}
              </h2>

              <!-- Location -->
              <div v-if="selectedMilestone.location"
                class="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-4">
                <div class="i-ri-map-pin-line" />
                <span>{{ selectedMilestone.location }}</span>
              </div>

              <!-- Content -->
              <div v-if="selectedMilestone.excerpt" class="prose dark:prose-invert max-w-none">
                <p class="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {{ selectedMilestone.excerpt }}
                </p>
              </div>

              <!-- View full post -->
              <RouterLink v-if="selectedMilestone.path" :to="selectedMilestone.path"
                class="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-rose-500 text-white text-sm font-medium hover:bg-rose-600 transition-colors"
                @click="closeModal">
                <span>{{ t('milestones.view_full_post') }}</span>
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
  @apply p-5 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl border border-white/50 dark:border-slate-600/30 shadow-xl shadow-rose-500/5 transition-all duration-300 hover:shadow-2xl hover:shadow-rose-500/10 hover:-translate-y-1;
}

.glass-modal {
  @apply relative rounded-2xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl border border-white/50 dark:border-slate-600/30 shadow-2xl;
}

.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  >div {
    transform: scale(0.95) translateY(10px);
  }
}
</style>
