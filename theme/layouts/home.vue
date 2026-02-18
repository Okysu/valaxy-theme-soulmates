<template>
  <div class="sm-home h-screen overflow-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
    <!-- Fixed Navigation -->
    <SoulmatesNav />

    <!-- Background Decorations -->
    <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-rose-200 dark:bg-rose-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob" />
    <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
    <div class="absolute top-1/2 right-1/3 w-48 h-48 bg-rose-300 dark:bg-rose-800 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

    <!-- Main Content -->
    <div class="h-full flex flex-col items-center justify-center relative z-10 px-4 pt-20 pb-16">
      <SoulmatesCouple />
      <SoulmatesTimer />
    </div>

    <!-- Footer -->
    <SoulmatesFooter class="absolute bottom-0 left-0 right-0" />
  </div>
</template>

<style lang="scss" scoped>
.sm-home {
  position: relative;
}

// Blob animations
@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}
</style>
