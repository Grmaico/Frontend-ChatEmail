import { createRouter, createWebHistory } from 'vue-router';
import Login from './components/Login.vue';
import Register from './components/Register.vue';
import Messages from './components/Messages.vue';

const routes = [
  { path: '/', component: Login },
  { path: '/register', component: Register },
  { path: '/chat', component: Messages },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;