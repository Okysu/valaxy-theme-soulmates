<script lang="ts" setup>
import type { Post } from 'valaxy'
import { onMounted, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGallery } from '../composables'

const { t } = useI18n()
const gallery = useGallery()

// Lightbox state
const selectedImage = ref<number | null>(null)

const openLightbox = (index: number) => {
  selectedImage.value = index
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  selectedImage.value = null
  document.body.style.overflow = ''
}

const prevImage = () => {
  if (selectedImage.value !== null && gallery.value.length > 0) {
    selectedImage.value = (selectedImage.value - 1 + gallery.value.length) % gallery.value.length
  }
}

const nextImage = () => {
  if (selectedImage.value !== null && gallery.value.length > 0) {
    selectedImage.value = (selectedImage.value + 1) % gallery.value.length
  }
}

// Keyboard navigation
onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (selectedImage.value !== null) {
      if (e.key === 'Escape')
        closeLightbox()
      if (e.key === 'ArrowLeft')
        prevImage()
      if (e.key === 'ArrowRight')
        nextImage()
    }
  })
})

// Get current image for lightbox
const currentImage = computed(() => {
  if (selectedImage.value !== null && gallery.value[selectedImage.value]) {
    return gallery.value[selectedImage.value]
  }
  return null
})
</script>

<template>
  <div class="sm-gallery min-h-screen py-24 px-4 sm:px-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-12">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 mb-4">
          <div class="i-ri-camera-lens-fill text-3xl text-rose-500" />
        </div>
        <h1 class="text-3xl font-bold text-slate-800 dark:text-slate-100">
          {{ t('gallery.title') }}
        </h1>
        <p class="text-slate-500 dark:text-slate-400 mt-2">{{ t('gallery.subtitle') }}</p>
      </div>

      <!-- Gallery Grid -->
      <div v-if="gallery.length > 0" class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="(item, index) in gallery"
          :key="index"
          class="aspect-square glass-card overflow-hidden cursor-pointer group"
          @click="openLightbox(index)"
        >
          <div class="w-full h-full overflow-hidden relative">
            <img
              :src="item.image"
              :alt="String(item.alt || item.title || '')"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <!-- Overlay -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div class="absolute bottom-0 left-0 right-0 p-4">
                <p v-if="item.title" class="text-white text-sm font-medium truncate">
                  {{ item.title }}
                </p>
                <div class="flex items-center gap-2 text-white/70 text-xs mt-1">
                  <span v-if="item.location" class="flex items-center gap-1">
                    <div class="i-ri-map-pin-line" />
                    {{ item.location }}
                  </span>
                </div>
              </div>
            </div>
            <!-- Zoom icon -->
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div class="i-ri-zoom-in-line text-white text-lg" />
            </div>
          </div>
        </div>
      </div>

      <!-- Empty state -->
      <div v-else class="text-center py-20">
        <div class="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
          <div class="i-ri-camera-lens-line text-4xl text-slate-300 dark:text-slate-600" />
        </div>
        <p class="text-slate-500 dark:text-slate-400">{{ t('gallery.empty') }}</p>
        <p class="text-sm text-slate-400 dark:text-slate-500 mt-2">
          {{ t('gallery.empty_hint') }}
        </p>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="selectedImage !== null && currentImage"
          class="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center"
          @click.self="closeLightbox"
        >
          <!-- Close button -->
          <button
            class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors z-10"
            @click="closeLightbox"
          >
            <div class="i-ri-close-line text-xl" />
          </button>

          <!-- Navigation buttons -->
          <button
            class="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors"
            @click="prevImage"
          >
            <div class="i-ri-arrow-left-s-line text-2xl" />
          </button>
          <button
            class="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-colors"
            @click="nextImage"
          >
            <div class="i-ri-arrow-right-s-line text-2xl" />
          </button>

          <!-- Image container -->
          <div class="max-w-5xl max-h-[85vh] px-4">
            <img
              :src="currentImage.image"
              :alt="String(currentImage.alt || currentImage.title || '')"
              class="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl"
            >
            
            <!-- Info panel -->
            <div v-if="currentImage.title || currentImage.location" class="glass-info mt-4 p-4 rounded-xl">
              <div class="flex items-center justify-between">
                <div>
                  <h3 v-if="currentImage.title" class="text-white font-medium">
                    {{ currentImage.title }}
                  </h3>
                  <div class="flex items-center gap-3 text-white/50 text-sm mt-1">
                    <span v-if="currentImage.location" class="flex items-center gap-1">
                      <div class="i-ri-map-pin-line" />
                      {{ currentImage.location }}
                    </span>
                    <span v-if="currentImage.date" class="flex items-center gap-1">
                      <div class="i-ri-calendar-line" />
                      {{ currentImage.date }}
                    </span>
                  </div>
                </div>
                <!-- Counter -->
                <div class="text-white/30 text-sm">
                  {{ selectedImage + 1 }} / {{ gallery.length }}
                </div>
              </div>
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
         hover:shadow-2xl hover:shadow-rose-500/10;
}

.glass-info {
  @apply bg-white/10 backdrop-blur-xl border border-white/10;
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: all 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
  
  img {
    transform: scale(0.95);
  }
}
</style>
