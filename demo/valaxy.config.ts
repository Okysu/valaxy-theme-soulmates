import type { ThemeConfig } from 'valaxy-theme-soulmates'
import { defineConfig } from 'valaxy'

/**
 * User Config
 * Content (milestones, gallery, bucketlist) is managed via markdown posts
 * Create posts in pages/posts/ with specific layouts
 */
export default defineConfig<ThemeConfig>({
  theme: 'soulmates',

  themeConfig: {
    couple: {
      partner1: {
        name: '小于',
        avatar: 'https://q2.qlogo.cn/headimg_dl?dst_uin=1042346699&spec=100',
      },
      partner2: {
        name: '小李',
        avatar: 'https://q2.qlogo.cn/headimg_dl?dst_uin=2478843800&spec=100',
      },
      startDate: '2025-04-25T11:30:00',
      reverseAvatars: false,
    },

    nav: [
      { text: '首页', link: '/', icon: 'i-ri-heart-3-fill' },
      { text: '大事件', link: '/milestones', icon: 'i-ri-calendar-event-fill' },
      { text: '照片集', link: '/gallery', icon: 'i-ri-camera-lens-fill' },
      { text: '愿望清单', link: '/bucketlist', icon: 'i-ri-list-check' },
    ],

    footer: {
      since: 2023,
    },
  },
})
