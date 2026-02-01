<script setup>
defineOptions({
  name: 'ProfileView',
})
import { ref, computed, reactive, onMounted } from 'vue' // Thêm onMounted
import { useRouter } from 'vue-router'
import { skits, cates, users } from '@/db/index.js' // Import users để cập nhật nếu cần
import ProfileEditView from '@/views/nav/Profileedit.vue'
import WritePost from '@/views/nav/Write.vue'

const router = useRouter()

// 1. KHỞI TẠO DỮ LIỆU RỖNG (Hoặc mặc định)
const currentUser = reactive({
  username: '',
  fullname: '',
  avatar: '',
  bio: '',
  stats: { posts: 0, followers: 0, following: 0 },
})

const localSkits = ref([...skits])
const showWriteModal = ref(false)
const showEditModal = ref(false)

// 2. LẤY DỮ LIỆU TỪ LOCALSTORAGE KHI TRANG LOAD
onMounted(() => {
  const storedUser = localStorage.getItem('currentUser')

  if (storedUser) {
    const userData = JSON.parse(storedUser)

    // Gán dữ liệu từ LocalStorage vào biến Reactive
    currentUser.username = userData.username
    currentUser.fullname = userData.fullname
    currentUser.email = userData.email

    // Xử lý các trường có thể thiếu (nếu user mới tạo chưa có)
    currentUser.avatar = userData.avatar || userData.fullname.charAt(0).toUpperCase()
    currentUser.bio = userData.bio || 'Thành viên mới của Confession 🚀'
    currentUser.stats = userData.stats || { posts: 0, followers: 0, following: 0 }
  } else {
    // Nếu không tìm thấy user (chưa đăng nhập), đá về trang login
    router.push('/login')
  }
})

// 3. LỌC BÀI VIẾT CỦA ĐÚNG USER ĐANG ĐĂNG NHẬP
const myPosts = computed(() => {
  if (!currentUser.username) return []
  return localSkits.value.filter((post) => post.author === currentUser.username)
})

const getCateName = (id) => cates.find((c) => c.id === id)?.name || 'General'

const handleNewPost = (postData) => {
  const newSkit = {
    id: Date.now(),
    ...postData,
    cate: postData.cate || 'C1',
    image: postData.image || 'https://source.unsplash.com/random/400x250/?cyberpunk',
    author: currentUser.username, // Dùng username thật
    posted: 'Just now',
  }
  localSkits.value.unshift(newSkit)

  // Cập nhật số lượng bài viết ảo
  currentUser.stats.posts++

  showWriteModal.value = false
}

// 4. CẬP NHẬT PROFILE (Lưu cả vào LocalStorage và Database ảo)
const handleUpdateProfile = (newData) => {
  // Cập nhật giao diện
  currentUser.fullname = newData.fullname
  currentUser.bio = newData.bio
  currentUser.avatar = newData.avatar

  // Cập nhật vào LocalStorage (để F5 không bị mất)
  const storedUser = JSON.parse(localStorage.getItem('currentUser'))
  const updatedUser = { ...storedUser, ...newData }
  localStorage.setItem('currentUser', JSON.stringify(updatedUser))

  // Cập nhật vào danh sách Users chung (trong db/index.js)
  const userIndex = users.findIndex((u) => u.username === currentUser.username)
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...newData }
  }

  showEditModal.value = false
}
</script>

