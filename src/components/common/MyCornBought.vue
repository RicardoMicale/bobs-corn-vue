<script setup lang="ts">
import Card from './Card.vue';

const { myCorn } = defineProps<{ myCorn: number }>();
</script>

<template>
  <Card>
    <template #header>Corn bougt by me</template>
    <h2>{{ myCorn }}</h2>
  </Card>
</template>
