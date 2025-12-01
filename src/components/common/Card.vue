<script setup lang="ts">
import type { SlotsType, VNodeChild } from 'vue';

defineSlots<{
  default?: () => VNodeChild;
  header: () => VNodeChild;
  footer: () => VNodeChild;
}>();
</script>

<template>
  <div
    className="rounded-sm border-2 border-neutral-400 dark:border-neutral-700 shadow-xl px-6 py-3 flex flex-col items-start justify-start gap-2 w-full"
  >
    <header className="text-neutral-400 text-sm font-medium">
      <slot name="header" />
    </header>
    <main className="font-extrabold text-4xl">
      <slot />
    </main>
    <footer>
      <slot name="footer" />
    </footer>
  </div>
</template>
