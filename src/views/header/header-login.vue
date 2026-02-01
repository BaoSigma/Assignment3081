<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isScrolled = ref(false)
const isMenuOpen = ref(false)
const isHeaderExpanded = ref(false)

// --- XỬ LÝ LOGOUT ---
const handleLogout = () => {
  if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
    localStorage.removeItem('currentUser')
    isMenuOpen.value = false
    router.push('/login')
  }
}

// --- XỬ LÝ CUỘN TRANG ---
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
  if (isScrolled.value && isHeaderExpanded.value && !isMenuOpen.value) {
    isHeaderExpanded.value = false
  }
}

const toggleHeader = () => {
  isHeaderExpanded.value = !isHeaderExpanded.value
  if (!isHeaderExpanded.value) isMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-container')) {
      isMenuOpen.value = false
    }
    if (
      isHeaderExpanded.value &&
      !e.target.closest('.nav-content') &&
      !e.target.closest('.bubble-trigger')
    ) {
      isHeaderExpanded.value = false
    }
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="header-container">
    <Transition name="bubble-pop">
      <button v-if="!isHeaderExpanded" class="bubble-trigger" @click="toggleHeader">
        <div class="bubble-icon">
          <i class="bi bi-chat-quote-fill"></i>
        </div>
        <div class="pulse-ring"></div>
      </button>
    </Transition>

    <Transition name="header-expand">
      <header v-if="isHeaderExpanded" class="header-wrapper">
        <nav class="nav-content">
          <button class="close-header-btn" @click="toggleHeader">
            <i class="bi bi-x-lg"></i>
          </button>

          <router-link to="/" class="nav-left logo-group text-decoration-none ms-3">
            <div class="logo-glow">
              <i class="bi bi-chat-quote-fill"></i>
            </div>
            <span class="brand-text">CONFESSION.</span>
          </router-link>

          <div class="nav-center">
            <router-link to="/" class="nav-pill" active-class="active">
              <i class="bi bi-house-door-fill"></i>
              <span>Home</span>
            </router-link>
            <router-link to="/explore" class="nav-pill" active-class="active">
              <i class="bi bi-grid-fill"></i>
              <span>Explore</span>
            </router-link>
          </div>

          <div class="nav-right">
            <router-link to="/profile" class="profile-link icon-hover">
              <i class="bi bi-person-circle"></i>
            </router-link>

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
                    <span>Account Settings</span>
                  </div>
                  <div class="dropdown-links">
                    <router-link to="/profile" class="glass-item" @click="isMenuOpen = false">
                      <div class="icon-box signup-icon"><i class="bi bi-person-gear"></i></div>
                      <div class="text-box">
                        <span class="title">Profile</span>
                        <span class="desc">View profile</span>
                      </div>
                    </router-link>

                    <router-link to="/Changepass" class="glass-item" @click="isMenuOpen = false">
                      <div
                        class="icon-box"
                        style="background: rgba(255, 193, 7, 0.15); color: #ffc107"
                      >
                        <i class="bi bi-shield-lock-fill"></i>
                      </div>
                      <div class="text-box">
                        <span class="title">Security</span>
                        <span class="desc">Change Password</span>
                      </div>
                    </router-link>

                    <a href="#" class="glass-item logout-link" @click.prevent="handleLogout">
                      <div class="icon-box logout-icon"><i class="bi bi-box-arrow-right"></i></div>
                      <div class="text-box">
                        <span class="title">Log out</span>
                        <span class="desc">Sign out now</span>
                      </div>
                    </a>
                  </div>
                </div>
              </Transition>
            </div>
          </div>
        </nav>
      </header>
    </Transition>
  </div>
</template>

<style scoped src="/src/CSS/header-login.css"></style>
