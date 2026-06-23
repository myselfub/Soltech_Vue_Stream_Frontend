<template>
  <div class="props-view">
    <h2>3. Props 전달 페이지 (Props View)</h2>

    <div class="input-container">
      <label for="editable-input">Props로 받은 값 (수정 가능):</label>
      <input 
        id="editable-input"
        type="text" 
        v-model="editableMessage" 
        placeholder="값을 수정해보세요"
      >
    </div>
    
    <hr style="width: 50%; margin: 20px auto;">
    
    <DataDisplayCard 
      title="현재 입력 필드의 데이터" 
      :content="editableMessage" 
    />

    <p style="margin-top: 30px;">
      초기 값은 쿼리 파라미터로 받았으며, 입력 필드에 입력한 값은 이 페이지 내부에서 **동적으로 수정**됩니다.
    </p>
    
    <router-link to="/input-data">👈 입력 페이지로 돌아가기</router-link>
  </div>
</template>

<script lang="ts" setup>
import { defineProps, ref, watch } from 'vue';
import DataDisplayCard from '../components/DataDisplayCard.vue';

interface Props {
  messageFromRouter: string;
}

const props = defineProps<Props>();

// 1. Props의 초기 값을 담을 **반응형 상태**를 정의합니다.
//    props.messageFromRouter 값을 초기값으로 사용합니다.
const editableMessage = ref(props.messageFromRouter);

// 2. [선택 사항] watch를 사용하여 외부에서 props가 변경될 경우(예: 라우트가 변경되어 새 쿼리가 들어온 경우), 
//    editableMessage도 함께 업데이트되도록 설정합니다.
watch(
  () => props.messageFromRouter, // 감시할 소스 (props의 특정 속성)
  (newValue) => {
    // 소스가 변경될 때마다 editableMessage를 새 값으로 업데이트
    editableMessage.value = newValue;
  }
);
</script>

<style scoped>
.input-container {
  margin: 20px auto;
  padding: 15px;
  width: fit-content;
  border: 1px dashed #42b983;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.input-container label {
  font-weight: bold;
  margin-bottom: 8px;
}
.input-container input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 300px;
}
</style>