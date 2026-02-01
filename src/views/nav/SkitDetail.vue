<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
// Import thêm comments và users từ DB của bạn
import { skits, cates, comments, users } from '@/db/index.js'

const route = useRoute()
const router = useRouter()

// 1. LẤY THÔNG TIN USER ĐANG ĐĂNG NHẬP (Để cho phép bình luận)
const currentUser = ref(null)
onMounted(() => {
  const savedUser = localStorage.getItem('currentUser')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
  }
})

// 2. TÌM BÀI VIẾT DỰA TRÊN URL
const skit = computed(() => {
  const idFromUrl = route.params?.id
  if (!idFromUrl) return null
  return skits.find((item) => item.id == idFromUrl) || null
})

// 3. LẤY DANH SÁCH BÌNH LUẬN (Lọc theo bài viết + Sắp xếp mới nhất)
const filteredComments = computed(() => {
  if (!skit.value) return []
  return (
    comments
      .filter((c) => c.skitId == skit.value.id)
      // Sắp xếp giảm dần theo thời gian (cần đảm bảo format time chuẩn hoặc so sánh string ISO)
      // Ở đây mình reverse để cái mới thêm vào (push) hiện lên đầu nếu danh sách xếp theo thứ tự thêm
      .slice()
      .reverse()
  )
})

// Helper: Lấy tên chuyên mục
const getCateName = (id) => {
  const cate = cates.find((c) => c.id === id)
  return cate?.name || 'Chưa phân loại'
}

// Helper: Lấy Avatar User để hiển thị trong list comment
const getUserAvatar = (username) => {
  // Tìm user trong DB để lấy avatar mới nhất
  const u = users.find((user) => user.username === username)
  if (u && u.avatar && u.avatar.length > 2) return u.avatar
  return username.charAt(0).toUpperCase()
}

// 4. XỬ LÝ ĐĂNG BÌNH LUẬN MỚI
const newCommentContent = ref('')

const submitComment = () => {
  // Chưa đăng nhập -> Đuổi về Login
  if (!currentUser.value) {
    if (confirm('Bạn cần đăng nhập để bình luận. Đi tới trang đăng nhập ngay?')) {
      router.push('/login')
    }
    return
  }

  // Chưa nhập gì -> Báo lỗi
  if (!newCommentContent.value.trim()) return alert('Vui lòng nhập nội dung bình luận!')

  // Tạo comment mới
  const newCmt = {
    id: Date.now(), // ID duy nhất
    skitId: skit.value.id,
    author: currentUser.value.username,
    content: newCommentContent.value,
    time: new Date().toLocaleString('vi-VN'), // Lấy giờ hiện tại format Việt Nam
  }

  // Thêm vào mảng comments (Watcher bên db/index.js sẽ tự lưu vào LocalStorage)
  comments.push(newCmt)

  // Xóa ô nhập liệu
  newCommentContent.value = ''
}
</script>

