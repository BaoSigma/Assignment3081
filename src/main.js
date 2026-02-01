import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 1. Import router từ file bạn đã tạo

// Import CSS (giữ nguyên các dòng import CSS của bạn)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const app = createApp(App)

// 2. QUAN TRỌNG: Phải dùng dòng này ĐỂ KÍCH HOẠT Router
app.use(router)

// 3. Sau khi use(router) xong mới được mount
app.mount('#app')
