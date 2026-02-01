<script setup>
import { ref, computed } from 'vue'
// Import dữ liệu giả lập từ db
import { skits, cates } from '@/db/index.js'

defineOptions({
  name: 'ArticleView',
})

const selectedCateId = ref('all')

// Logic lọc bài viết theo chuyên mục
const filteredSkits = computed(() => {
  if (!skits) return []
  if (selectedCateId.value === 'all') return skits
  return skits.filter((skit) => skit?.cate === selectedCateId.value)
})

// Lấy tên chuyên mục đang chọn để hiển thị trên nút Filter
const selectedCateName = computed(() => {
  if (selectedCateId.value === 'all') return 'Tất cả chuyên mục'
  const cate = cates?.find((c) => c.id === selectedCateId.value)
  return cate?.name || 'Lọc bài viết'
})

// Hàm chọn chuyên mục
const selectCate = (id) => {
  selectedCateId.value = id
}

// Hàm lấy tên chuyên mục cho từng thẻ bài viết
const getCateName = (id) => {
  return cates?.find((c) => c.id === id)?.name || 'N/A'
}
</script>

<template>
  <div class="article-section py-4 container mt-5 pt-5">
    <div class="d-flex justify-content-between align-items-center mb-5">
      <h2 class="text-white fw-bold m-0 border-start border-4 border-info ps-3">Explore Skits</h2>

      <div class="dropdown">
        <button
          type="button"
          class="btn btn-outline-info dropdown-toggle rounded-pill px-4"
          data-bs-toggle="dropdown"
        >
          <i class="bi bi-funnel me-2"></i>
          {{ selectedCateName }}
        </button>
        <ul class="dropdown-menu dropdown-menu-dark shadow-lg">
          <li>
            <a href="#" class="dropdown-item" @click.prevent="selectCate('all')">
              Tất cả bài viết
            </a>
          </li>
          <li><hr class="dropdown-divider" /></li>
          <li v-for="cate in cates" :key="cate.id">
            <a href="#" class="dropdown-item" @click.prevent="selectCate(cate.id)">
              {{ cate.name }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="row g-4">
      <div v-for="skit in filteredSkits" :key="skit?.id" class="col-md-6 col-lg-4 animate-in">
        <div class="card h-100 bg-dark text-white border-secondary skit-card shadow-sm">
          <div class="overflow-hidden card-img-top-wrapper">
            <img :src="skit?.image" class="card-img-top hover-zoom" :alt="skit?.title" />
          </div>

          <div class="card-body">
            <span class="badge rounded-pill bg-info text-dark mb-2">
              {{ getCateName(skit?.cate) }}
            </span>

            <h5 class="card-title fw-bold text-gradient mt-2">{{ skit?.title }}</h5>

            <p class="card-text text-secondary small text-truncate-3">{{ skit?.content }}</p>
          </div>

          <div
            class="card-footer bg-transparent border-secondary d-flex justify-content-between align-items-center py-3"
          >
            <div class="author-info d-flex align-items-center">
              <div class="avatar-xs me-2">
                {{ skit?.author ? skit.author.charAt(0).toUpperCase() : '?' }}
              </div>
              <small class="text-muted">By {{ skit?.author || 'Ẩn danh' }}</small>
            </div>

            <router-link
              :to="'/skit/' + skit?.id"
              class="btn btn-sm btn-link text-info p-0 text-decoration-none fw-bold stretched-link"
            >
              Read more <i class="bi bi-arrow-right"></i>
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <div v-if="filteredSkits.length === 0" class="text-center py-5 mt-5">
      <div class="empty-icon mb-3">
        <i class="bi bi-inbox fs-1 text-secondary opacity-50"></i>
      </div>
      <h4 class="text-secondary">Chưa có bài viết nào trong chuyên mục này!</h4>
      <button class="btn btn-outline-light mt-3" @click="selectCate('all')">Xem tất cả</button>
    </div>
  </div>
</template>

<style scoped>
/* Container ảnh để crop ảnh cho đều */
.card-img-top-wrapper {
  height: 200px; /* Chiều cao cố định cho ảnh */
  display: flex;
  align-items: center;
  justify-content: center;
  background: #121212;
}

.card-img-top {
  width: 100%;
  height: 100%;
  object-fit: cover; /* Đảm bảo ảnh không bị méo */
}

/* Hiệu ứng Zoom khi hover */
.hover-zoom {
  transition: transform 0.5s ease;
}
.skit-card:hover .hover-zoom {
  transform: scale(1.1);
}

.skit-card {
  transition: all 0.3s ease;
  border-radius: 16px;
  background-color: #1e2022; /* Màu nền thẻ tối hơn chút */
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
}

.skit-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 20px rgba(0, 242, 254, 0.15) !important;
  border-color: #0dcaf0 !important;
}

.text-gradient {
  background: linear-gradient(90deg, #00f2fe, #4facfe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.avatar-xs {
  width: 24px;
  height: 24px;
  background: linear-gradient(135deg, #00f2fe, #bd00ff);
  color: #fff;
  border-radius: 50%;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3; /* Giới hạn 3 dòng */
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Animation xuất hiện */
.animate-in {
  animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Stretched link giúp bấm vào bất cứ đâu trên thẻ cũng chuyển trang */
.stretched-link::after {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  content: '';
}
/* Fix lỗi dropdown bị che bởi stretched-link */
.card {
  position: relative;
}
</style>
