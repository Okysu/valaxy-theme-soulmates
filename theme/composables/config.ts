import type { ThemeConfig } from '../types'
import type { Post } from 'valaxy'
import { useConfig, useSiteStore } from 'valaxy'
import { computed } from 'vue'

/**
 * getThemeConfig
 * 获取主题配置，带有类型约束
 */
export function useThemeConfig<T = ThemeConfig>() {
  const config = useConfig<T>()
  return computed(() => config!.value.themeConfig)
}

/**
 * useCoupleConfig
 * 获取情侣配置
 */
export function useCoupleConfig() {
  const themeConfig = useThemeConfig()
  return computed(() => themeConfig.value.couple)
}

/**
 * 根据路径判断内容类型
 */
export function getContentType(path: string): 'milestone' | 'gallery' | 'bucketlist' | 'post' {
  if (path.includes('/milestones/')) return 'milestone'
  if (path.includes('/gallery/')) return 'gallery'
  if (path.includes('/bucketlist/')) return 'bucketlist'
  return 'post'
}

/**
 * usePostsByPath
 * 根据文件夹路径获取文章列表
 */
export function usePostsByPath(folder: string) {
  const site = useSiteStore()
  return computed(() => {
    return site.postList.filter((post: Post) => 
      post.path && post.path.includes(`/${folder}/`)
    )
  })
}

/**
 * useMilestones
 * 获取大事件列表 (posts/milestones/)
 */
export function useMilestones() {
  const site = useSiteStore()
  return computed(() => {
    const milestones = site.postList.filter((post: Post) => 
      post.path && post.path.includes('/milestones/')
    )
    // 按日期倒序排列
    return milestones.sort((a: Post, b: Post) => {
      const dateA = new Date((a as any).milestone_date || a.date || 0).getTime()
      const dateB = new Date((b as any).milestone_date || b.date || 0).getTime()
      return dateB - dateA
    })
  })
}

/**
 * useGallery
 * 获取照片集 (posts/gallery/)
 */
export function useGallery() {
  const site = useSiteStore()
  return computed(() => {
    const gallery = site.postList.filter((post: Post) => 
      post.path && post.path.includes('/gallery/')
    )
    // 按日期倒序排列
    return gallery.sort((a: Post, b: Post) => {
      const dateA = new Date(a.date || 0).getTime()
      const dateB = new Date(b.date || 0).getTime()
      return dateB - dateA
    })
  })
}

/**
 * useBucketlist
 * 获取愿望清单 (posts/bucketlist/)
 */
export function useBucketlist() {
  const site = useSiteStore()
  return computed(() => {
    const bucketlist = site.postList.filter((post: Post) => 
      post.path && post.path.includes('/bucketlist/')
    )
    // 已完成的放后面，未完成的按优先级排序
    return bucketlist.sort((a: Post, b: Post) => {
      // done 的放后面
      if ((a as any).done !== (b as any).done) {
        return (a as any).done ? 1 : -1
      }
      // 同状态按优先级
      const priorityOrder = { high: 0, normal: 1, low: 2 }
      const pa = priorityOrder[(a as any).priority as keyof typeof priorityOrder] ?? 1
      const pb = priorityOrder[(b as any).priority as keyof typeof priorityOrder] ?? 1
      return pa - pb
    })
  })
}

/**
 * useBucketlistStats
 * 获取愿望清单统计
 */
export function useBucketlistStats() {
  const bucketlist = useBucketlist()
  return computed(() => {
    const total = bucketlist.value.length
    const completed = bucketlist.value.filter((item: Post) => (item as any).done).length
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0
    return { total, completed, percent }
  })
}

/**
 * useRegularPosts
 * 获取普通文章列表（不在 milestones/gallery/bucketlist 文件夹中的）
 */
export function useRegularPosts() {
  const site = useSiteStore()
  return computed(() => {
    return site.postList.filter((post: Post) => {
      if (!post.path) return false
      const path = post.path
      return !path.includes('/milestones/') && 
             !path.includes('/gallery/') && 
             !path.includes('/bucketlist/')
    })
  })
}