<template>
  <div class="container py-5 mt-5">
    <div class="profile-header mb-5 animate-fade-in">
      <div class="cover-image"></div>
      <div class="profile-info-wrapper text-center">
        <div class="profile-avatar">
          <img
            v-if="currentUser.avatar && currentUser.avatar.length > 2"
            :src="currentUser.avatar"
            class="avatar-img-full"
          />
          <span v-else>{{
            currentUser.fullname ? currentUser.fullname.charAt(0).toUpperCase() : 'U'
          }}</span>
        </div>

        <h2 class="fw-bold text-white mt-3">{{ currentUser.fullname }}</h2>
        <p class="text-info small">@{{ currentUser.username }}</p>

        <p class="text-secondary mt-2 mb-4 px-3" style="max-width: 600px; margin: 0 auto">
          {{ currentUser.bio }}
        </p>

        <div class="d-flex justify-content-center gap-4 text-white mb-4">
          <div class="stat-item">
            <h4 class="fw-bold m-0">{{ myPosts.length }}</h4>
            <small class="text-secondary">Posts</small>
          </div>
          <div class="stat-item">
            <h4 class="fw-bold m-0">{{ currentUser.stats.followers || 0 }}</h4>
            <small class="text-secondary">Followers</small>
          </div>
          <div class="stat-item">
            <h4 class="fw-bold m-0">{{ currentUser.stats.following || 0 }}</h4>
            <small class="text-secondary">Following</small>
          </div>
        </div>

        <button class="btn btn-outline-info rounded-pill px-4 btn-sm" @click="showEditModal = true">
          <i class="bi bi-pencil-square me-2"></i> Edit Profile
        </button>
      </div>
    </div>

    <hr class="border-secondary my-5 opacity-25" />

    <div class="row justify-content-center mb-5">
      <div class="col-12 col-md-10">
        <div
          class="create-trigger-card d-flex align-items-center p-3 shadow-lg"
          @click="showWriteModal = true"
        >
          <div class="avatar-sm-trigger me-3">
            <img
              v-if="currentUser.avatar && currentUser.avatar.length > 2"
              :src="currentUser.avatar"
              class="avatar-img-full"
            />
            <span v-else>{{
              currentUser.fullname ? currentUser.fullname.charAt(0).toUpperCase() : 'U'
            }}</span>
          </div>
          <div class="fake-input flex-grow-1">Viết gì đó lên tường nhà bạn đi... ✍️</div>
          <button class="btn btn-icon">
            <i class="bi bi-plus-circle-fill text-info fs-4"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="d-flex align-items-center mb-4 ps-2 border-start border-4 border-info">
      <h3 class="text-white fw-bold m-0">My Skits</h3>
      <span class="badge bg-dark border border-secondary text-secondary ms-3 rounded-pill">
        {{ myPosts.length }}
      </span>
    </div>

    <div v-if="myPosts.length > 0" class="row g-4">
      <div v-for="skit in myPosts" :key="skit.id" class="col-12 col-md-6 col-lg-4 animate-up">
        <div class="card h-100 bg-dark text-white border-secondary skit-card shadow-sm">
          <div class="overflow-hidden card-img-container position-relative">
            <img
              :src="skit.image || 'https://via.placeholder.com/400x200'"
              class="card-img-top hover-zoom"
            />
            <button class="btn-delete-post"><i class="bi bi-trash"></i></button>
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
              class="btn btn-outline-light btn-sm rounded-pill mt-3 w-100"
            >
              View Your Post
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <div class="text-secondary opacity-50 mb-3"><i class="bi bi-journal-x fs-1"></i></div>
      <h5 class="text-secondary">Bạn chưa đăng bài viết nào cả.</h5>
      <button class="btn btn-link text-info text-decoration-none" @click="showWriteModal = true">
        Đăng ngay bài đầu tiên!
      </button>
    </div>

    <Transition name="fade">
      <WritePost v-if="showWriteModal" @close="showWriteModal = false" @submit="handleNewPost" />
    </Transition>

    <Transition name="fade">
      <ProfileEditView
        v-if="showEditModal"
        :user="currentUser"
        @close="showEditModal = false"
        @save="handleUpdateProfile"
      />
    </Transition>
  </div>
</template>

<style scoped>
/* Giữ nguyên toàn bộ CSS của bạn, không cần sửa gì ở đây */
.cover-image {
  height: 250px;
  background: linear-gradient(to right bottom, #00f2fe, #bd00ff);
  border-radius: 20px 20px 0 0;
  opacity: 0.8;
  mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
}
.profile-info-wrapper {
  margin-top: -80px;
  position: relative;
  z-index: 2;
}
.profile-avatar {
  width: 150px;
  height: 150px;
  margin: 0 auto;
  background: #1e2022;
  border-radius: 50%;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.profile-avatar span {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #00f2fe, #bd00ff);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: bold;
  color: #fff;
  box-shadow: 0 0 30px rgba(0, 242, 254, 0.5);
}
.avatar-img-full {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
.stat-item {
  text-align: center;
  min-width: 80px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
}
.create-trigger-card {
  background: #1e2022;
  border: 1px dashed rgba(255, 255, 255, 0.2);
  border-radius: 50px;
  cursor: pointer;
  transition: 0.3s;
}
.create-trigger-card:hover {
  border-color: #00f2fe;
  background: rgba(0, 242, 254, 0.05);
  transform: scale(1.01);
}
.avatar-sm-trigger {
  width: 35px;
  height: 35px;
  background: #fff;
  color: #000;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  overflow: hidden;
}
.fake-input {
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.95rem;
}
.skit-card {
  border-radius: 16px;
  transition: 0.3s;
  background: #1e2022;
}
.skit-card:hover {
  transform: translateY(-5px);
  border-color: #00f2fe !important;
}
.card-img-container {
  height: 180px;
  width: 100%;
  background: #000;
}
.card-img-top {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.text-gradient {
  background: linear-gradient(90deg, #00f2fe, #bd00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.btn-delete-post {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: #ff4d4d;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: 0.3s;
  cursor: pointer;
}
.skit-card:hover .btn-delete-post {
  opacity: 1;
}
.btn-delete-post:hover {
  background: #ff4d4d;
  color: #fff;
}
.animate-fade-in {
  animation: fadeIn 0.8s ease-out;
}
.animate-up {
  animation: slideUp 0.5s ease-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
