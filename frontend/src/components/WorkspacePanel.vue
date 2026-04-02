<template>
  <div class="flex h-full overflow-hidden bg-paper-100">
    <!-- Left Sidebar: File List -->
    <div class="w-72 flex-shrink-0 border-r border-paper-200 bg-paper-50 flex flex-col">
      <!-- Header -->
      <div class="px-5 py-4 border-b border-paper-200">
        <h3 class="font-display font-semibold text-ink-800 text-sm tracking-wide">Documents</h3>
      </div>

      <div class="flex-1 overflow-y-auto p-4 space-y-6">
        <!-- Source Files -->
        <div v-if="sourceFile">
          <h4 class="px-2 mb-2 text-xs font-semibold text-ink-400 uppercase tracking-wider">Source</h4>
          <button
            @click="selectFile({ type: 'source', file: sourceFile })"
            class="w-full text-left p-3 rounded-xl text-sm transition-all duration-200 group"
            :class="isActive('source')
              ? 'bg-amber-100/50 text-amber-900 border border-amber-200'
              : 'bg-white border border-paper-200 hover:border-amber-300 text-ink-700'
            "
          >
            <div class="flex items-center gap-3">
              <span class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                :class="isActive('source') ? 'bg-amber-200 text-amber-700' : 'bg-paper-100 text-ink-400 group-hover:bg-amber-50 group-hover:text-amber-600'"
              >
                <FileText class="w-5 h-5" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="font-medium truncate">{{ sourceFile.name }}</p>
                <p class="text-xs text-ink-400 mt-0.5">{{ formatSize(sourceFile.size) }}</p>
              </div>
            </div>
          </button>
        </div>

        <!-- Result Files -->
        <div v-if="filteredResultFiles && filteredResultFiles.length > 0">
          <h4 class="px-2 mb-2 text-xs font-semibold text-ink-400 uppercase tracking-wider">Results</h4>
          <div class="space-y-2">
            <button
              v-for="file in filteredResultFiles"
              :key="file.file_id"
              @click="selectFile({ type: 'result', file: file })"
              class="w-full text-left p-3 rounded-xl text-sm transition-all duration-200"
              :class="isActive('result', file.file_id)
                ? 'bg-sage-100/50 text-sage-900 border border-sage-200'
                : 'bg-white border border-paper-200 hover:border-sage-300 text-ink-700'
              "
            >
              <div class="flex items-center gap-3">
                <span class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  :class="file.type === 'glossary'
                    ? (isActive('result', file.file_id) ? 'bg-rust-100 text-rust-600' : 'bg-paper-100 text-ink-400')
                    : (isActive('result', file.file_id) ? 'bg-sage-200 text-sage-700' : 'bg-paper-100 text-ink-400')"
                >
                  <BookOpen v-if="file.type === 'glossary'" class="w-5 h-5" />
                  <FileText v-else class="w-5 h-5" />
                </span>
                <div class="min-w-0 flex-1">
                  <p class="font-medium truncate">{{ file.filename }}</p>
                  <p class="text-xs text-ink-400 mt-0.5">{{ formatSize(file.size) }}</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        <!-- Empty state -->
        <div v-else-if="job.status === 'idle'" class="text-center py-8 px-4">
          <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-paper-100 flex items-center justify-center">
            <FileOutput class="w-6 h-6 text-paper-400" />
          </div>
          <p class="text-sm text-ink-400">Results will appear here</p>
        </div>
      </div>

      <!-- Bottom Progress -->
      <div class="shrink-0 p-5 border-t border-paper-200 bg-white">
        <CircularStageProgress
          :stages="job.stages"
          :current-stage-name="job.stageName"
          :current-stage-progress="job.stageProgress"
          :overall-progress="job.overallProgress"
          :status="job.status"
          :size="160"
          :stroke-width="8"
        />
      </div>
    </div>

    <!-- Main Preview Area -->
    <div class="flex-1 min-w-0 flex flex-col bg-paper-100 relative overflow-hidden">
      <!-- Top Bar -->
      <div v-if="activeItem" class="bg-white border-b border-paper-200 px-5 py-3 flex items-center justify-between shadow-soft z-10 h-14">
        <!-- Left: Filename -->
        <div class="flex-1 min-w-0 mr-4">
          <h3 class="font-medium text-sm text-ink-800 truncate flex items-center gap-2" :title="activeItem.file.name || activeItem.file.filename">
            <span v-if="activeItem.type === 'source'" class="badge badge-amber text-[10px]">Source</span>
            <span v-else class="badge badge-sage text-[10px]">Result</span>
            {{ activeItem.file.name || activeItem.file.filename }}
          </h3>
        </div>

        <!-- Center: Controls -->
        <div class="flex items-center gap-3">
          <!-- Fit Mode -->
          <button
            @click="toggleFitMode"
            class="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors bg-white hover:bg-paper-50 text-ink-600 border-paper-200"
          >
            <Maximize2 v-if="fitMode === 'height'" class="w-3.5 h-3.5 text-amber-500" />
            <Minimize2 v-else class="w-3.5 h-3.5 text-amber-500" />
            <span>{{ fitMode === 'height' ? 'Fit Height' : 'Fit Width' }}</span>
          </button>

          <!-- Zoom Controls -->
          <div class="flex items-center gap-1 border border-paper-200 rounded-lg p-0.5 bg-paper-50">
            <button @click="zoomOut" class="p-1.5 hover:bg-white rounded-md text-ink-500 hover:text-ink-700 transition-colors">
              <Minus class="w-3.5 h-3.5" />
            </button>

            <div class="relative flex items-center px-2">
              <input
                v-model.lazy="zoomInputValue"
                @change="handleZoomInput"
                type="text"
                class="w-10 text-center text-xs font-mono bg-transparent outline-none text-ink-700"
              >
              <span class="text-[10px] text-ink-400">%</span>
            </div>

            <button @click="zoomIn" class="p-1.5 hover:bg-white rounded-md text-ink-500 hover:text-ink-700 transition-colors">
              <Plus class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center gap-2 flex-1 justify-end">
          <button
            @click="goToHistory"
            class="p-2 text-ink-400 hover:text-ink-600 hover:bg-paper-100 rounded-lg transition-colors"
            title="View Full Detail"
          >
            <Maximize2 class="w-4 h-4" />
          </button>

          <a
            :href="activeUrl"
            :download="activeItem.file.name || activeItem.file.filename"
            class="btn-secondary text-xs !py-2 !px-4"
          >
            <Download class="w-3.5 h-3.5 mr-1.5" />
            Download
          </a>
        </div>
      </div>

      <!-- Preview Content -->
      <div class="flex-1 relative w-full h-full">
        <UnifiedPreview
          v-if="activeItem"
          :file="activeItem.file"
          :url="activeUrl || undefined"
          :file-name="activeItem.file.name || activeItem.file.filename"
          v-model:scale="zoomLevel"
          v-model:fitMode="fitMode"
          @update:baseScale="(val) => baseScale = val"
        />
        <div v-else class="w-full h-full flex flex-col items-center justify-center text-ink-400">
          <div class="w-24 h-24 mb-6 rounded-2xl bg-paper-200 flex items-center justify-center">
            <Eye class="w-10 h-10 text-paper-400" />
          </div>
          <p class="font-display text-lg text-ink-500 mb-1">Select a file to preview</p>
          <p class="text-sm text-ink-400">Your document will be displayed here</p>
        </div>
      </div>
    </div>
  </div>

  <!-- Fullscreen Modal -->
  <PreviewModal
    :is-open="isModalOpen"
    :file="activeItem?.file"
    :url="activeUrl || ''"
    @close="isModalOpen = false"
  />
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  FileText, BookOpen, FileOutput, Maximize2, Minimize2,
  Minus, Plus, Download, Eye
} from 'lucide-vue-next';
import type { JobFile } from '../types';
import CircularStageProgress from './CircularStageProgress.vue';
import PreviewModal from './PreviewModal.vue';
import UnifiedPreview from './UnifiedPreview.vue';

