<template>
  <div class="h-[calc(100vh-64px)] flex overflow-hidden bg-paper-50" @mousemove="handleResize" @mouseup="stopResize" @mouseleave="stopResize">

    <!-- Left Panel: Configuration Steps -->
    <aside
      class="h-full flex flex-col bg-white border-r border-paper-200 z-10 shrink-0 relative"
      :style="{ width: sidebarWidth + 'px' }"
    >
      <!-- Resizer Handle -->
      <div
        class="absolute right-0 top-0 bottom-0 w-1.5 cursor-col-resize hover:bg-amber-400/50 active:bg-amber-500 transition-colors z-50 flex items-center justify-center group"
        @mousedown.prevent="startResize"
      >
        <div class="w-0.5 h-12 bg-paper-300 group-hover:bg-amber-400 rounded-full transition-colors"></div>
      </div>

      <!-- Scrollable Content -->
      <div class="flex-1 overflow-y-auto">
        <!-- Hero Section -->
        <div class="px-8 pt-8 pb-6 border-b border-paper-100">
          <h1 class="font-display text-display-md text-ink-950 mb-2">
            New Translation
          </h1>
          <p class="text-ink-500 text-sm font-body">
            Transform your documents across languages while preserving their essence.
          </p>
        </div>

        <!-- Steps -->
        <div class="p-8 space-y-8">

          <!-- Step 1: Upload -->
          <section class="animate-fade-in animate-stagger-1">
            <div class="flex items-center gap-3 mb-4">
              <div class="step-number" :class="{ active: step >= 1, completed: file }">
                <span v-if="!file">1</span>
                <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div>
                <h2 class="font-display font-semibold text-ink-950">Upload Document</h2>
                <p class="text-xs text-ink-400 mt-0.5">Select a PDF to translate</p>
              </div>
            </div>

            <div class="pl-11">
              <UploadCard @select="handleFileSelect" />
            </div>
          </section>

          <!-- Step 2: Translation Source -->
          <section class="animate-fade-in animate-stagger-2" :class="{ 'opacity-50 pointer-events-none': !file }">
            <div class="flex items-center gap-3 mb-4">
              <div class="step-number" :class="{ active: step >= 2, completed: source }">
                <span v-if="!source">2</span>
                <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div>
                <h2 class="font-display font-semibold text-ink-950">Translation Engine</h2>
                <p class="text-xs text-ink-400 mt-0.5">Choose your provider</p>
              </div>
            </div>

            <div class="pl-11">
              <SourceSelector @update:source="handleSourceUpdate" />
            </div>
          </section>

          <!-- Step 3: Options -->
          <section class="animate-fade-in animate-stagger-3" :class="{ 'opacity-50 pointer-events-none': !source }">
            <div class="flex items-center gap-3 mb-4">
              <div class="step-number" :class="{ active: step >= 3 }">
                3
              </div>
              <div>
                <h2 class="font-display font-semibold text-ink-950">Configuration</h2>
                <p class="text-xs text-ink-400 mt-0.5">Fine-tune the translation</p>
              </div>
            </div>

            <div class="pl-11">
              <OptionsForm @update:options="handleOptionsUpdate" />
            </div>
          </section>

        </div>
      </div>

      <!-- Fixed Footer - Action Buttons -->
      <div class="p-6 border-t border-paper-200 bg-paper-50/95 backdrop-blur-sm shrink-0 z-20 space-y-3">
        <button
          @click="submitJob"
          :disabled="!canSubmit || job.status === 'running' || job.status === 'queued'"
          class="btn-primary w-full group"
        >
          <span v-if="job.status === 'running'" class="flex items-center gap-2">
            <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Translating...
          </span>
          <span v-else-if="job.status === 'queued'" class="flex items-center gap-2">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            Queued...
          </span>
          <span v-else class="flex items-center gap-2">
            Start Translation
            <svg class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </span>
        </button>

        <button
          v-if="['running', 'queued'].includes(job.status)"
          @click="cancel"
          class="btn-secondary w-full text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200 hover:border-red-300"
        >
          Cancel Task
        </button>
      </div>
    </aside>

    <!-- Right Panel: Workspace / Preview -->
    <main class="flex-1 h-full overflow-hidden bg-paper-50 flex flex-col relative">

      <!-- Empty State -->
      <div v-if="!file" class="flex-1 flex flex-col items-center justify-center p-12">
        <div class="max-w-md text-center">
          <!-- Decorative illustration -->
          <div class="w-48 h-48 mx-auto mb-8 relative">
            <svg viewBox="0 0 200 200" class="w-full h-full text-paper-300">
              <!-- Document outline -->
              <rect x="40" y="30" width="120" height="140" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <!-- Text lines -->
              <line x1="60" y1="60" x2="140" y2="60" stroke="currentColor" stroke-width="1.5"/>
              <line x1="60" y1="80" x2="140" y2="80" stroke="currentColor" stroke-width="1.5"/>
              <line x1="60" y1="100" x2="100" y2="100" stroke="currentColor" stroke-width="1.5"/>
              <line x1="60" y1="120" x2="140" y2="120" stroke="currentColor" stroke-width="1.5"/>
              <line x1="60" y1="140" x2="120" y2="140" stroke="currentColor" stroke-width="1.5"/>
              <!-- Translation arrow -->
              <path d="M150 160 L170 160 M165 155 L170 160 L165 165" fill="none" stroke="#d4884d" stroke-width="2"/>
              <!-- Language indicators -->
              <text x="55" y="175" font-family="Playfair Display" font-size="10" fill="#9a9182">EN</text>
              <text x="155" y="175" font-family="Playfair Display" font-size="10" fill="#d4884d">中文</text>
            </svg>
          </div>

          <h2 class="font-display text-display-sm text-ink-950 mb-3">
            Ready to translate
          </h2>
          <p class="text-ink-500 leading-relaxed mb-8">
            Upload a PDF document to get started. We support academic papers, reports, and books—preserving formatting while translating content.
          </p>

          <!-- Feature highlights -->
          <div class="grid grid-cols-3 gap-4 text-center">
            <div class="p-4 rounded-lg bg-white border border-paper-200">
              <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-sage-100 text-sage-600 flex items-center justify-center">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <p class="text-xs font-medium text-ink-600">Preserves Layout</p>
            </div>
            <div class="p-4 rounded-lg bg-white border border-paper-200">
              <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </div>
              <p class="text-xs font-medium text-ink-600">Bilingual Output</p>
            </div>
            <div class="p-4 rounded-lg bg-white border border-paper-200">
              <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-rust-100 text-rust-600 flex items-center justify-center">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <p class="text-xs font-medium text-ink-600">Fast Processing</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Workspace Panel when file is selected -->
      <WorkspacePanel
        v-else
        :source-file="file"
        :result-files="files"
        :job="job"
        class="flex-1"
      />

    </main>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import UploadCard from '../components/UploadCard.vue';
