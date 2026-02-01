<script setup>
defineOptions({
  name: 'HeaderNoLoginView',
})
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router' // 1. Import useRouter

const router = useRouter() // 2. Khởi tạo router
const isScrolled = ref(false)
const isMenuOpen = ref(false)

// 3. Hàm xử lý khi bấm vào các Nav bị khóa
const requireLogin = () => {
  // Tùy chọn: Có thể hiện thông báo hoặc chuyển thẳng
  if (confirm('Bạn cần đăng nhập để truy cập tính năng này. Đi đến trang đăng nhập?')) {
    router.push('/login')
  }
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 5
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-container')) {
      isMenuOpen.value = false
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="header-wrapper" :class="{ floating: isScrolled }">
    <nav class="nav-content">
      <a href="#" @click.prevent="requireLogin" class="nav-left logo-group text-decoration-none">
        <div class="logo-glow">
          <i class="bi bi-chat-quote-fill"></i>
        </div>
        <span class="brand-text">CONFESSION.</span>
      </a>

      <div class="nav-center">
        <a href="#" class="nav-pill" @click.prevent="requireLogin">
          <i class="bi bi-house-door-fill"></i>
          <span>Home</span>
        </a>

        <a href="#" class="nav-pill" @click.prevent="requireLogin">
          <i class="bi bi-grid-fill"></i>
          <span>Explore</span>
        </a>
      </div>

      <div class="nav-right">
        <a href="#" class="profile-link icon-hover" @click.prevent="requireLogin">
          <i class="bi bi-person-circle"></i>
        </a>

        <div class="menu-container">
          <button
            class="menu-trigger icon-hover"
            @click.stop="isMenuOpen = !isMenuOpen"
            :class="{ active: isMenuOpen }"
          >
            <span class="bar top"></span>
            <span class="bar mid"></span>
            <span class="bar bot"></span>
          </button>

          <Transition name="glass-pop">
            <div class="glass-dropdown" v-if="isMenuOpen">
              <div class="dropdown-header">
                <span>Start Your Journey</span>
              </div>
              <div class="dropdown-links">
                <router-link to="/login" class="glass-item" @click="isMenuOpen = false">
                  <div class="icon-box login-icon"><i class="bi bi-box-arrow-in-right"></i></div>
                  <div class="text-box">
                    <span class="title">Login</span>
                    <span class="desc">Welcome back!</span>
                  </div>
                </router-link>

                <router-link to="/signup" class="glass-item highlight" @click="isMenuOpen = false">
                  <div class="icon-box signup-icon"><i class="bi bi-stars"></i></div>
                  <div class="text-box">
                    <span class="title">Sign Up</span>
                    <span class="desc">Join the vibe.</span>
                  </div>
                </router-link>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped src="/src/CSS/header-no-login.css"></style>
