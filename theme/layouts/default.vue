<template>
  <div class="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 text-slate-800 dark:text-slate-200 font-sans selection:bg-rose-200 dark:selection:bg-rose-800 antialiased">
    <SoulmatesNav />

    <main class="min-h-screen">
      <slot>
        <RouterView />
      </slot>
    </main>

    <SoulmatesFooter />
  </div>
</template>

<style lang="scss">
/* Prevent layout shift from scrollbar */
html {
  overflow-y: scroll;
  scrollbar-gutter: stable;
}

/* Alternative: Always show scrollbar track */
body {
  scrollbar-gutter: stable both-edges;
}
</style>
