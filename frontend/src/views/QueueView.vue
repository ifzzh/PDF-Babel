<template>
  <div class="max-w-6xl mx-auto px-6 py-12">
    <!-- Page Header -->
    <div class="mb-12">
      <div class="flex items-center gap-3 mb-4">
        <router-link
          to="/"
          class="p-2 -ml-2 hover:bg-paper-100 rounded-lg text-ink-400 hover:text-ink-600 transition-colors"
        >
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </router-link>
        <div class="h-6 w-px bg-paper-300"></div>
        <span class="text-sm font-medium text-ink-400 uppercase tracking-wider">Operations</span>
      </div>

      <div class="flex items-end justify-between">
        <div>
          <h1 class="font-display text-display-lg text-ink-950 mb-3">
            Task Queue
          </h1>
          <p class="text-ink-500 max-w-xl">
            Monitor and manage your translation jobs. View progress, queue status, and system capacity.
          </p>
        </div>

        <div class="flex items-center gap-4">
          <!-- System Status Indicators -->
          <div class="flex items-center gap-3 text-sm">
            <div class="flex items-center gap-2 px-3 py-1.5 bg-sage-50 text-sage-700 rounded-full border border-sage-200">
              <span class="w-2 h-2 rounded-full bg-sage-500 animate-pulse"></span>
              <span class="font-medium">System Online</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Overview -->
    <div class="grid grid-cols-4 gap-4 mb-8">
      <div class="card-paper p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <span class="text-sm text-ink-400">Queued</span>
        </div>
        <p class="font-display text-2xl text-ink-950">{{ queue.queued.length }}</p>
      </div>

      <div class="card-paper p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
          <span class="text-sm text-ink-400">Running</span>
        </div>
        <p class="font-display text-2xl text-ink-950">{{ queue.running.length }}</p>
      </div>

      <div class="card-paper p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-sage-50 text-sage-600 flex items-center justify-center">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <span class="text-sm text-ink-400">Active</span>
        </div>
        <p class="font-display text-2xl text-ink-950">{{ activeCount }}</p>
      </div>

      <div class="card-paper p-5">
        <div class="flex items-center gap-3 mb-2">
          <div class="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 5h14v14H5z"/>
              <path d="M9 9h6v6H9z"/>
            </svg>
          </div>
          <span class="text-sm text-ink-400">Max Parallel</span>
        </div>
        <p class="font-display text-2xl text-ink-950">{{ queue.max_running }}</p>
      </div>
    </div>

    <!-- Queue Panel -->
    <div class="card-paper">
      <div class="p-6 border-b border-paper-100">
        <h2 class="font-display text-lg text-ink-950">Active Jobs</h2>
        <p class="text-sm text-ink-400 mt-1">Manage running and queued translation tasks</p>
      </div>
      <div class="p-6">
        <QueuePanel @refresh="loadOverview" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { fetchQueue } from '../api';
import QueuePanel from '../components/QueuePanel.vue';
import type { QueueResponse } from '../types';

const queue = ref<QueueResponse>({
  max_running: 0,
  running: [],
  queued: [],
});
const activeCount = computed(() => queue.value.running.length + queue.value.queued.length);

let pollInterval: ReturnType<typeof setInterval> | null = null;

const loadOverview = async () => {
  try {
    const res = await fetchQueue();
    queue.value = res.data;
  } catch (e) {
    console.error('Failed to load queue overview', e);
  }
};

onMounted(() => {
  loadOverview();
  pollInterval = setInterval(loadOverview, 5000);
});

onUnmounted(() => {
  if (pollInterval) {
    clearInterval(pollInterval);
  }
});
</script>
