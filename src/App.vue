<script setup>
import { ref, onMounted, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'

// Import đầy đủ 2 loại header
import HeaderNoLoginView from '@/views/header/header-no-login.vue'
import HeaderLoggedInView from '@/views/header/header-login.vue' // <--- Bổ sung dòng này
import FooterView from '@/views/footer/footer.vue'

const route = useRoute()
const isLoggedIn = ref(false)

const checkLoginStatus = () => {
  isLoggedIn.value = !!localStorage.getItem('currentUser')
}

onMounted(() => {
  checkLoginStatus()
})

watch(route, () => {
  checkLoginStatus()
})
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-black text-white">
    <HeaderLoggedInView v-if="isLoggedIn" />
    <HeaderNoLoginView v-else />

    <main class="flex-grow-1">
      <RouterView />
    </main>

    <FooterView />
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
  background-color: #1e2022;
}
</style>
