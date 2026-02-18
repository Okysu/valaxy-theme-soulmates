import type { DefaultTheme } from 'valaxy'

export namespace SoulmatesTheme {
  export type Config = ThemeConfig
  export type Partner = {
    name: string
    avatar: string
  }
}

/**
 * Theme Config for Soulmates
 * Minimal config - content is managed via markdown posts in folders
 */
export interface ThemeConfig extends DefaultTheme.Config {
  /**
   * Couple configuration
   */
  couple: {
    /**
     * Partner 1 (left side by default)
     */
    partner1: SoulmatesTheme.Partner
    /**
     * Partner 2 (right side by default)
     */
    partner2: SoulmatesTheme.Partner
    /**
     * Love start date (format: YYYY-MM-DD)
     * @example '2023-05-20'
     */
    startDate: string
    /**
     * Reverse avatar positions
     * @default false
     */
    reverseAvatars: boolean
  }

  /**
   * Primary color
   * @default '#f43f5e' (rose-500)
   */
  colors: {
    primary: string
  }

  /**
   * Navigation tabs
   */
  nav: NavItem[]

  /**
   * Footer configuration
   */
  footer: Partial<{
    since: number
    icon: {
      name: string
      animated: boolean
      color: string
      url: string
      title: string
    }
    powered: boolean
  }>
}

/**
 * Milestone Frontmatter
 * Create markdown files in pages/posts/milestones/
 */
export interface MilestoneFrontMatter {
  title: string
  date: string
  /**
   * Milestone specific date (e.g., anniversary date)
   */
  milestone_date?: string
  /**
   * Importance level: high, normal
   */
  importance?: 'high' | 'normal'
  /**
   * Cover image
   */
  cover?: string
  /**
   * Location
   */
  location?: string
  /**
   * Category for grouping
   */
  category?: string
}

/**
 * Gallery Frontmatter
 * Create markdown files in pages/posts/gallery/
 */
export interface GalleryFrontMatter {
  title: string
  date: string
  /**
   * Image source
   */
  image: string
  /**
   * Image alt text
   */
  alt?: string
  /**
   * Location where photo was taken
   */
  location?: string
  /**
   * Photographer
   */
  photographer?: string
}

/**
 * Bucketlist Frontmatter
 * Create markdown files in pages/posts/bucketlist/
 */
export interface BucketlistFrontMatter {
  title: string
  date?: string
  /**
   * Whether completed
   */
  done?: boolean
  /**
   * Date completed
   */
  completed_date?: string
  /**
   * Target date
   */
  target_date?: string
  /**
   * Priority: high, normal, low
   */
  priority?: 'high' | 'normal' | 'low'
}

export interface NavItem {
  text: string
  link: string
  icon?: string
}

export type ThemeUserConfig = Partial<ThemeConfig>
