<template>
  <div class="data-card">
    <div class="card-header">{{ title }}</div>
    <div class="card-content">
      <slot>{{ content }}</slot> </div>
  </div>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue';

interface Props {
  title: string;
  content?: string; // 옵션: content prop이 없을 경우 slot을 사용
}

defineProps<Props>();
</script>

<style scoped>
.data-card {
  border: 1px solid #42b983;
  border-radius: 8px;
  margin: 15px auto;
  width: 80%;
  max-width: 500px;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}
.card-header {
  background-color: #42b983;
  color: white;
  padding: 8px 15px;
  font-weight: bold;
}
.card-content {
  padding: 15px;
  color: #35495e;
}
</style>