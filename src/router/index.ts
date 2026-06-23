import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
// views는 일반적으로 @/views 경로를 사용합니다.
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import PropsView from '../views/PropsView.vue'
import ParamsView from '../views/ParamsView.vue'
import InputView from '../views/InputView.vue'
import InputStateView from '../views/InputStateView.vue'
import CameraView from '../views/CameraView.vue'

// RouteRecordRaw 배열로 타입 정의
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  },
  {
    path: '/props-example',
    name: 'props-example',
    component: PropsView,
    // **Props 전달 (객체 모드):** 라우트가 매칭될 때 이 객체를 컴포넌트의 props로 전달
    /*
    props: {
      messageFromRouter: 'Vue Router를 통해 전달된 Typescript 메시지입니다!'
    }
    */
   props: (route) => {
      // URL 쿼리 파라미터 'data'의 값을 'messageFromRouter' prop으로 전달합니다.
      let msgData = history.state.data as String;
      if (!msgData) {
        msgData = route.query.data as string || '쿼리로 전달된 값이 없습니다.' 
      }
      return {
        messageFromRouter: msgData  || '쿼리로 전달된 값이 없습니다.' 
      }
    }
  },
  {
    path: '/user/:id', // **URL 파라미터 정의** (:id)
    name: 'params-example',
    component: ParamsView,
    // **파라미터를 Props로 전달 (불리언 모드):** URL 파라미터(id)가 컴포넌트의 props로 자동 주입됨
    props: true
  },
  {
    path: '/input-data',
    name: 'input-data',
    component: InputView
  },
  {
    path: '/input-state-data',
    name: 'input-state-data',
    component: InputStateView
  },
  {
    path: '/camera',
    name: 'camera',
    component: CameraView
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router