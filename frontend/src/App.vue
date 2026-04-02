<template>
  <div class="min-h-screen bg-paper-50 text-ink-950 font-body">
    <!-- Header -->
    <header class="fixed top-0 left-0 right-0 z-50 bg-paper-50/95 backdrop-blur-sm border-b border-paper-200">
      <div class="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-3 group">
          <!-- Logo mark with geometric typography motif -->
          <div class="relative w-10 h-10 flex items-center justify-center">
            <svg viewBox="0 0 40 40" class="w-full h-full">
              <!-- Outer ring -->
              <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="1.5" class="text-paper-300 group-hover:text-amber-400 transition-colors duration-300"/>
              <!-- Inner decorative - stylized B/P letters intersecting -->
              <path d="M12 12 h6 a4 4 0 0 1 4 4 a4 4 0 0 1 -4 4 h-6 z M12 20 h7 a5 5 0 0 1 5 5 a5 5 0 0 1 -5 5 h-7 z"
                    fill="currentColor" class="text-ink-950"/>
              <!-- Translation motif - horizontal lines -->
              <line x1="8" y1="20" x2="12" y2="20" stroke="currentColor" stroke-width="1.5" class="text-amber-500"/>
              <line x1="32" y1="20" x2="28" y2="20" stroke="currentColor" stroke-width="1.5" class="text-amber-500"/>
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="font-display font-bold text-lg tracking-tight text-ink-950">PDF Babel</span>
            <span class="text-[10px] uppercase tracking-[0.2em] text-ink-400 font-medium">The Art of Translation</span>
          </div>
        </router-link>

        <!-- Navigation -->
        <nav class="flex items-center gap-1">
          <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
            <span class="flex items-center gap-2">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              Translate
            </span>
          </router-link>
          <router-link to="/history" class="nav-link" :class="{ active: $route.path === '/history' }">
            <span class="flex items-center gap-2">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              History
            </span>
          </router-link>
          <router-link to="/queue" class="nav-link" :class="{ active: $route.path === '/queue' }">
            <span class="flex items-center gap-2">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"/>
              </svg>
              Queue
            </span>
          </router-link>
        </nav>

        <!-- Right side - Version & Status -->
        <div class="flex items-center gap-4">
          <!-- Connection status -->
          <div class="flex items-center gap-2 text-xs text-ink-400">
            <span class="w-2 h-2 rounded-full bg-sage-500 animate-pulse-soft"/>
            <span class="font-medium tracking-wide uppercase">Online</span>
          </div>
          <div class="text-xs font-mono text-ink-300">v0.1</div>
        </div>
      </div>
    </header>

    <!-- Main content with top padding for fixed header -->
    <main class="pt-16 min-h-screen">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Global Queue Rail (Floating) -->
    <QueueRail />

    <!-- Decorative footer element -->
    <footer class="border-t border-paper-200 bg-paper-100/50 py-8 mt-auto">
      <div class="max-w-[1600px] mx-auto px-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <span class="font-display text-ink-400 text-sm">PDF Babel</span>
            <span class="text-paper-400">|</span>
            <span class="text-xs text-ink-400">Translating documents with elegance</span>
          </div>
          <div class="flex items-center gap-6 text-xs text-ink-400">
            <a href="#" class="hover:text-ink-600 transition-colors">Documentation</a>
            <a href="#" class="hover:text-ink-600 transition-colors">GitHub</a>
            <a href="#" class="hover:text-ink-600 transition-colors">Report Issue</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import QueueRail from './components/QueueRail.vue';
</script>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
