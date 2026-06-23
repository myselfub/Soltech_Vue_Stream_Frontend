<template>
  <div class="input-view">
    <h2>새 5. 입력 값 전달 페이지 (Input View)</h2>
    <p>아래에 값을 입력하고 'Props 페이지로 전달' 버튼을 누르세요.</p>

    <form @submit.prevent="navigateToPropsView">
      <div class="input-container">
        <label for="transfer-input">전달할 메시지:</label>
        <input id="transfer-input" type="text" v-model="transferMessage" placeholder="전달할 메시지를 입력하세요" />
      </div>

      <button type="submit" :disabled="!transferMessage">
        Props 페이지로 메시지 전달 및 이동
      </button>
    </form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // useRouter 훅 가져오기

const router = useRouter();
const transferMessage = ref('');

const navigateToPropsView = () => {
  // 1. router.push를 사용하여 프로그래밍 방식으로 이동
  router.push({
    name: 'props-example', // 이동할 라우트의 name (PropsView)
    // 2. 쿼리 파라미터에 입력 값을 추가
    query: {
      data: transferMessage.value // 'data'라는 이름으로 입력 값 전달
    }
  });
};
</script>

<style scoped>
.input-view {
  text-align: center;
}

.input-container {
  margin: 20px auto;
  padding: 15px;
  width: fit-content;
}

.input-container label {
  margin-right: 10px;
  font-weight: bold;
}

.input-container input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 250px;
}

button {
  padding: 10px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>