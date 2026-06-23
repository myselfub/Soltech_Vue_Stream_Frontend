<template>
  <div>
    <HeaderNav />
    
    <main>
      <router-view />
    </main>
  </div>
</template>

<script lang="ts" setup>
import HeaderNav from './components/HeaderNav.vue';
</script>

<style>
/* 기존 style 태그 내용은 유지하거나 조정 */
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 0; /* 헤더 컴포넌트가 담당하므로 조정 */
}
main {
  padding: 20px;
}
</style>