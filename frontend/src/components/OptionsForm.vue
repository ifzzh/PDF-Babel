<template>
  <div class="space-y-5">
    <!-- Language Selection -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-ink-700 mb-2 flex items-center gap-1.5">
          <Languages class="w-4 h-4 text-ink-400" />
          Source Language
          <InfoTooltip :text="OPTIONS_META.lang_in.desc" />
        </label>
        <div class="input-elegant !bg-paper-100 !cursor-not-allowed flex items-center">
          <span class="uppercase font-mono text-sm font-medium">{{ form.lang_in }}</span>
          <span class="ml-auto text-xs text-ink-400">Auto-detected</span>
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium text-ink-700 mb-2 flex items-center gap-1.5">
          <Languages class="w-4 h-4 text-ink-400" />
          Target Language
          <InfoTooltip :text="OPTIONS_META.lang_out.desc" />
        </label>
        <select v-model="form.lang_out" class="input-elegant">
          <option value="zh">Chinese (中文)</option>
          <option value="en">English</option>
          <option value="ja">Japanese (日本語)</option>
          <option value="ko">Korean (한국어)</option>
          <option value="es">Spanish (Español)</option>
          <option value="fr">French (Français)</option>
          <option value="de">German (Deutsch)</option>
        </select>
      </div>
    </div>

    <!-- Page Range -->
    <div>
      <label class="block text-sm font-medium text-ink-700 mb-2 flex items-center gap-1.5">
        <FileStack class="w-4 h-4 text-ink-400" />
        Pages (Optional)
        <InfoTooltip :text="OPTIONS_META.pages.desc" />
      </label>
      <input
        v-model="form.pages"
        type="text"
        placeholder="e.g. 1-5, 8, 11-13"
        class="input-elegant"
      >
      <p class="text-xs text-ink-400 mt-1.5 ml-1">Leave empty to translate all pages</p>
    </div>

    <!-- Accordion Sections -->
    <div class="space-y-3 pt-2">
      <!-- Output & Watermark -->
      <BaseAccordion title="Output Settings" :default-open="true">
        <div class="space-y-4 pt-1">
          <!-- PDF Types -->
          <div>
            <h4 class="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">Output Format</h4>
            <div class="flex flex-wrap gap-2">
              <BasePillOption
                v-model="form.no_dual"
                label="Skip Dual PDF"
                :desc="OPTIONS_META.no_dual.desc"
              />
              <BasePillOption
                v-model="form.no_mono"
                label="Skip Mono PDF"
                :desc="OPTIONS_META.no_mono.desc"
              />
              <BasePillOption
                v-model="form.only_include_translated_page"
                label="Translated Pages Only"
                :desc="OPTIONS_META.only_include_translated_page.desc"
              />
            </div>
          </div>

          <!-- Watermark -->
          <div class="pt-3 border-t border-paper-100">
            <h4 class="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Stamp class="w-3.5 h-3.5" />
              Watermark
              <InfoTooltip :text="OPTIONS_META.watermark_output_mode.desc" />
            </h4>
            <div class="flex flex-wrap gap-2">
              <BasePillRadio
                v-model="form.watermark_output_mode"
                value="no_watermark"
                label="Clean"
              />
              <BasePillRadio
                v-model="form.watermark_output_mode"
                value="watermarked"
                label="With Watermark"
              />
            </div>
          </div>
        </div>
      </BaseAccordion>

      <!-- Performance & Split -->
      <BaseAccordion title="Performance" :default-open="false">
        <div class="space-y-4 pt-1">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                QPS Limit
                <InfoTooltip :text="OPTIONS_META.qps.desc" />
              </label>
              <input
                v-model.number="form.qps"
                type="number"
                min="1"
                placeholder="Default: 4"
                class="input-elegant"
              >
            </div>
            <div>
              <label class="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                Max Pages / Part
                <InfoTooltip :text="OPTIONS_META.max_pages_per_part.desc" />
              </label>
              <input
                v-model.number="form.max_pages_per_part"
                type="number"
                min="1"
                placeholder="No Split"
                class="input-elegant"
              >
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 pt-2 border-t border-paper-100">
            <div>
              <label class="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                Workers
                <InfoTooltip :text="OPTIONS_META.pool_max_workers.desc" />
              </label>
              <input
                v-model.number="form.pool_max_workers"
                type="number"
                min="1"
                placeholder="Auto"
                class="input-elegant"
              >
            </div>
            <div>
              <label class="block text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                Term Workers
                <InfoTooltip :text="OPTIONS_META.term_pool_max_workers.desc" />
              </label>
              <input
                v-model.number="form.term_pool_max_workers"
                type="number"
                min="1"
                placeholder="Auto"
                class="input-elegant"
              >
            </div>
          </div>
        </div>
      </BaseAccordion>

      <!-- Advanced Options -->
      <BaseAccordion title="Advanced Options" :default-open="false">
        <div class="space-y-5 pt-1">
          <!-- Pre-processing -->
          <div>
            <h4 class="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Wand2 class="w-3.5 h-3.5" />
              Pre-processing
            </h4>
            <div class="flex flex-wrap gap-2">
              <BasePillOption
                v-model="form.skip_clean"
                label="Skip Clean"
                :desc="OPTIONS_META.skip_clean.desc"
              />
              <BasePillOption
                v-model="form.enhance_compatibility"
                label="Enhance Compatibility"
                :desc="OPTIONS_META.enhance_compatibility.desc"
              />
              <BasePillOption
                v-model="form.skip_scanned_detection"
                label="Skip Scan Detection"
                :desc="OPTIONS_META.skip_scanned_detection.desc"
              />
            </div>
          </div>

          <!-- Typography & Formula -->
          <div class="pt-4 border-t border-paper-100">
            <h4 class="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Type class="w-3.5 h-3.5" />
              Typography & Formula
            </h4>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-medium text-ink-600 mb-2">
                  Primary Font Family
                  <InfoTooltip :text="OPTIONS_META.primary_font_family.desc" />
                </label>
                <select v-model="form.primary_font_family" class="input-elegant !py-2">
                  <option :value="null">Auto (Default)</option>
                  <option value="serif">Serif</option>
                  <option value="sans-serif">Sans-serif</option>
                  <option value="script">Script</option>
                </select>
              </div>
              <div class="flex flex-wrap gap-2">
                <BasePillOption
                  v-model="form.add_formula_placehold_hint"
                  label="Formula Hint"
                  :desc="OPTIONS_META.add_formula_placehold_hint.desc"
                />
                <BasePillOption
                  v-model="form.disable_rich_text_translate"
                  label="Disable Rich Text"
                  :desc="OPTIONS_META.disable_rich_text_translate.desc"
                />
              </div>
            </div>
          </div>

          <!-- Layout & OCR -->
          <div class="pt-4 border-t border-paper-100">
            <h4 class="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Scan class="w-3.5 h-3.5" />
              Layout & OCR
            </h4>
            <div class="flex flex-wrap gap-2 items-center">
              <BasePillOption
                v-model="form.split_short_lines"
                label="Split Short Lines"
                :desc="OPTIONS_META.split_short_lines.desc"
              />
              <BasePillOption
                v-model="form.ocr_workaround"
                label="OCR Fix"
                :desc="OPTIONS_META.ocr_workaround.desc"
              />
              <BasePillOption
                v-model="form.auto_enable_ocr_workaround"
                label="Auto OCR"
                :desc="OPTIONS_META.auto_enable_ocr_workaround.desc"
              />
            </div>
            <div v-if="form.split_short_lines" class="mt-3 flex items-center gap-3 pl-2 border-l-2 border-amber-200">
              <span class="text-xs text-ink-500 font-medium">Split Factor</span>
              <input
                type="number"
                step="0.1"
                v-model.number="form.short_line_split_factor"
                class="w-20 input-elegant !py-1"
              >
            </div>
          </div>

          <!-- Extraction -->
          <div class="pt-4 border-t border-paper-100">
            <h4 class="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <BookOpen class="w-3.5 h-3.5" />
              Glossary
            </h4>
            <div class="flex flex-wrap gap-2">
              <BasePillOption
                v-model="form.auto_extract_glossary"
                label="Auto Extract"
                :desc="OPTIONS_META.auto_extract_glossary.desc"
              />
              <BasePillOption
                v-model="form.save_auto_extracted_glossary"
                label="Save CSV"
                :desc="OPTIONS_META.save_auto_extracted_glossary.desc"
              />
            </div>
          </div>

          <!-- Custom Prompt -->
          <div class="pt-4 border-t border-paper-100">
            <label class="block text-xs font-medium text-ink-600 mb-2 flex items-center gap-1">
              Custom System Prompt
              <InfoTooltip :text="OPTIONS_META.custom_system_prompt.desc" />
            </label>
            <textarea
              v-model="form.custom_system_prompt"
              class="input-elegant !font-mono text-xs"
              rows="3"
              placeholder="Enter custom system prompt..."
            />
          </div>
        </div>
      </BaseAccordion>

      <!-- Debug & Experimental -->
      <BaseAccordion title="Debug Options" :default-open="false">
        <div class="space-y-4 pt-1">
          <div class="p-4 rounded-lg bg-amber-50/50 border border-amber-200">
            <h4 class="text-xs font-semibold text-rust-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <AlertTriangle class="w-3.5 h-3.5" />
              Development Only
            </h4>
            <div class="flex flex-wrap gap-2">
              <BasePillOption
                v-model="form.skip_translation"
                label="Skip Translation"
                :desc="OPTIONS_META.skip_translation.desc"
              />
              <BasePillOption
                v-model="form.only_parse_generate_pdf"
                label="Parse Only"
                :desc="OPTIONS_META.only_parse_generate_pdf.desc"
              />
            </div>
            <p class="text-xs text-ink-400 mt-3 italic">
              These options bypass core translation pipeline steps for testing purposes.
            </p>
          </div>
        </div>
      </BaseAccordion>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import {
  Languages, FileStack, Stamp, Wand2, Type, Scan, BookOpen, AlertTriangle
} from 'lucide-vue-next';
import InfoTooltip from './InfoTooltip.vue';
import BasePillOption from './BasePillOption.vue';
import BasePillRadio from './BasePillRadio.vue';
import BaseAccordion from './BaseAccordion.vue';

