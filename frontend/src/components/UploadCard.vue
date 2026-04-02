<template>
  <div
    class="upload-zone p-6"
    :class="{
      'active': isDragging,
      'border-red-400 bg-red-50/50': error
    }"
    @dragenter.prevent="isDragging = true"
    @dragover.prevent="isDragging = true"
    @dragleave.prevent="isDragging = false"
    @drop.prevent="handleDrop"
    @click="triggerFileInput"
  >
    <input
      type="file"
      ref="fileInput"
      class="hidden"
      accept=".pdf"
      @change="handleFileSelect"
    >

    <!-- Selected File State -->
    <div v-if="selectedFile" class="flex items-center gap-4">
      <!-- File icon with decorative border -->
      <div class="w-14 h-14 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
        <svg class="w-7 h-7 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      </div>

      <!-- File info -->
      <div class="flex-1 min-w-0">
        <p class="font-medium text-ink-950 truncate" :title="selectedFile.name">
          {{ selectedFile.name }}
        </p>
        <p class="text-sm text-ink-400 mt-0.5">
          {{ formatSize(selectedFile.size) }}
        </p>
      </div>

      <!-- Remove button -->
      <button
        @click.stop="clearFile"
        class="p-2 hover:bg-paper-100 rounded-lg transition-colors shrink-0"
      >
        <svg class="w-5 h-5 text-ink-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-4">
      <!-- Upload icon with animation -->
      <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-paper-100 flex items-center justify-center group-hover:bg-amber-50 transition-colors">
        <svg
          class="w-8 h-8 text-ink-400"
          :class="{ 'animate-bounce': isDragging }"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      </div>

      <p class="font-medium text-ink-700 mb-1">
        {{ isDragging ? 'Drop your PDF here' : 'Click to upload PDF' }}
      </p>
      <p class="text-sm text-ink-400">
        or drag and drop
      </p>

      <!-- Decorative file type hint -->
      <div class="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-paper-100 text-xs text-ink-400">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
        </svg>
        PDF files only
      </div>
    </div>

    <!-- Error message -->
    <p v-if="error" class="text-red-600 text-sm mt-3 text-center">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['select']);
const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);
const selectedFile = ref<File | null>(null);
const error = ref('');

const formatSize = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const validateFile = (file: File) => {
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    error.value = 'Please upload a PDF file';
    return false;
  }
  if (file.size > 50 * 1024 * 1024) {
    error.value = 'File size must be under 50MB';
    return false;
  }
  error.value = '';
  return true;
};

const handleFile = (file: File) => {
  if (validateFile(file)) {
    selectedFile.value = file;
    emit('select', file);
  }
};

const handleDrop = (e: DragEvent) => {
  isDragging.value = false;
  if (e.dataTransfer?.files.length) {
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }
};

const handleFileSelect = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (input.files?.length) {
    const file = input.files[0];
    if (file) handleFile(file);
  }
};

const triggerFileInput = () => fileInput.value?.click();

const clearFile = () => {
  selectedFile.value = null;
  if (fileInput.value) fileInput.value.value = '';
  emit('select', null);
};
</script>
