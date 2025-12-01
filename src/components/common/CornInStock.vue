<script setup lang="ts">
import Card from './Card.vue';
const { stock } = defineProps<{ stock: number }>();
</script>

<template>
  <Card>
    <template #header>Corn left in stock</template>
    <h2>{{ stock }}</h2>
  </Card>
</template>