import OptionsForm from '../components/OptionsForm.vue';
import SourceSelector from '../components/SourceSelector.vue';
import WorkspacePanel from '../components/WorkspacePanel.vue';
import { useJob } from '../composables/useJob';

const file = ref<File | null>(null);
const options = ref<any>({});
const source = ref<any>(null);

const { job, files, startJob, cancel } = useJob();

// Sidebar resize logic
const sidebarWidth = ref(420);
const isResizing = ref(false);

const startResize = () => {
  isResizing.value = true;
  document.body.style.cursor = 'col-resize';
  document.body.style.userSelect = 'none';
};

const handleResize = (e: MouseEvent) => {
  if (!isResizing.value) return;
  const newWidth = e.clientX;
  if (newWidth > 300 && newWidth < 600) {
    sidebarWidth.value = newWidth;
  }
};

const stopResize = () => {
  if (isResizing.value) {
    isResizing.value = false;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }
};

const handleFileSelect = (f: File | null) => {
  file.value = f;
};

const handleOptionsUpdate = (opts: any) => {
  options.value = opts;
};

const handleSourceUpdate = (src: any) => {
  source.value = src;
};

const canSubmit = computed(() => {
  return file.value && source.value;
});

const step = computed(() => {
  if (!file.value) return 1;
  if (!source.value) return 2;
  return 3;
});

const submitJob = () => {
  if (file.value && canSubmit.value) {
    startJob(file.value, options.value, source.value);
  }
};
</script>
