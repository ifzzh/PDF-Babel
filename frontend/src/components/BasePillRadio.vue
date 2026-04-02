<template>
  <button
    type="button"
    class="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200 select-none group"
    :class="[
      modelValue === value
        ? 'bg-amber-100 text-amber-800 border-amber-300'
        : 'bg-white text-ink-600 border-paper-200 hover:bg-paper-50 hover:border-paper-300'
    ]"
    @click="select"
  >
    <!-- Radio indicator -->
    <div class="w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0"
      :class="modelValue === value ? 'border-amber-500' : 'border-paper-300'"
    >
      <div v-if="modelValue === value" class="w-1.5 h-1.5 rounded-full bg-amber-500" />
    </div>

    <span>{{ label }}</span>

    <!-- Tooltip -->
    <div
      v-if="desc"
      class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 text-xs text-white bg-ink-800 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none z-[100] w-max max-w-[220px] text-center normal-case font-normal leading-relaxed"
    >
      {{ desc }}
      <!-- Arrow -->
      <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-ink-800"></div>
    </div>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: string | number | boolean;
  value: string | number | boolean;
  label: string;
  desc?: string;
}>();

const emit = defineEmits(['update:modelValue']);

const select = () => {
  emit('update:modelValue', props.value);
};
</script>
