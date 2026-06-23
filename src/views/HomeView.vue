<template>
  <div class="home-view">
    <h2>1. 메인 페이지 (Home View)</h2>
    <p>Vite + Vue 3 + TypeScript + Router 예제입니다.</p>
    
    <GreetingMessage name="TS 사용자" :count="10" />
    
    <h3 style="margin-top: 20px;">페이지 이동</h3>
    <ul>
      <li><router-link to="/about">About View로 이동</router-link></li>
      <li><router-link to="/input-data">입력 전달 예제</router-link></li>
      <li><router-link to="/props-example">Props 전달 예제 View로 이동</router-link></li>
      <li><router-link to="/user/404">URL 파라미터 예제 (/user/404)로 이동</router-link></li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import GreetingMessage from '../components/GreetingMessage.vue';
</script>