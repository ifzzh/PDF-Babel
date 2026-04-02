<template>
  <div class="space-y-5">
    <!-- Mode Selection Tabs -->
    <div class="flex gap-2 p-1 bg-paper-100 rounded-xl">
      <button
        v-for="mode in modes"
        :key="mode"
        class="flex-1 py-2.5 px-4 text-sm font-medium rounded-lg transition-all duration-200"
        :class="selectedMode === mode
          ? 'bg-white text-ink-950 shadow-sm'
          : 'text-ink-500 hover:text-ink-700'
        "
        @click="selectedMode = mode"
      >
        <span class="flex items-center justify-center gap-2">
          <svg v-if="mode === 'platform'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
          <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          {{ mode === 'platform' ? 'Platform' : 'Custom API' }}
        </span>
      </button>
    </div>

    <!-- Platform Selection -->
    <div v-if="selectedMode === 'platform'" class="space-y-3">
      <label class="text-sm font-medium text-ink-700">Select Translation Platform</label>

      <div v-if="availableChannels.platform.length > 0" class="space-y-2">
        <div
          v-for="channel in availableChannels.platform"
          :key="channel.id"
          class="relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200"
          :class="selectedChannelId === channel.id
            ? 'border-amber-400 bg-amber-50/30'
            : 'border-paper-200 hover:border-paper-300 hover:bg-paper-50'
          "
          @click="channel.enabled && selectPlatform(channel.id)"
        >
          <!-- Radio indicator -->
          <div class="w-5 h-5 rounded-full border-2 flex items-center justify-center mr-4 shrink-0"
            :class="selectedChannelId === channel.id
              ? 'border-amber-500'
              : 'border-paper-300'
            "
          >
            <div v-if="selectedChannelId === channel.id"
              class="w-2.5 h-2.5 rounded-full bg-amber-500"
            />
          </div>

          <!-- Channel info -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2">
              <span class="font-medium text-ink-950">{{ channel.label }}</span>
              <span v-if="!channel.enabled"
                class="text-[10px] px-2 py-0.5 bg-ink-100 text-ink-500 rounded-full uppercase tracking-wide"
              >
                {{ channel.disabled_reason || 'Disabled' }}
              </span>
            </div>
          </div>

          <!-- Selected indicator -->
          <svg v-if="selectedChannelId === channel.id"
            class="w-5 h-5 text-amber-500 ml-2"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
          >
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      </div>

      <div v-else class="text-center py-8 bg-paper-50 rounded-xl border border-dashed border-paper-300">
        <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-paper-100 flex items-center justify-center">
          <svg class="w-6 h-6 text-paper-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
            <line x1="8" y1="21" x2="16" y2="21"/>
            <line x1="12" y1="17" x2="12" y2="21"/>
          </svg>
        </div>
        <p class="text-sm text-ink-500">No platform channels configured</p>
      </div>
    </div>

    <!-- Custom API Selection -->
    <div v-else class="space-y-4">
      <div v-if="!selectedCustomChannelId">
        <label class="text-sm font-medium text-ink-700 mb-3 block">Select Provider</label>

        <div class="space-y-2">
          <div
            v-for="channel in availableChannels.custom"
            :key="channel.id"
            class="p-4 rounded-xl border border-paper-200 hover:border-amber-400 hover:bg-amber-50/20 cursor-pointer transition-all duration-200 flex items-center justify-between group"
            @click="selectCustomChannel(channel)"
          >
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-lg bg-paper-100 group-hover:bg-amber-100 flex items-center justify-center transition-colors">
                <svg class="w-5 h-5 text-ink-500 group-hover:text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div>
                <p class="font-medium text-ink-950">{{ channel.label }}</p>
                <p v-if="channel.openai_compatible" class="text-xs text-ink-400">OpenAI Compatible API</p>
              </div>
            </div>

            <svg class="w-5 h-5 text-ink-300 group-hover:text-amber-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Custom API Form -->
      <div v-else class="space-y-4">
        <div class="flex items-center justify-between pb-4 border-b border-paper-100">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <svg class="w-5 h-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <h4 class="font-medium text-ink-950">{{ selectedCustomChannelLabel }}</h4>
              <p class="text-xs text-ink-400">Configure API credentials</p>
            </div>
          </div>
          <button
            @click="resetCustomSelection"
            class="p-2 hover:bg-paper-100 rounded-lg text-ink-400 hover:text-ink-600 transition-colors"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div class="space-y-4">
          <div v-for="field in currentCustomFields" :key="field.key">
            <label class="block text-sm font-medium text-ink-700 mb-2">
              {{ field.label }}
              <span v-if="field.required" class="text-rust-500 ml-1">*</span>
            </label>
            <input
              v-model="customFormData[field.key]"
              :type="field.secret ? 'password' : 'text'"
              :placeholder="field.placeholder || `Enter ${field.label.toLowerCase()}`"
              class="input-elegant"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { fetchChannels } from '../api';
import type { ChannelResponse, Channel, ChannelField } from '../types';

const emit = defineEmits(['update:source']);

const modes = ['platform', 'custom'] as const;
type Mode = typeof modes[number];

const selectedMode = ref<Mode>('platform');
const availableChannels = ref<ChannelResponse>({ platform: [], custom: [], unsupported: [] });

// Selections
const selectedChannelId = ref<string>('');
const selectedCustomChannelId = ref<string>('');
const selectedCustomChannelLabel = ref<string>('');
const currentCustomFields = ref<ChannelField[]>([]);
const customFormData = ref<Record<string, any>>({});

// Initialize
onMounted(async () => {
  try {
    const res = await fetchChannels();
    availableChannels.value = res.data;
    selectDefaultPlatform();
  } catch (e) {
    console.error('Failed to load channels', e);
  }
});

// Logic
const selectDefaultPlatform = () => {
  const existing = availableChannels.value.platform.find(
    channel => channel.id === selectedChannelId.value && channel.enabled
  );
  const fallback = existing || availableChannels.value.platform.find(channel => channel.enabled);

  if (fallback) {
    selectPlatform(fallback.id);
  } else {
    emit('update:source', null);
  }
};

const selectPlatform = (id: string) => {
  selectedChannelId.value = id;
  emit('update:source', { mode: 'platform', channel_id: id });
};

const selectCustomChannel = (channel: Channel) => {
  selectedCustomChannelId.value = channel.id;
  selectedCustomChannelLabel.value = channel.label;
  currentCustomFields.value = channel.fields || [];
  customFormData.value = {};
};

const resetCustomSelection = () => {
  selectedCustomChannelId.value = '';
  customFormData.value = {};
  emit('update:source', null);
};

// Watch Custom Form changes
watch(customFormData, (newVal) => {
  if (selectedMode.value === 'custom' && selectedCustomChannelId.value) {
    emit('update:source', {
      mode: 'custom',
      channel_id: selectedCustomChannelId.value,
      credentials: { ...newVal }
    });
  }
}, { deep: true });

// Watch mode switch
watch(selectedMode, (mode) => {
  if (mode === 'platform') {
    selectedCustomChannelId.value = '';
    selectedCustomChannelLabel.value = '';
    currentCustomFields.value = [];
    customFormData.value = {};
    selectDefaultPlatform();
    return;
  }

  selectedChannelId.value = '';
  resetCustomSelection();
});
</script>
