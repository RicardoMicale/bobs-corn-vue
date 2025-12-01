<script setup lang="ts">
import Card from './Card.vue';
const { total } = defineProps<{ total: number }>();
</script>

<template>
  <Card>
    <template #header>Total corn sold</template>
    <h2>{{ total }}</h2>
  </Card>
</template>
