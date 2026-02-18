import type { ResolvedValaxyOptions } from 'valaxy'
import type { Plugin } from 'vite'
import type { ThemeConfig } from '../types'

/**
 * Default Config for Soulmates Theme
 */
export const defaultThemeConfig: ThemeConfig = {
  valaxyDarkOptions: {
    circleTransition: true,
  },

  couple: {
    partner1: {
      name: 'Partner 1',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    },
    partner2: {
      name: 'Partner 2',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anya',
    },
    startDate: '2023-05-20',
    reverseAvatars: false,
  },

  colors: {
    primary: '#f43f5e',
  },

  nav: [
    { text: '首页', link: '/', icon: 'i-ri-heart-3-fill' },
    { text: '大事件', link: '/milestones', icon: 'ri-calendar-event-fill' },
    { text: '照片集', link: '/gallery', icon: 'i-ri-camera-lens-fill' },
    { text: '愿望清单', link: '/bucketlist', icon: 'i-ri-list-check' },
  ],

  footer: {
    since: 2023,
    icon: {
      name: 'i-ri-heart-fill',
      animated: true,
      color: '#f43f5e',
      url: '',
      title: 'Love',
    },
    powered: true,
  },
}

// write a vite plugin
// https://vitejs.dev/guide/api-plugin.html
export function themePlugin(options: ResolvedValaxyOptions<ThemeConfig>): Plugin {
  const themeConfig = options.config.themeConfig || {}

  return {
    name: 'valaxy-theme-soulmates',

    config() {
      return {
        css: {
          preprocessorOptions: {
            scss: {
              additionalData: `$c-primary: ${themeConfig.colors?.primary || '#f43f5e'} !default;`,
            },
          },
        },

        valaxy: {},
      }
    },
  }
}

/**
 * generateSafelist by config
 * @param themeConfig
 */
export function generateSafelist(themeConfig: ThemeConfig) {
  const safelist: string[] = [
    // Navigation icons
    'i-ri-heart-3-fill',
    'i-ri-calendar-heart-fill',
    'i-ri-camera-lens-fill',
    'i-ri-list-check',
    // Theme icons
    'i-ri-settings-3-line',
    'i-ri-sun-line',
    'i-ri-moon-line',
    'i-ri-heart-fill',
    'i-ri-camera-line',
    'i-ri-arrow-right-s-line',
    'i-ri-arrow-left-s-line',
    'i-ri-check-line',
    'i-ri-close-line',
    // Animation classes
    'animate-pulse',
    'animate-blob',
  ]

  // Add nav icons from config
  if (themeConfig.nav) {
    themeConfig.nav.forEach((item) => {
      if (item.icon) {
        safelist.push(item.icon)
      }
    })
  }

  // Add footer icon
  if (themeConfig.footer?.icon?.name) {
    safelist.push(themeConfig.footer.icon.name)
  }

  return safelist
}
