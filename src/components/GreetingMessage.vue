<template>
  <div class="greeting">
    <p>환영합니다, **{{ name }}**님! (카운트: {{ count }})</p>
  </div>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue';

// Props에 타입과 기본값 명시
interface Props {
  name: string;
  count: number;
}

defineProps<Props>();
</script>