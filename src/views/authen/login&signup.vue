<script setup>
import { ref, reactive, watch } from 'vue' // <--- Thêm watch
import { useRouter, useRoute } from 'vue-router' // <--- Thêm useRoute
import { users } from '@/db/index.js'

defineOptions({
  name: 'LoginView',
})

const router = useRouter()
const route = useRoute() // Khởi tạo route để lấy thông tin URL

// --- LOGIC TỰ ĐỘNG CHUYỂN FORM THEO URL ---
// Nếu đường dẫn hiện tại là '/signup' thì set true, ngược lại false
const isSignUp = ref(route.path === '/signup')

// Theo dõi sự thay đổi URL (ví dụ khi user bấm Back trên trình duyệt)
watch(
  () => route.path,
  (newPath) => {
    isSignUp.value = newPath === '/signup'
  },
)

const formData = reactive({
  username: '',
  email: '',
  password: '',
})

// Chuyển đổi qua lại giữa Login và Signup
const toggleForm = () => {
  isSignUp.value = !isSignUp.value

  // Cập nhật URL trình duyệt cho đúng trạng thái
  // Nếu chuyển sang Đăng ký -> URL là /signup, ngược lại là /login
  const newPath = isSignUp.value ? '/signup' : '/login'
  router.push(newPath)

  // Reset form
  formData.username = ''
  formData.email = ''
  formData.password = ''
}

// --- XỬ LÝ ĐĂNG NHẬP (LOGIN) ---
const handleLogin = () => {
  if (!formData.username || !formData.password) {
    alert('Vui lòng nhập đầy đủ thông tin!')
    return
  }

  const foundUser = users.find(
    (u) => u.username === formData.username && u.password === formData.password,
  )

  if (foundUser) {
    if (foundUser.enabled === false) {
      alert('Tài khoản này đã bị khóa!')
      return
    }
    localStorage.setItem('currentUser', JSON.stringify(foundUser))
    router.push('/')
  } else {
    alert('Sai tên đăng nhập hoặc mật khẩu!')
  }
}

// --- XỬ LÝ ĐĂNG KÝ (SIGNUP) ---
const handleSignUp = () => {
  if (!formData.username || !formData.email || !formData.password) {
    alert('Vui lòng nhập đầy đủ thông tin!')
    return
  }

  const exists = users.some((u) => u.username === formData.username)
  if (exists) {
    alert('Username này đã có người sử dụng!')
    return
  }

  const newUser = {
    username: formData.username,
    password: formData.password,
    fullname: formData.username,
    email: formData.email,
    enabled: true,
    admin: false,
  }

  users.push(newUser)
  alert('Đăng ký thành công! Hãy đăng nhập ngay.')

  // Chuyển về form Login
  toggleForm()
}
</script>

<template>
  <div class="login-page-container">
    <div class="wrapper" :class="{ active: isSignUp }">
      <div class="form-wrapper sign-up">
        <form @submit.prevent="handleSignUp">
          <h2>Sign Up</h2>
          <div class="input-group">
            <input type="text" v-model="formData.username" required />
            <label>Username</label>
          </div>
          <div class="input-group">
            <input type="email" v-model="formData.email" required />
            <label>Email</label>
          </div>
          <div class="input-group">
            <input type="password" v-model="formData.password" required />
            <label>Password</label>
          </div>
          <button type="submit" class="btn">Sign Up</button>
          <div class="sign-link">
            <p>
              Already have an account?
              <a href="#" @click.prevent="toggleForm" class="signIn-link">Login</a>
            </p>
          </div>
        </form>
      </div>

      <div class="form-wrapper sign-in">
        <form @submit.prevent="handleLogin">
          <h2>Login</h2>
          <div class="input-group">
            <input type="text" v-model="formData.username" required />
            <label>Username</label>
          </div>
          <div class="input-group">
            <input type="password" v-model="formData.password" required />
            <label>Password</label>
          </div>
          <div class="forgot-pass">
            <a href="#">Forgot Password?</a>
          </div>
          <button type="submit" class="btn">Login</button>
          <div class="sign-link">
            <p>
              Don't have an account?
              <a href="#" @click.prevent="toggleForm" class="signUp-link">Sign Up</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Giữ nguyên CSS cũ của bạn, không cần thay đổi gì ở đây */
.login-page-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #1e2022;
  overflow: hidden;
  padding-top: 80px; /* Đảm bảo không bị header che nếu có */
}

.wrapper {
  position: relative;
  width: 400px;
  height: 500px;
  background: rgba(0, 0, 0, 0.6);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  backdrop-filter: blur(20px);
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  transition: height 0.2s ease;
}

.form-wrapper {
  position: absolute;
  width: 100%;
  padding: 40px;
  transition:
    transform 0.5s ease-in-out,
    opacity 0.5s ease-in-out;
}

.sign-up {
  transform: translateX(100%);
  opacity: 0;
  z-index: 5;
}

.sign-in {
  transform: translateX(0);
  opacity: 1;
  z-index: 10;
}

.wrapper.active .sign-in {
  transform: translateX(-100%);
  opacity: 0;
}

.wrapper.active .sign-up {
  transform: translateX(0);
  opacity: 1;
}

h2 {
  font-size: 2em;
  color: #fff;
  text-align: center;
}

.input-group {
  position: relative;
  margin: 30px 0;
  border-bottom: 2px solid #fff;
}

.input-group label {
  position: absolute;
  top: 50%;
  left: 5px;
  transform: translateY(-50%);
  font-size: 1em;
  color: #fff;
  pointer-events: none;
  transition: 0.5s;
}

.input-group input {
  width: 100%;
  height: 50px;
  background: transparent;
  border: none;
  outline: none;
  font-size: 1em;
  color: #fff;
  padding: 0 35px 0 5px;
}

.input-group input:focus ~ label,
.input-group input:valid ~ label {
  top: -5px;
  color: #00f2fe;
}

.btn {
  width: 100%;
  height: 45px;
  background: #fff;
  border: none;
  outline: none;
  border-radius: 40px;
  cursor: pointer;
  font-size: 1em;
  color: #333;
  font-weight: 500;
  transition: 0.3s;
}

.btn:hover {
  background: #00f2fe;
  color: #000;
  box-shadow: 0 0 10px #00f2fe;
}

.sign-link {
  font-size: 0.9em;
  text-align: center;
  margin: 25px 0 10px;
  color: #fff;
}

.sign-link p a {
  color: #00f2fe;
  text-decoration: none;
  font-weight: 600;
}

.sign-link p a:hover {
  text-decoration: underline;
}

.forgot-pass {
  margin: -15px 0 15px;
}
.forgot-pass a {
  color: #fff;
  text-decoration: none;
}
.forgot-pass a:hover {
  text-decoration: underline;
  color: #00f2fe;
}
</style>
