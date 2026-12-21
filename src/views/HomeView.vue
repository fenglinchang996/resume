<script setup lang="ts">
import About from '@/components/About/index.vue';
import Skills from '@/components/Skills/index.vue';
import Experience from '@/components/Experience/index.vue';
import OtherExperience from '@/components/OtherExperience/index.vue';
import Project from '@/components/Projects/index.vue';
import Education from '@/components/Education/index.vue';
import Menubar from '@/components/Menubar/index.vue';
import Toolbar from '@/components/Toolbar/index.vue';
import { useInitializeThemeAppearance } from '@/composables/useInitializeThemeAppearance';

useInitializeThemeAppearance();
</script>

<template>
  <main
    class="relative px-6 py-4 mx-auto max-w-screen-lg md:pt-8 print:max-w-none"
  >
    <div class="absolute right-6 top-5 md:top-8 print:hidden">
      <div class="md:hidden"><Menubar /></div>
      <div class="hidden md:block"><Toolbar /></div>
    </div>
    <div class="mb-6">
      <About />
    </div>
    <!-- mobile -->
    <div class="space-y-6 print:hidden lg:hidden">
      <Skills />
      <Experience />
      <OtherExperience />
      <Project />
      <Education />
    </div>
    <!-- desktop -->
    <div class="hidden lg:grid print:grid grid-cols-7 gap-8">
      <div class="space-y-6 grid-col-start-1 grid-col-end-4">
        <Skills />
        <Project />
        <Education />
      </div>
      <div class="space-y-6 grid-col-start-4 grid-col-end-8">
        <Experience />
        <OtherExperience />
      </div>
    </div>
  </main>
</template>
