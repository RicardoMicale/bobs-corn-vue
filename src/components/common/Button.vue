<script setup lang="ts">
const { title, message, action } = defineProps<{
  title: string;
  message: string;
  action: () => void;
}>();
</script>

<template>
  <div className="grid grid-cols-1 grid-rows-2 space-y-8">
    <button
      @click="action"
      className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 rounded-sm cursor-pointer"
    >
      <span className="text-neutral-800 text-xl font-semibold">{{
        title
      }}</span>
    </button>
    <span className="font-extrabold text-xl md:text-2xl lg:text-4xl">{{
      message
    }}</span>
  </div>
</template>
