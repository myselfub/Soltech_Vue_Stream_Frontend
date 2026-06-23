<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';

// 1. Props 타입 정의 (TypeScript)
interface Props {
  // 라우트 파라미터는 기본적으로 string 타입입니다.
  initCount: string; 
}

// 2. Props 정의
const props = defineProps<Props>();

// 3. initialCount prop을 사용하여 반응형 상태 초기화
// string을 number로 변환하여 사용
const count = ref(parseInt(props.initCount) || 0); 

// 4. 카운트 증가 함수
const increment = () => {
  count.value++;
};

const router = useRouter();

// 5. initialCount 값이 변경될 경우 count를 초기화 (라우트 재사용 시 유용)
// watch(() => props.initialCount, (newInitialCount) => {
//   count.value = parseInt(newInitialCount) || 0;
// }, { immediate: true });
</script>

<template>
  <div class="counter">
    <h1>카운터 페이지</h1>
    
    <p>Props로 받은 초기 카운트 값: **{{ props.initCount }}**</p>
    
    <div class="counter-display">
      <p>현재 카운트: **{{ count }}**</p>
      <button @click="increment">
        카운트 +1 증가
      </button>
    </div>

    <hr style="margin-top: 20px;">
    <button @click="router.push('/')">
      메인 화면으로 돌아가기
    </button>
  </div>
</template>

<style scoped>
.counter {
  text-align: center;
  padding: 40px;
}
.counter-display {
  margin: 20px 0;
}
button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
  margin: 5px;
}
</style>