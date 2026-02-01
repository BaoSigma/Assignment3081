<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { users } from '@/db/index.js'

defineOptions({
  name: 'ChangePassView',
})

const router = useRouter()

// Các biến form
const oldPassword = ref('')
const password = ref('')
const confirmPassword = ref('')

const showOldPass = ref(false)
const showPass = ref(false)

// Kiểm tra 2 mật khẩu mới có khớp không
const isMatch = computed(
  () => password.value && confirmPassword.value && password.value === confirmPassword.value,
)

// Điều kiện để nút Update sáng lên: Chỉ cần nhập đủ 3 ô và mật khẩu mới khớp nhau
const isFormValid = computed(
  () => oldPassword.value && password.value && confirmPassword.value && isMatch.value,
)

// --- XỬ LÝ ĐỔI MẬT KHẨU ---
const handleUpdate = () => {
  const currentUserJson = localStorage.getItem('currentUser')
  if (!currentUserJson) {
    alert('Vui lòng đăng nhập lại!')
    router.push('/login')
    return
  }
  const currentUser = JSON.parse(currentUserJson)

  // 1. Kiểm tra mật khẩu cũ
  if (oldPassword.value !== currentUser.password) {
    alert('Mật khẩu cũ không chính xác!')
    return
  }

  // 2. Kiểm tra mật khẩu mới trùng cũ
  if (password.value === oldPassword.value) {
    alert('Mật khẩu mới không được trùng với mật khẩu cũ!')
    return
  }

  // 3. Cập nhật vào DB (users)
  const userInDb = users.find((u) => u.username === currentUser.username)
  if (userInDb) {
    userInDb.password = password.value
  }

  // 4. Cập nhật session hiện tại
  currentUser.password = password.value
  localStorage.setItem('currentUser', JSON.stringify(currentUser))

  alert('Đổi mật khẩu thành công! 🔒')
  router.push('/')
}
</script>

<template>
  <div class="cyber-page">
    <div class="glass-card">
      <div class="header">
        <i class="bi bi-shield-lock-fill glow-icon"></i>
        <h2>Securing Vibe</h2>
        <p>Level up your security game.</p>
      </div>

      <form @submit.prevent="handleUpdate">
        <div class="input-container">
          <input
            :type="showOldPass ? 'text' : 'password'"
            v-model="oldPassword"
            required
            placeholder=" "
          />
          <label>Old Password</label>
          <div class="action-icons">
            <i
              class="bi toggle-pass"
              :class="showOldPass ? 'bi-eye-slash-fill' : 'bi-eye-fill'"
              @click="showOldPass = !showOldPass"
            ></i>
          </div>
        </div>

        <div class="input-container mt-3">
          <input
            :type="showPass ? 'text' : 'password'"
            v-model="password"
            required
            placeholder=" "
            autocomplete="new-password"
          />
          <label>New Password</label>
          <div class="action-icons">
            <i
              class="bi toggle-pass"
              :class="showPass ? 'bi-eye-slash-fill' : 'bi-eye-fill'"
              @click="showPass = !showPass"
            ></i>
          </div>
        </div>

        <div class="input-container mt-3">
          <input
            type="password"
            v-model="confirmPassword"
            required
            placeholder=" "
            autocomplete="new-password"
            :class="{
              'valid-match': isMatch && confirmPassword,
              'invalid-match': !isMatch && confirmPassword,
            }"
          />
          <label>Confirm Password</label>
          <div class="action-icons" v-if="confirmPassword">
            <i v-if="isMatch" class="bi bi-check-circle-fill text-success"></i>
            <i v-else class="bi bi-x-circle-fill text-danger"></i>
          </div>
        </div>

        <button type="submit" class="btn-genz mt-4" :disabled="!isFormValid">
          <span>UPDATE PASSWORD</span>
          <i class="bi bi-arrow-right-short btn-icon"></i>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
@import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css');
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700;800&display=swap');

:root {
  --neon-cyan: #00f2fe;
  --neon-purple: #bd00ff;
  --bg-dark: #1e2022;
}

* {
  box-sizing: border-box;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.cyber-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #1e2022;
  background-image: radial-gradient(circle at 50% 50%, #2a2d35 0%, #1e2022 100%);
  padding-top: 60px;
}

.glass-card {
  width: 380px;
  background: rgba(30, 32, 34, 0.6);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 30px;
  padding: 40px;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.glow-icon {
  font-size: 50px;
  background: linear-gradient(135deg, #00f2fe, #bd00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 15px rgba(0, 242, 254, 0.3));
}

h2 {
  color: #fff;
  font-weight: 800;
  margin: 10px 0 5px;
  font-size: 24px;
}

p {
  color: rgba(255, 255, 255, 0.5);
  font-size: 14px;
  margin: 0;
}

/* --- INPUT MAGIC --- */
.input-container {
  position: relative;
  margin-bottom: 10px;
}

.input-container input {
  width: 100%;
  padding: 18px 50px 18px 20px;
  background: rgba(0, 0, 0, 0.2);
  border: 1.5px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  color: #fff;
  font-size: 16px;
  outline: none;
  transition: all 0.3s ease;
}

/* Floating Label */
.input-container label {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  pointer-events: none;
  transition: all 0.2s ease;
  background: transparent;
}

.input-container input:focus ~ label,
.input-container input:not(:placeholder-shown) ~ label {
  top: 0;
  left: 15px;
  font-size: 12px;
  padding: 0 5px;
  background: #1e2022;
  color: #00f2fe;
  font-weight: 700;
}

.input-container input:focus {
  border-color: #00f2fe;
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.1);
}

.valid-match {
  border-color: #00ff88 !important;
}
.invalid-match {
  border-color: #ff4d4d !important;
}

.action-icons {
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  z-index: 2;
}
.toggle-pass:hover {
  color: #fff;
}

/* --- BUTTON --- */
.btn-genz {
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 50px;
  background: linear-gradient(90deg, #00f2fe, #bd00ff);
  color: white;
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 1px;
  cursor: pointer;
  transition: 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 10px 20px rgba(189, 0, 255, 0.3);
}

.btn-genz:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(0, 242, 254, 0.5);
}

.btn-genz:disabled {
  background: #333;
  color: #555;
  box-shadow: none;
  cursor: not-allowed;
}

.text-success {
  color: #00ff88;
}
.text-danger {
  color: #ff4d4d;
}
.mt-3 {
  margin-top: 15px;
}
.mt-4 {
  margin-top: 25px;
}
</style>
