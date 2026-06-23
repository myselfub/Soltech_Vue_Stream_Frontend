<template>
  <header class="header-nav">
    <h1>Vue 3 TS Router & Components Example</h1>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
      <router-link to="/input-data">입력 전달 예제</router-link>
      <router-link to="/input-state-data">state 입력 전달 예제</router-link>
      <router-link to="/props-example">Props 예제</router-link>
      <router-link to="/user/888">Params 예제</router-link>
      <router-link to="/camera">Camera & Table 테스트</router-link>
    </nav>
  </header>
</template>

<script lang="ts" setup>
// 네비게이션 로직 (필요시 추가)
</script>

<style scoped>
.header-nav {
  text-align: center;
  padding: 10px 0;
  border-bottom: 2px solid #ccc;
  margin-bottom: 20px;
}
.header-nav h1 {
  font-size: 1.5em;
  color: #35495e;
}
.header-nav nav a {
  margin: 0 10px;
  font-weight: bold;
  color: #42b983;
  text-decoration: none;
}
.header-nav nav a.router-link-exact-active {
  color: #35495e;
  border-bottom: 2px solid #35495e;
}
</style>