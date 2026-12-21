<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';
import { Lang } from '@/constant/language';
import { RESUME_PDF_BY_LANG } from '@/constant/pdf';
import { useLanguageStore } from '@/stores/language';

const { language } = storeToRefs(useLanguageStore());
const pdf = computed(() => RESUME_PDF_BY_LANG[language.value.value]);
const label = computed(() =>
  language.value.value === Lang.ZHT ? '下載 PDF' : 'Download PDF'
);
</script>

<template>
  <a
    :href="pdf.path"
    :download="pdf.downloadName"
    :title="label"
    :aria-label="label"
    class="flex items-center text-xl text-gray-600 dark:text-gray-400"
  >
    <i class="fa-solid fa-file-pdf"></i>
  </a>
</template>
