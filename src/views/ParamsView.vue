<template>
  <div class="params-view">
    <h2>4. 파라미터 수신 페이지 (Params View)</h2>
    
    <DataDisplayCard 
      title="URL 파라미터로 수신된 ID"
    >
      <p style="font-size: 1.5em; font-weight: bold; color: firebrick;">
        ID: {{ id }}
      </p>
    </DataDisplayCard>

    <p class="note">URL의 `/user/:id` 부분이 컴포넌트의 props로 자동 주입되었습니다. (props: true 설정)</p>
    <router-link to="/user/456">다른 사용자 (ID: 456)로 이동</router-link>
  </div>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue';
import DataDisplayCard from '../components/DataDisplayCard.vue';

interface Props {
  id: string; // URL 파라미터
}

defineProps<Props>();
</script>