<script setup>
import { ref, computed } from 'vue'

defineOptions({
  name: 'GenZChangePassword',
})

const password = ref('')
const confirmPassword = ref('')
const showPass = ref(false)

// --- Logic kiểm tra "vibe" của mật khẩu ---
const hasLength = computed(() => password.value.length >= 8)
const hasUpper = computed(() => /[A-Z]/.test(password.value))
const hasLower = computed(() => /[a-z]/.test(password.value))
const hasNumber = computed(() => /[0-9]/.test(password.value))
const hasSpecial = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(password.value))

// Kiểm tra khớp mật khẩu
const isMatch = computed(
  () => password.value && confirmPassword.value && password.value === confirmPassword.value,
)

// Nút bấm chỉ mở khi đủ điều kiện
const isFormValid = computed(
  () =>
    hasLength.value &&
    hasUpper.value &&
    hasLower.value &&
    hasNumber.value &&
    hasSpecial.value &&
    isMatch.value,
)

const handleUpdate = () => {
  if (isFormValid.value) {
    alert("Password updated! You're officially cracked. 🔥🛡️")
  }
}
</script>

<template>
  <div class="cyber-page">
    <div class="glass-card">
      <div class="header-section">
        <div class="icon-box">
          <i class="bi bi-shield-lock"></i>
        </div>
        <h2>New Password</h2>
        <p>Stay secure, don't get ghosted. 👻</p>
      </div>

      <form @submit.prevent="handleUpdate">
        <div class="input-wrapper">
          <i class="bi bi-key-fill main-icon"></i>
          <input
            :type="showPass ? 'text' : 'password'"
            v-model="password"
            required
            placeholder=" "
          />
          <label>New Password</label>
          <i
            class="bi toggle-eye"
            :class="showPass ? 'bi-eye-slash' : 'bi-eye'"
            @click="showPass = !showPass"
          ></i>
        </div>

        <div class="mission-box" :class="{ active: password.length > 0 }">
          <span class="mission-title">Security Check:</span>
          <div class="mission-grid">
            <div class="mission-item" :class="{ done: hasLength }">
              <i class="bi" :class="hasLength ? 'bi-check-all' : 'bi-app'"></i> 8+ chars
            </div>
            <div class="mission-item" :class="{ done: hasUpper }">
              <i class="bi" :class="hasUpper ? 'bi-check-all' : 'bi-app'"></i> ABC (Upper)
            </div>
            <div class="mission-item" :class="{ done: hasNumber }">
              <i class="bi" :class="hasNumber ? 'bi-check-all' : 'bi-app'"></i> 123 (Num)
            </div>
            <div class="mission-item" :class="{ done: hasSpecial }">
              <i class="bi" :class="hasSpecial ? 'bi-check-all' : 'bi-app'"></i> !@# (Special)
            </div>
          </div>
        </div>

        <div class="input-wrapper">
          <i class="bi bi-shield-check main-icon"></i>
          <input
            type="password"
            v-model="confirmPassword"
            required
            placeholder=" "
            :class="{ 'match-error': confirmPassword && !isMatch, 'match-success': isMatch }"
          />
          <label>Confirm Password</label>
          <i v-if="isMatch" class="bi bi-patch-check-fill match-icon"></i>
        </div>

        <button type="submit" class="btn-neon" :disabled="!isFormValid">
          <span>UPDATE VIBE</span>
          <i class="bi bi-lightning-charge-fill"></i>
        </button>
      </form>

      <div class="footer-links">
        <a href="#"><i class="bi bi-arrow-left"></i> Back to safety</a>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
