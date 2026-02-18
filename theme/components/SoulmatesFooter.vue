<script lang="ts" setup>
import { useSiteConfig } from 'valaxy'
import { useI18n } from 'vue-i18n'
import { useThemeConfig } from '../composables'
import { computed } from 'vue';

defineProps<{
  class?: string
}>()

const { t } = useI18n()
const siteConfig = useSiteConfig()
const themeConfig = useThemeConfig()

const year = computed(() => {
  const since = themeConfig.value.footer?.since
  const now = new Date().getFullYear()
  return since && since !== now ? `${since} - ${now}` : now
})
</script>

<template>
  <footer :class="[$props.class, 'py-6 text-center text-sm text-slate-400 dark:text-slate-500']">
    <div class="flex items-center justify-center gap-2">
      <span v-if="themeConfig.footer?.icon" class="inline-flex items-center">
        <div
          :class="[themeConfig.footer.icon.name, { 'animate-pulse': themeConfig.footer.icon.animated }]"
          :style="{ color: themeConfig.footer.icon.color }"
        />
      </span>
      <span>© {{ year }} {{ siteConfig.author?.name || 'Soulmates' }}</span>
    </div>

    <div v-if="themeConfig.footer?.powered" class="mt-2 text-xs opacity-60">
      {{ t('footer.powered_by') }}
      <a href="https://github.com/YunYouJun/valaxy" target="_blank" rel="noopener" class="text-rose-500 hover:text-rose-600">
        Valaxy
      </a>
      {{ t('footer.and') }}
      <a href="https://github.com/Okysu/valaxy-theme-soulmates" target="_blank" rel="noopener" class="text-rose-500 hover:text-rose-600">
        Soulmates
      </a>
    </div>
  </footer>
</template>