const props = defineProps<{
  sourceFile: File | null;
  resultFiles: JobFile[];
  job: any;
}>();

const router = useRouter();
const objectUrls = new Set<string>();

interface ActiveItem {
  type: 'source' | 'result';
  file: any;
}

const isModalOpen = ref(false);
const activeItem = ref<ActiveItem | null>(null);

const goToHistory = () => {
  if (props.job && props.job.id) {
    router.push({ name: 'task-detail', params: { id: props.job.id } });
  }
};

// Zoom State
const zoomLevel = ref(1.0);
const fitMode = ref<'width' | 'height' | 'manual'>('height');
const zoomInputValue = ref('100');
const baseScale = ref(1.0);

watch([zoomLevel, baseScale], () => {
  const pct = (zoomLevel.value / baseScale.value) * 100;
  zoomInputValue.value = Math.round(pct).toString();
});

const handleZoomInput = () => {
  const val = parseFloat(zoomInputValue.value);
  if (!isNaN(val)) {
    const targetScale = (val / 100) * baseScale.value;
    zoomLevel.value = Math.min(Math.max(targetScale, 0.1), 5.0);
    if (fitMode.value !== 'manual') fitMode.value = 'manual';
  } else {
    const pct = (zoomLevel.value / baseScale.value) * 100;
    zoomInputValue.value = Math.round(pct).toString();
  }
};

const zoomIn = () => {
  const step = 0.1 * baseScale.value;
  zoomLevel.value = Math.min(zoomLevel.value + step, 5.0);
  if (fitMode.value !== 'manual') fitMode.value = 'manual';
};

const zoomOut = () => {
  const step = 0.1 * baseScale.value;
  zoomLevel.value = Math.max(zoomLevel.value - step, 0.1);
  if (fitMode.value !== 'manual') fitMode.value = 'manual';
};

const toggleFitMode = () => {
  fitMode.value = fitMode.value === 'height' ? 'width' : 'height';
};

const filteredResultFiles = computed(() => {
  if (!props.resultFiles) return [];
  return props.resultFiles.filter(f => f.type !== 'original');
});

const activeUrl = computed(() => {
  if (!activeItem.value) return null;

  if (activeItem.value.type === 'source') {
    const url = URL.createObjectURL(activeItem.value.file);
    objectUrls.add(url);
    return url;
  } else {
    return activeItem.value.file.url;
  }
});

const selectFile = (item: ActiveItem) => {
  activeItem.value = item;
};

const isActive = (type: string, id?: string) => {
   if (!activeItem.value) return false;
   if (activeItem.value.type !== type) return false;
   if (type === 'result') {
     return activeItem.value.file.file_id === id;
   }
   return true;
};

const formatSize = (bytes?: number) => {
  if (bytes === undefined) return '';
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

watch(() => props.sourceFile, (newFile) => {
  if (newFile) {
    selectFile({ type: 'source', file: newFile });
  } else {
    activeItem.value = null;
  }
}, { immediate: true });

onUnmounted(() => {
  objectUrls.forEach(url => URL.revokeObjectURL(url));
  objectUrls.clear();
});
</script>
