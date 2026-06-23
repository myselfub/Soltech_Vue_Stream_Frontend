import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import Home from '../views/Home.vue';
import CounterView from '../views/Counter.vue';
import HelloWorld from '../views/HelloWorld.vue';

// RouteRecordRaw[] 타입으로 routes 정의
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/Hello',
    name: 'HelloWolrd',
    component: HelloWorld,
  },
  {
    // 동적 파라미터 :initialCount 설정. 이 파라미터에 초기 count 값을 담아 보냅니다.
    path: '/counter/:initCount?', 
    name: 'Counter',
    component: CounterView,
    // props: true 설정으로 라우트 파라미터가 컴포넌트의 Props로 전달됩니다.
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;