<script setup>
// 1. Import RouterView từ thư viện vue-router (CÁI NÀY MỚI ĐÚNG)
import { RouterView } from 'vue-router'

// 2. XÓA dòng import Home.vue cũ đi nhé!
// import RouterView from '@/views/nav/Home.vue' <--- DÒNG NÀY LÀ THỦ PHẠM GÂY LỖI

import HeaderLoginView from '@/views/header/header-no-login.vue'
import FooterView from '@/views/footer/footer.vue'
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-black text-white">
    <HeaderLoginView />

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
  background-color: #1e2022; /* Đảm bảo nền tối đồng bộ */
}
</style>
