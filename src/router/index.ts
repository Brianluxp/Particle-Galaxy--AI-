// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: {
      title: '首页',
      icon: 'House',
      requiresAuth: true
    }
  },
  {
    path: '/provider',
    name: 'Provider',
    component: () => import('@/views/Provider.vue'),
    meta: {
      title: 'Provider管理',
      icon: 'Tools',
      requiresAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router