const emit = defineEmits(['update:options']);

const OPTIONS_META = {
  lang_in: { desc: "Source language code (e.g. en)", default: "en" },
  lang_out: { desc: "Target language code (e.g. zh)", default: "zh" },
  pages: { desc: "Specify page ranges like 1,2,1-,-3,3-5", default: "" },

  no_dual: { desc: "Don't output bilingual PDF", default: false },
  no_mono: { desc: "Don't output monolingual PDF", default: false },
  watermark_output_mode: { desc: "Watermark mode: watermarked / no_watermark / both", default: "no_watermark" },
  only_include_translated_page: { desc: "Only output translated pages (when pages specified)", default: false },

  skip_clean: { desc: "Skip PDF cleaning step", default: false },
  enhance_compatibility: { desc: "Enhance compatibility (skip_clean + dual_translate_first + disable_rich_text)", default: false },
  disable_rich_text_translate: { desc: "Disable rich text translation (better compatibility)", default: false },
  disable_same_text_fallback: { desc: "Disable fallback when translation equals source", default: false },
  primary_font_family: { desc: "Override font family (serif / sans-serif / script)", default: null },
  add_formula_placehold_hint: { desc: "Add formula placeholder hint (not recommended)", default: false },
  split_short_lines: { desc: "Force split short lines (may affect layout)", default: false },
  short_line_split_factor: { desc: "Short line split threshold factor", default: 0.8 },
  skip_scanned_detection: { desc: "Skip scanned document detection (faster for non-scanned)", default: false },
  ocr_workaround: { desc: "OCR workaround (experimental, adds background to text)", default: false },
  auto_enable_ocr_workaround: { desc: "Auto-enable OCR for heavily scanned documents", default: false },
  auto_extract_glossary: { desc: "Auto-extract terminology", default: true },
  save_auto_extracted_glossary: { desc: "Save glossary CSV to output directory", default: true },
  custom_system_prompt: { desc: "Custom system prompt for translation", default: "" },

  qps: { desc: "Translation service QPS limit", default: 4 },
  max_pages_per_part: { desc: "Max pages per part for split translation", default: null },
  pool_max_workers: { desc: "Internal task pool max threads", default: null },
  term_pool_max_workers: { desc: "Term extraction thread pool size", default: null },

  skip_translation: { desc: "Skip translation phase (for testing)", default: false },
  only_parse_generate_pdf: { desc: "Parse and generate PDF only, no translation", default: false },
};

