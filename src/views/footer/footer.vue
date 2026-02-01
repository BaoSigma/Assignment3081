<template>
  <footer class="footer-horizontal mt-auto">
    <div class="container">
      <div class="d-flex justify-content-between align-items-center py-4">
        <div class="student-brand d-flex align-items-center">
          <h2 class="student-id m-0 me-3">{{ studentId }}</h2>
          <div class="divider-v"></div>
          <span class="student-name ms-3">{{ fullName }}</span>
        </div>

        <div class="assignment-status">
          <span class="badge-glow">{{ assignmentName }}</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
defineOptions({
  name: 'FooterView',
})
const studentId = 'TV00310'
const fullName = 'Bùi Gia Bảo'
const assignmentName = 'ASSIGNMENT SOF3081'
</script>

<style scoped src="/src/CSS/footer.css"></style>