<template>
  <main class="container py-5 mt-5 pt-5">
    <div
      v-if="skit"
      class="card bg-dark text-white border-secondary shadow-lg animate-fade-in mb-5"
    >
      <div
        class="card-header border-secondary d-flex justify-content-between align-items-center py-3"
      >
        <h5 class="m-0 text-info fw-bold"><i class="bi bi-file-text me-2"></i>Chi tiết bài viết</h5>
        <router-link to="/explore" class="btn btn-sm btn-outline-light rounded-pill px-3">
          <i class="bi bi-arrow-left"></i> Quay lại Explore
        </router-link>
      </div>

      <div class="card-body p-4">
        <div class="row g-4">
          <div class="col-md-5">
            <div class="img-wrapper">
              <img
                :src="skit.image"
                class="img-fluid rounded border border-secondary w-100 object-fit-cover shadow-sm"
                :alt="skit.title"
              />
            </div>
          </div>

          <div class="col-md-7">
            <ul class="list-group list-group-flush">
              <li class="list-group-item bg-transparent text-white border-secondary px-0">
                <span class="text-secondary">Mã bài viết:</span>
                <span class="badge bg-secondary ms-2">#{{ skit.id }}</span>
              </li>

              <li class="list-group-item bg-transparent text-white border-secondary px-0 py-3">
                <h2 class="d-block text-gradient fw-bold mb-0">{{ skit.title }}</h2>
              </li>

              <li class="list-group-item bg-transparent text-white border-secondary px-0">
                <strong class="text-secondary">Chuyên mục:</strong>
                <span class="badge bg-info text-dark ms-2">{{ getCateName(skit.cate) }}</span>
              </li>

              <li class="list-group-item bg-transparent text-white border-secondary px-0">
                <strong class="text-secondary">Tác giả:</strong>
                <span class="text-info ms-2 fw-bold">@{{ skit.author }}</span>
              </li>

              <li class="list-group-item bg-transparent text-white border-0 px-0 pt-3">
                <strong class="text-secondary d-block mb-2">Nội dung:</strong>
                <div class="p-3 rounded bg-content text-light-50 lh-lg">
                  {{ skit.content }}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card-footer border-secondary bg-transparent p-4">
        <h5 class="text-white mb-4">
          <i class="bi bi-chat-dots-fill me-2 text-info"></i>
          Bình luận ({{ filteredComments.length }})
        </h5>

        <div class="comments-list mb-4">
          <div
            v-if="filteredComments.length === 0"
            class="text-center text-secondary py-3 opacity-50"
          >
            <i class="bi bi-chat-square-text fs-2 d-block mb-2"></i>
            Chưa có bình luận nào. Hãy là người đầu tiên!
          </div>

          <div
            v-for="cmt in filteredComments"
            :key="cmt.id"
            class="comment-item d-flex gap-3 mb-3 animate-up"
          >
            <div class="cmt-avatar">
              <img
                v-if="getUserAvatar(cmt.author).length > 5"
                :src="getUserAvatar(cmt.author)"
                class="avatar-img"
              />
              <span v-else>{{ getUserAvatar(cmt.author) }}</span>
            </div>

            <div class="cmt-content flex-grow-1">
              <div class="d-flex align-items-baseline gap-2">
                <span class="fw-bold text-info">{{ cmt.author }}</span>
                <small class="text-secondary" style="font-size: 0.75rem">{{ cmt.time }}</small>
              </div>
              <div class="p-2 mt-1 rounded bg-comment-bubble text-white-50">
                {{ cmt.content }}
              </div>
            </div>
          </div>
        </div>

        <div class="comment-form d-flex gap-3 align-items-start">
          <div class="cmt-avatar current-user">
            <template v-if="currentUser">
              <img
                v-if="currentUser.avatar && currentUser.avatar.length > 5"
                :src="currentUser.avatar"
                class="avatar-img"
              />
              <span v-else>{{ currentUser.fullname.charAt(0).toUpperCase() }}</span>
            </template>
            <span v-else><i class="bi bi-person"></i></span>
          </div>

          <div class="flex-grow-1">
            <textarea
              v-model="newCommentContent"
              class="form-control bg-dark text-white border-secondary mb-2"
              rows="2"
              placeholder="Viết bình luận của bạn..."
              :disabled="!currentUser"
            ></textarea>

            <div class="d-flex justify-content-end">
              <button
                v-if="currentUser"
                @click="submitComment"
                class="btn btn-info rounded-pill px-4 fw-bold"
              >
                Gửi <i class="bi bi-send-fill ms-1"></i>
              </button>
              <router-link v-else to="/login" class="btn btn-outline-secondary rounded-pill px-4">
                Đăng nhập để bình luận
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5 mt-5">
      <div class="spinner-border text-info mb-3" role="status"></div>
      <h4 class="text-secondary">Đang tải dữ liệu...</h4>
    </div>
  </main>
</template>

<style scoped>
/* --- STYLE BÀI VIẾT --- */
.text-gradient {
  background: linear-gradient(90deg, #00f2fe, #bd00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 30px rgba(0, 242, 254, 0.3);
}

.bg-content {
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.object-fit-cover {
  object-fit: cover;
  height: 100%;
  min-height: 300px;
}

.card {
  border-radius: 16px;
  background-color: #1e2022;
  border-color: rgba(255, 255, 255, 0.1) !important;
}

.card-header {
  background-color: rgba(0, 0, 0, 0.2);
  border-bottom-color: rgba(255, 255, 255, 0.1) !important;
}

/* --- STYLE BÌNH LUẬN --- */
.cmt-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #333;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid rgba(255, 255, 255, 0.2);
  overflow: hidden;
}

.cmt-avatar span {
  font-weight: bold;
  color: #fff;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bg-comment-bubble {
  background-color: rgba(255, 255, 255, 0.08);
  border-radius: 0 12px 12px 12px;
  font-size: 0.95rem;
}

.form-control:focus {
  background-color: #1e2022;
  color: #fff;
  border-color: #00f2fe;
  box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out;
}
.animate-up {
  animation: slideUp 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