const form = reactive({
  lang_in: 'en',
  lang_out: 'zh',
  pages: '',

  no_dual: false,
  no_mono: false,
  watermark_output_mode: 'no_watermark',
  only_include_translated_page: false,

  skip_clean: false,
  enhance_compatibility: false,
  disable_rich_text_translate: false,
  disable_same_text_fallback: false,
  primary_font_family: null,
  add_formula_placehold_hint: false,
  split_short_lines: false,
  short_line_split_factor: 0.8,
  skip_scanned_detection: false,
  ocr_workaround: false,
  auto_enable_ocr_workaround: false,
  auto_extract_glossary: true,
  save_auto_extracted_glossary: true,
  custom_system_prompt: '',

  qps: 4,
  max_pages_per_part: null,
  pool_max_workers: null,
  term_pool_max_workers: null,

  skip_translation: false,
  only_parse_generate_pdf: false,
});

// Mutual exclusion
watch(() => form.no_dual, (val) => {
  if (val) form.no_mono = false;
});
watch(() => form.no_mono, (val) => {
  if (val) form.no_dual = false;
});

watch(form, (newVal) => {
  const cleanOptions: Record<string, any> = {};
  for (const [key, value] of Object.entries(newVal)) {
    if (value !== null && value !== undefined && value !== '') {
      cleanOptions[key] = value;
    }
  }
  emit('update:options', cleanOptions);
}, { deep: true, immediate: true });
</script>
