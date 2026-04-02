<template>
  <div class="rounded-xl bg-white border border-paper-200 overflow-hidden transition-all duration-200 hover:border-paper-300">
    <button
      @click="toggle"
      class="w-full flex items-center justify-between px-4 py-3.5 bg-paper-50/50 hover:bg-paper-100/50 transition-colors text-left group"
    >
      <span class="text-sm font-medium text-ink-800 flex items-center gap-2">
        <slot name="icon"></slot>
        {{ title }}
        <slot name="header-extra"></slot>
      </span>
      <svg
        class="w-4 h-4 text-ink-400 transition-transform duration-200 group-hover:text-ink-600"
        :class="{ 'rotate-180': isOpen }"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </button>

    <div
      v-show="isOpen"
      class="border-t border-paper-100 p-4 bg-white"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
  title: string;
  defaultOpen?: boolean;
}>();

const isOpen = ref(props.defaultOpen ?? false);

const toggle = () => {
  isOpen.value = !isOpen.value;
};
</script>
