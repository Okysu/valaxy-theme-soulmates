<p align="center">
Valaxy-Theme-Soulmates<sup><em>💕</em></sup>
</p>

> A romantic couple theme for [Valaxy](https://github.com/YunYouJun/valaxy). Record your love story with style.

## Features

- 💕 **Couple Timer** - Real-time love counter showing days, hours, minutes, and seconds together
- 👫 **Dual Avatars** - Display both partners' avatars with names
- 📅 **Milestones** - Create timeline events via markdown posts
- 📷 **Gallery** - Photo album with lightbox support via markdown posts
- ✅ **Bucket List** - Track wishes via markdown posts
- 🌙 **Dark Mode** - Beautiful dark mode with smooth transitions
- 📱 **Responsive** - Works great on all devices
- 🎨 **Modern Design** - Glassmorphism effects, smooth animations
- 🌍 **i18n** - Built-in Chinese and English support

## Installation

### Method 1: Git Submodule (Recommended)

```bash
# Add as a git submodule
git submodule add https://github.com/Okysu/valaxy-theme-soulmates.git themes/soulmates
```

### Method 2: Clone

```bash
# Clone into your themes folder
git clone https://github.com/Okysu/valaxy-theme-soulmates.git themes/soulmates
```

### Update

```bash
# If using git submodule
git submodule update --remote themes/soulmates
```

## Configuration

Add to your `valaxy.config.ts`:

```ts
import type { ThemeConfig } from 'valaxy-theme-soulmates'
import { defineConfig } from 'valaxy'

export default defineConfig<ThemeConfig>({
  theme: 'soulmates',

  themeConfig: {
    // Couple configuration
    couple: {
      partner1: {
        name: 'Your Name',
        avatar: 'https://your-avatar-url.com/avatar1.png',
      },
      partner2: {
        name: 'Partner Name',
        avatar: 'https://your-avatar-url.com/avatar2.png',
      },
      startDate: '2023-05-20', // When you started dating
      reverseAvatars: false,   // Swap avatar positions
    },

    // Navigation tabs
    nav: [
      { text: '首页', link: '/', icon: 'i-ri-heart-3-fill' },
      { text: '大事件', link: '/milestones', icon: 'i-ri-calendar-heart-fill' },
      { text: '照片集', link: '/gallery', icon: 'i-ri-camera-lens-fill' },
      { text: '愿望清单', link: '/bucketlist', icon: 'i-ri-list-check' },
    ],
  },
})
```

## Creating Content

Content is organized by folder structure. Create files in the appropriate folders:

```
pages/posts/
├── milestones/    # 大事件 - Important dates
│   ├── first-date.md
│   └── anniversary.md
├── gallery/       # 照片集 - Photo albums
│   ├── trip-tokyo.md
│   └── beach-sunset.md
├── bucketlist/    # 愿望清单 - Wish list
│   ├── see-aurora.md
│   └── travel-world.md
└── *.md           # Regular blog posts
```

### Milestones (大事件)

Create markdown files in `pages/posts/milestones/`:

```markdown
---
title: 我们在一起的第一个纪念日
date: 2024-05-20
milestone_date: 2023-05-20
importance: high
category: 纪念日
location: 咖啡馆
---

在那个阳光明媚的下午，我们决定一起走下去...
```

**Frontmatter fields:**
- `milestone_date` - The actual event date (optional)
- `importance: high | normal` - Visual priority
- `category` - Group milestones by category
- `location` - Where it happened

### Gallery (照片集)

Create markdown files in `pages/posts/gallery/`:

```markdown
---
title: 东京塔下的合影
date: 2024-01-15
image: https://example.com/photo.jpg
alt: 东京塔夜景
location: 东京，日本
photographer: 路人帮忙拍的
---

我们的第一次出国旅行，在东京塔下留下了这张合影。
```

**Frontmatter fields:**
- `image` - Image URL (required)
- `alt` - Alt text
- `location` - Where photo was taken
- `photographer` - Who took the photo

### Bucket List (愿望清单)

Create markdown files in `pages/posts/bucketlist/`:

```markdown
---
title: 去北极看一次极光
date: 2023-05-20
done: false
target_date: 2025年内
priority: high
---

听说北极光很美，想和你一起去看。
```

**Frontmatter fields:**
- `done: boolean` - Whether completed
- `completed_date` - Date when completed
- `target_date` - Target date
- `priority: high | normal | low` - Sort priority

## Development

```bash
# Install dependencies
pnpm i

# Start dev server
pnpm dev

# Build demo
pnpm build
```

## Pages

### Home (`/`)
Full-screen love timer with couple avatars.

### Milestones (`/milestones`)
Timeline view of important dates. Auto-populated from `pages/posts/milestones/`.

### Gallery (`/gallery`)
Photo gallery with lightbox support. Auto-populated from `pages/posts/gallery/`.

### Bucket List (`/bucketlist`)
Track wishes with progress indicator. Auto-populated from `pages/posts/bucketlist/`.

## Customization

### Primary Color

```ts
themeConfig: {
  colors: {
    primary: '#f43f5e', // rose-500 by default
  },
}
```

### Footer

```ts
themeConfig: {
  footer: {
    since: 2023,
    powered: true,
  },
}
```

### i18n (Internationalization)

The theme supports multiple languages. Available locales:

- `zh-CN` - Chinese (Simplified) - default
- `en` - English

To change the language, configure in your `valaxy.config.ts`:

```ts
export default defineConfig<ThemeConfig>({
  theme: 'soulmates',
  lang: 'en', // or 'zh-CN'
  // ...
})
```

## Project Structure

```
theme/
├── components/           # Vue components
│   ├── SoulmatesNav.vue      # Floating navigation pill
│   ├── SoulmatesTimer.vue    # Love counter timer
│   ├── SoulmatesCouple.vue   # Dual avatar display
│   └── SoulmatesFooter.vue   # Footer component
├── layouts/              # Page layouts
│   ├── home.vue              # Full-screen home page
│   ├── default.vue           # Default layout with nav
│   ├── post.vue              # Post detail layout
│   └── 404.vue               # 404 error page
├── pages/                # Route pages
│   ├── milestones.vue        # Timeline page
│   ├── gallery.vue           # Photo gallery page
│   └── bucketlist.vue        # Bucket list page
├── composables/          # Vue composables
│   └── config.ts             # Theme config helpers
├── locales/              # i18n translations
│   ├── zh-CN.yml             # Chinese
│   └── en.yml                # English
├── types/                # TypeScript definitions
└── node/                 # Node.js module entry
```

## Thanks

Built with ❤️ using:

- [Valaxy](https://github.com/YunYouJun/valaxy) - Modern static blog framework
- [Vue 3](https://vuejs.org/) - The Progressive JavaScript Framework
- [UnoCSS](https://unocss.dev/) - Instant On-demand Atomic CSS Engine

## License

MIT License © 2024-PRESENT
