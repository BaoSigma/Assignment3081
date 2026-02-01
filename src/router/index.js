// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/nav/Home.vue'),
    // ❌ BỎ meta requiresAuth ở đây để ai cũng vào xem preview được
  },
  {
    path: '/explore',
    name: 'Explore',
    component: () => import('@/views/nav/Article.vue'),
    // ❌ BỎ luôn ở đây
  },
  {
    path: '/skit/:id',
    name: 'SkitDetail',
    component: () => import('@/views/nav/SkitDetail.vue'),
    props: true,
    meta: { requiresAuth: true }, // ✅ GIỮ LẠI: Bấm xem chi tiết -> Bắt login
  },
  {
    path: '/signup', // <-- Thêm đường dẫn này
    name: 'Signup',
    component: () => import('@/views/authen/login&signup.vue'), // Trỏ về cùng 1 file
  },
  {
    path: '/profile',
    name: 'ProfileEditView',
    component: () => import('@/views/nav/Profile.vue'),
    meta: { requiresAuth: true }, // ✅ GIỮ LẠI: Vào profile -> Bắt login
  },
  // src/router/index.js
  {
    path: '/login',
    name: 'LoginView',
    component: () => import('@/views/authen/login&signup.vue'),
    meta: { hideHeader: true }, // 👈 Thêm dòng này
  },
  {
    path: '/Changepass',
    name: 'ChangePassView',
    component: () => import('@/views/account-recovery/ChangePassword.vue'),
    meta: { hideHeader: true }, // 👈 Thêm dòng này
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// Navigation Guard giữ nguyên logic cũ
router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('currentUser')
  if (to.meta.requiresAuth && !isAuthenticated) {
    // Nếu trang cần mật khẩu mà chưa đăng nhập -> Đá về Login
    next('/login')
  } else {
    next()
  }
})

export default router
