<script setup>
defineOptions({
  name: 'HomeView',
})
import { ref, onMounted } from 'vue' // 1. Thêm onMounted
import { useRouter } from 'vue-router'
import { skits, cates, users } from '@/db/index.js'
import WritePost from './Write.vue'

const router = useRouter()
const showWriteModal = ref(false)

// 2. Tạo biến lưu người dùng hiện tại (Mặc định là null)
const currentUser = ref(null)

// 3. Lấy thông tin người dùng khi vào trang
onMounted(() => {
  const storedUser = localStorage.getItem('currentUser')
  if (storedUser) {
    currentUser.value = JSON.parse(storedUser)
  }
})

// Hàm kiểm tra đăng nhập trước khi viết bài
const handleOpenWrite = () => {
  if (currentUser.value) {
    // Đã có user trong biến -> Mở Modal
    showWriteModal.value = true
  } else {
    // Chưa có user -> Đá về Login
    if (confirm('Bạn cần đăng nhập để đăng bài viết. Đi đến trang đăng nhập ngay?')) {
      router.push('/login')
    }
  }
}

const getCateName = (id) => {
  const cate = cates.find((c) => c.id === id)
  return cate ? cate.name : 'General'
}

// 4. Sửa hàm lấy tên tác giả (So sánh với currentUser thay vì chuỗi cứng 'you')
const getAuthorName = (username) => {
  // Nếu username trùng với người đang đăng nhập
  if (currentUser.value && username === currentUser.value.username) {
    return `${currentUser.value.fullname} (Bạn)`
  }

  // Tìm trong danh sách users chung
  const user = users.find((u) => u.username === username)
  return user ? user.fullname : 'Unknown'
}

// 5. Sửa hàm đăng bài (Dùng username thật)
const handleNewPost = (postData) => {
  const newSkit = {
    id: Date.now(),
    title: postData.title,
    content: postData.content,
    cate: postData.cate || 'C1',
    image: postData.image || 'https://source.unsplash.com/random/400x250/?cyberpunk',

    // QUAN TRỌNG: Lấy username của người đang đăng nhập
    author: currentUser.value ? currentUser.value.username : 'anonymous',

    posted: 'Just now',
  }

  skits.unshift(newSkit)
  showWriteModal.value = false
}
</script>

<template>
  <div class="container py-5 mt-5">
    <div class="row mb-5">
      <div class="col-12">
        <div
          class="create-trigger-card d-flex align-items-center p-3 shadow-lg"
          @click="handleOpenWrite"
        >
          <div
            v-if="currentUser && currentUser.avatar && currentUser.avatar.length > 2"
            class="avatar-md me-3 p-0 overflow-hidden"
          >
            <img :src="currentUser.avatar" style="width: 100%; height: 100%; object-fit: cover" />
          </div>

          <div v-else-if="currentUser" class="avatar-md me-3">
            {{ currentUser.fullname.charAt(0).toUpperCase() }}
          </div>

          <div v-else class="avatar-md me-3 bg-secondary text-white-50">
            <i class="bi bi-person-fill"></i>
          </div>

          <div class="fake-input flex-grow-1">
            {{
              currentUser
                ? `Chào ${currentUser.fullname}, bạn đang nghĩ gì thế?`
                : 'Bạn đang nghĩ gì thế? Bấm vào đây để viết...'
            }}
            ✍️
          </div>

          <button class="btn btn-icon ms-3"><i class="bi bi-image text-info"></i></button>
          <button class="btn btn-icon"><i class="bi bi-emoji-smile text-warning"></i></button>
        </div>
      </div>
    </div>

    <h2 class="text-white fw-bold mb-4 border-start border-4 border-info ps-3">Latest Skits</h2>

    <div class="row g-4">
      <div v-for="skit in skits" :key="skit.id" class="col-12 col-md-6 col-lg-4 animate-new">
        <div class="card h-100 bg-dark text-white border-secondary skit-card shadow-sm">
          <div class="overflow-hidden card-img-container">
            <img
              :src="skit.image || 'https://via.placeholder.com/400x200?text=No+Image'"
              class="card-img-top hover-zoom"
              alt="..."
            />
          </div>

          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-info text-dark rounded-pill">{{ getCateName(skit.cate) }}</span>
              <small class="text-muted" style="font-size: 0.8rem">{{ skit.posted }}</small>
            </div>

            <h5 class="card-title fw-bold text-gradient mt-2">{{ skit.title }}</h5>

            <p class="card-text text-secondary small flex-grow-1 text-truncate-3">
              {{ skit.content }}
            </p>

            <router-link
              :to="'/skit/' + skit.id"
              class="btn btn-outline-info btn-sm rounded-pill mt-3 w-100"
            >
              Read More <i class="bi bi-arrow-right ms-1"></i>
            </router-link>
          </div>

          <div class="card-footer border-secondary bg-transparent py-3">
            <div class="d-flex align-items-center">
              <div class="avatar-sm me-2">{{ skit.author.charAt(0).toUpperCase() }}</div>
              <span class="small text-secondary">
                By: <strong class="text-white">{{ getAuthorName(skit.author) }}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Transition name="fade">
      <WritePost v-if="showWriteModal" @close="showWriteModal = false" @submit="handleNewPost" />
    </Transition>
  </div>
</template>

<style scoped>
/* Giữ nguyên CSS cũ của bạn */
.create-trigger-card {
  background: #1e2022;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.create-trigger-card:hover {
  background: rgba(255, 255, 255, 0.05);
  border-color: #00f2fe;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 242, 254, 0.15);
}

.fake-input {
  background: transparent;
  color: rgba(255, 255, 255, 0.5);
  font-size: 1rem;
  padding: 0 10px;
  user-select: none;
}
.create-trigger-card:hover .fake-input {
  color: #fff;
}

.avatar-md {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #bd00ff, #00f2fe);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #000;
  font-size: 14px; /* Tăng size chữ lên xíu cho đẹp */
  overflow: hidden; /* Để bo tròn ảnh */
}

.btn-icon {
  font-size: 1.2rem;
  background: none;
  border: none;
  transition: 0.2s;
}
.btn-icon:hover {
  transform: scale(1.2);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.card-img-container {
  height: 220px;
  width: 100%;
  background-color: #1a1a1a;
}
.card-img-top {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.skit-card {
  transition: all 0.3s ease;
  border-radius: 16px;
  background-color: #1e2022;
}
.skit-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 25px rgba(0, 242, 254, 0.15);
  border-color: #00f2fe !important;
}
.text-gradient {
  background: linear-gradient(90deg, #00f2fe, #4facfe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.hover-zoom {
  transition: transform 0.5s ease;
}
.skit-card:hover .hover-zoom {
  transform: scale(1.1);
}
.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.avatar-sm {
  width: 28px;
  height: 28px;
  background: linear-gradient(135deg, #00f2fe, #4facfe);
  color: #000;
  border-radius: 50%;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}
.animate-new {
  animation: slideDown 0.5s ease-out;
}
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
