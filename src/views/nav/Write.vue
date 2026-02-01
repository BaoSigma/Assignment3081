<script setup>
defineOptions({
  name: 'WriteView',
})
import { reactive, ref } from 'vue'
import { cates } from '@/db/index.js'

// Định nghĩa sự kiện
const emit = defineEmits(['close', 'submit'])

// Biến kiểm soát chế độ ảnh: 'url' (Link) hoặc 'file' (Upload)
const imageMode = ref('url')

const newPost = reactive({
  title: '',
  content: '',
  cate: '',
  image: '',
})

// Xử lý khi chọn file từ máy
const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    // Kiểm tra định dạng ảnh
    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chỉ chọn file ảnh!')
      return
    }

    // Đọc file và chuyển thành Base64 để hiển thị preview
    const reader = new FileReader()
    reader.onload = (e) => {
      newPost.image = e.target.result // Lưu chuỗi base64 vào biến image
    }
    reader.readAsDataURL(file)
  }
}

// Chuyển đổi chế độ (Reset ảnh khi chuyển để tránh lỗi)
const switchMode = (mode) => {
  imageMode.value = mode
  newPost.image = ''
}

const handleSubmit = () => {
  if (!newPost.title || !newPost.content) return
  emit('submit', { ...newPost })
  // Reset form
  newPost.title = ''
  newPost.content = ''
  newPost.image = ''
  newPost.cate = ''
}
</script>

<template>
  <div class="write-overlay" @click.self="$emit('close')">
    <div class="write-modal animate-pop">
      <div class="modal-header d-flex justify-content-between align-items-center mb-4">
        <h3 class="fw-bold text-white m-0">Create New Skit ✨</h3>
        <button class="btn-close-custom" @click="$emit('close')">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="modal-body">
        <div class="mb-3">
          <label class="text-secondary small fw-bold mb-1">TITLE</label>
          <input
            v-model="newPost.title"
            type="text"
            class="form-control custom-input title-input"
            placeholder="Tiêu đề bài viết..."
          />
        </div>

        <div class="mb-3">
          <label class="text-secondary small fw-bold mb-1">CONTENT</label>
          <textarea
            v-model="newPost.content"
            class="form-control custom-input content-input"
            rows="4"
            placeholder="Bạn đang nghĩ gì thế?"
          ></textarea>
        </div>

        <div class="row g-3">
          <div class="col-md-5">
            <label class="text-secondary small fw-bold mb-1">CATEGORY</label>
            <select v-model="newPost.cate" class="form-select custom-input">
              <option value="" disabled selected>Chọn chủ đề</option>
              <option v-for="c in cates" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>

          <div class="col-md-7">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <label class="text-secondary small fw-bold">IMAGE SOURCE</label>
              <div class="mode-switcher d-flex gap-2">
                <span
                  class="mode-btn"
                  :class="{ active: imageMode === 'url' }"
                  @click="switchMode('url')"
                  >Link URL</span
                >
                <span class="text-secondary">|</span>
                <span
                  class="mode-btn"
                  :class="{ active: imageMode === 'file' }"
                  @click="switchMode('file')"
                  >Upload</span
                >
              </div>
            </div>

            <input
              v-if="imageMode === 'url'"
              v-model="newPost.image"
              type="text"
              class="form-control custom-input"
              placeholder="https://example.com/image.jpg"
            />

            <div v-else class="file-upload-wrapper">
              <input
                type="file"
                id="fileInput"
                class="d-none"
                accept="image/*"
                @change="handleFileUpload"
              />
              <label for="fileInput" class="custom-file-label">
                <i class="bi bi-cloud-arrow-up text-info fs-5"></i>
                <span class="ms-2 text-white-50">Click to choose image</span>
              </label>
            </div>
          </div>
        </div>

        <div
          v-if="newPost.image"
          class="mt-3 p-2 border border-secondary rounded bg-dark text-center"
        >
          <p class="small text-muted mb-1 text-start">Preview:</p>
          <img
            :src="newPost.image"
            class="img-fluid rounded"
            style="max-height: 150px; object-fit: contain"
          />
        </div>
      </div>

      <div class="modal-footer mt-4 d-flex justify-content-end gap-2">
        <button class="btn btn-outline-light rounded-pill px-4" @click="$emit('close')">Hủy</button>
        <button
          class="btn btn-neon rounded-pill px-5 fw-bold"
          @click="handleSubmit"
          :disabled="!newPost.title || !newPost.content"
        >
          Đăng bài 🚀
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Overlay nền tối mờ */
.write-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(5px);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Modal chính */
.write-modal {
  width: 90%;
  max-width: 700px;
  background: #1e2022;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 0 50px rgba(0, 242, 254, 0.15);
}

/* --- INPUT STYLES --- */
.custom-input {
  background: rgba(255, 255, 255, 0.05); /* Nền kính mờ */
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 12px;
  padding: 12px 15px;
  transition: all 0.3s ease;
}
.custom-input:focus {
  background: rgba(0, 0, 0, 0.4);
  border-color: #00f2fe;
  box-shadow: 0 0 15px rgba(0, 242, 254, 0.2);
  color: #fff;
  outline: none;
}
.custom-input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}
.title-input {
  font-size: 1.2rem;
  font-weight: bold;
}
.content-input {
  resize: none;
}

/* --- SELECT BOX CUSTOM (Mũi tên Neon + Fix nền trắng) --- */
select.custom-input {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2300f2fe' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.2em;
  padding-right: 2.5rem !important;
  cursor: pointer;
}
select.custom-input option {
  background-color: #1e2022;
  color: #fff;
  padding: 15px;
  font-size: 1rem;
}
select.custom-input option:checked,
select.custom-input option:hover {
  background-color: #00f2fe !important;
  color: #000 !important;
  font-weight: bold;
}

/* --- IMAGE SWITCHER STYLES --- */
.mode-btn {
  cursor: pointer;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.5);
  transition: 0.3s;
}
.mode-btn:hover {
  color: #fff;
}
.mode-btn.active {
  color: #00f2fe;
  font-weight: bold;
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* --- FILE UPLOAD STYLES --- */
.custom-file-label {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 50px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px dashed rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  cursor: pointer;
  transition: 0.3s;
}
.custom-file-label:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: #00f2fe;
}

/* --- BUTTONS & ANIMATION --- */
.btn-close-custom {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
  transition: 0.3s;
}
.btn-close-custom:hover {
  color: #ff4d4d;
  transform: rotate(90deg);
}

.btn-neon {
  background: linear-gradient(90deg, #00f2fe, #bd00ff);
  border: none;
  color: #fff;
  transition: 0.3s;
}
.btn-neon:hover {
  box-shadow: 0 0 20px rgba(0, 242, 254, 0.6);
  transform: translateY(-2px);
}
.btn-neon:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.animate-pop {
  animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
@keyframes popIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
