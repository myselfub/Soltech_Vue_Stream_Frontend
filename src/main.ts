import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // 생성한 router 파일 임포트

const app = createApp(App);

app.use(router); // 라우터 등록

app.mount('#app');