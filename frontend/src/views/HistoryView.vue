<template>
  <div class="max-w-6xl mx-auto px-6 py-12">
    <!-- Page Header -->
    <div class="mb-12">
      <div class="flex items-center gap-3 mb-4">
        <router-link
          to="/"
          class="p-2 -ml-2 hover:bg-paper-100 rounded-lg text-ink-400 hover:text-ink-600 transition-colors"
        >
          <ArrowLeft class="w-5 h-5" />
        </router-link>
        <div class="h-6 w-px bg-paper-300"></div>
        <span class="text-sm font-medium text-ink-400 uppercase tracking-wider">Archive</span>
      </div>

      <div class="flex items-end justify-between">
        <div>
          <h1 class="font-display text-display-lg text-ink-950 mb-3">
            Translation History
          </h1>
          <p class="text-ink-500 max-w-xl">
            Browse and download your previously translated documents. All files are stored locally.
          </p>
        </div>

        <button
          @click="refreshHistory"
          class="btn-secondary"
          :disabled="loading"
        >
          <RefreshCw class="w-4 h-4 mr-2" :class="{ 'animate-spin': loading }" />
          Refresh
        </button>
      </div>
    </div>

    <!-- History List -->
    <div class="card-paper overflow-hidden">
      <div class="p-6 border-b border-paper-100">
        <h2 class="font-display text-lg text-ink-950">Recent Translations</h2>
      </div>

      <HistoryList
        ref="historyRef"
        @select="viewDetails"
      />
    </div>

    <!-- Detail Modal -->
    <Transition name="modal">
      <div
        v-if="selectedJobId"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-ink-950/40 backdrop-blur-sm"
          @click="selectedJobId = ''"
        ></div>

        <!-- Modal -->
        <div class="relative bg-paper-50 rounded-2xl shadow-lifted w-full max-w-3xl max-h-[90vh] flex flex-col animate-slide-up">
          <!-- Header -->
          <div class="p-6 border-b border-paper-200 flex justify-between items-center">
            <div>
              <h3 class="font-display text-xl text-ink-950">Translation Results</h3>
              <p class="text-sm text-ink-400 mt-1">Job ID: {{ selectedJobId.slice(0, 8) }}</p>
            </div>
            <button
              @click="selectedJobId = ''"
              class="p-2 hover:bg-paper-100 rounded-lg transition-colors"
            >
              <X class="w-5 h-5 text-ink-400" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 overflow-y-auto">
            <div v-if="loadingFiles" class="text-center py-12">
              <div class="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
              <p class="text-ink-500">Loading files...</p>
            </div>

            <ResultList
              v-else
              :files="jobFiles"
              @preview="openPreview"
            />
          </div>
        </div>
      </div>
    </Transition>

    <!-- PDF Preview Modal -->
    <PreviewModal
      :isOpen="!!previewFile"
      :file="previewFile"
      :url="previewFile?.url || ''"
      :jobId="selectedJobId"
      @close="previewFile = null"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ArrowLeft, RefreshCw, X } from 'lucide-vue-next';
import HistoryList from '../components/HistoryList.vue';
import ResultList from '../components/ResultList.vue';
import PreviewModal from '../components/PreviewModal.vue';
import { fetchJobFiles } from '../api';
import type { JobFile } from '../types';

const loading = ref(false);
const historyRef = ref<{ loadHistory: () => Promise<void> } | null>(null);
const selectedJobId = ref('');
const loadingFiles = ref(false);
const jobFiles = ref<JobFile[]>([]);
const previewFile = ref<JobFile | null>(null);

const refreshHistory = async () => {
  loading.value = true;
  try {
    await historyRef.value?.loadHistory();
  } finally {
    loading.value = false;
  }
};

const viewDetails = async (id: string) => {
  selectedJobId.value = id;
  loadingFiles.value = true;
  try {
    const res = await fetchJobFiles(id);
    jobFiles.value = res.data;
  } catch (e) {
    alert('Failed to load files');
  } finally {
    loadingFiles.value = false;
  }
};

const openPreview = (file: JobFile) => {
  previewFile.value = file;
};
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
