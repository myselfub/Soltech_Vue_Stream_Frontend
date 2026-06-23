<script setup lang="ts">
// Composition API 사용
</script>

<template>
  <div class="home">
    <h1>메인 화면</h1>
    <p>아래 버튼을 클릭하여 카운터 페이지로 이동합니다.</p>
    
    <router-link 
      :to="{ name: 'Counter', params: { initCount: '1' } }" 
      custom 
      v-slot="{ navigate }"
    >
      <button @click="navigate" role="link">
        카운터 페이지로 이동 (초기 count: 1)
      </button>
    </router-link>

    <hr style="margin-top: 20px;">
    <p>현재 URL: {{ $route.fullPath }}</p>
  </div>
</template>

<style scoped>
.home {
  text-align: center;
  padding: 40px;
}
button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}
</style>