<script setup>
defineOptions({
  name: 'ProfileEditView',
})
import { reactive } from 'vue'

const props = defineProps(['user'])
const emit = defineEmits(['close', 'save'])

const editData = reactive({
  fullname: props.user.fullname,
  bio: props.user.bio,
  avatar: props.user.avatar,
  // Mặc định: Nếu avatar dài > 2 ký tự thì coi là Link/Ảnh, ngược lại là Text
  avatarType: props.user.avatar.length > 2 ? 'url' : 'text',
})

// --- 1. Hàm chuyển đổi chế độ an toàn (Fix lỗi cú pháp cũ) ---
const setAvatarMode = (mode) => {
  editData.avatarType = mode
  if (mode === 'text') {
    editData.avatar = 'B' // Mặc định chữ cái
  } else if (mode === 'url') {
    editData.avatar = '' // Xóa để nhập link
  } else if (mode === 'file') {
    editData.avatar = '' // Xóa để chọn file mới
  }
}

// --- 2. Xử lý khi chọn file từ máy tính ---
const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader()
    reader.onload = (e) => {
      // Lưu ảnh dưới dạng Base64 để hiển thị được ngay
      editData.avatar = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const handleSave = () => {
  emit('save', { ...editData })
}
</script>

<template>
  <div class="edit-overlay" @click.self="$emit('close')">
    <div class="edit-modal animate-pop">
      <div class="modal-header d-flex justify-content-between align-items-center mb-4">
        <h3 class="fw-bold text-white m-0">Edit Profile 🛠️</h3>
        <button class="btn-close-custom" @click="$emit('close')">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="modal-body">
        <div class="text-center mb-4">
          <div class="avatar-preview mx-auto mb-3">
            <img
              v-if="editData.avatarType !== 'text' && editData.avatar"
              :src="editData.avatar"
              class="avatar-img"
            />
            <span v-else>{{ editData.avatar || '?' }}</span>
          </div>

          <div class="d-flex justify-content-center gap-2 mb-3">
            <button
              class="btn-tiny"
              :class="{ active: editData.avatarType === 'text' }"
              @click="setAvatarMode('text')"
            >
              Text
            </button>
            <button
              class="btn-tiny"
              :class="{ active: editData.avatarType === 'url' }"
              @click="setAvatarMode('url')"
            >
              Link URL
            </button>
            <button
              class="btn-tiny"
              :class="{ active: editData.avatarType === 'file' }"
              @click="setAvatarMode('file')"
            >
              Upload
            </button>
          </div>

          <input
            v-if="editData.avatarType === 'url'"
            v-model="editData.avatar"
            type="text"
            class="form-control custom-input text-center"
            placeholder="Paste image URL here..."
          />

          <div v-if="editData.avatarType === 'file'" class="file-upload-box">
            <input
              type="file"
              id="profileUpload"
              class="d-none"
              accept="image/*"
              @change="handleFileUpload"
            />
            <label for="profileUpload" class="custom-file-label">
              <i class="bi bi-cloud-arrow-up-fill fs-5 text-info"></i>
              <span class="ms-2">Click to choose image</span>
            </label>
          </div>

          <input
            v-if="editData.avatarType === 'text'"
            v-model="editData.avatar"
            type="text"
            class="form-control custom-input text-center"
            placeholder="Initials (e.g. GB)"
            maxlength="2"
          />
        </div>

        <div class="mb-3">
          <label class="text-secondary small fw-bold mb-1">DISPLAY NAME</label>
          <input
            v-model="editData.fullname"
            type="text"
            class="form-control custom-input fw-bold"
          />
        </div>

        <div class="mb-3">
          <label class="text-secondary small fw-bold mb-1">BIO</label>
          <textarea v-model="editData.bio" class="form-control custom-input" rows="3"></textarea>
        </div>
      </div>

      <div class="modal-footer mt-4 d-flex justify-content-end gap-2">
        <button class="btn btn-outline-light rounded-pill px-4" @click="$emit('close')">
          Cancel
        </button>
        <button class="btn btn-neon rounded-pill px-5 fw-bold" @click="handleSave">
          Save Changes
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Overlay & Modal */
.edit-overlay {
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
.edit-modal {
  width: 90%;
  max-width: 500px;
  background: #1e2022;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 0 50px rgba(189, 0, 255, 0.2);
}

/* Avatar Preview */
.avatar-preview {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #00f2fe, #bd00ff);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: bold;
  color: #fff;
  overflow: hidden;
  border: 3px solid rgba(255, 255, 255, 0.2);
}
.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Switcher Buttons */
.btn-tiny {
  font-size: 0.75rem;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: transparent;
  color: #aaa;
  cursor: pointer;
  transition: 0.2s;
}
.btn-tiny:hover {
  color: #fff;
  border-color: #fff;
}
.btn-tiny.active {
  background: #fff;
  color: #000;
  border-color: #fff;
  font-weight: bold;
}

/* File Upload Styles */
.custom-file-label {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 45px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px dashed rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  cursor: pointer;
  transition: 0.3s;
  color: #ccc;
}
.custom-file-label:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: #00f2fe;
  color: #fff;
}

/* Input Styles */
.custom-input {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  border-radius: 12px;
  padding: 12px 15px;
}
.custom-input:focus {
  background: rgba(0, 0, 0, 0.4);
  border-color: #bd00ff;
  box-shadow: 0 0 10px rgba(189, 0, 255, 0.3);
  color: #fff;
  outline: none;
}

/* General Buttons */
.btn-close-custom {
  background: none;
  border: none;
  color: #fff;
  font-size: 1.5rem;
  cursor: pointer;
}
.btn-close-custom:hover {
  color: #ff4d4d;
}
.btn-neon {
  background: linear-gradient(90deg, #bd00ff, #ff0099);
  border: none;
  color: #fff;
  transition: 0.3s;
}
.btn-neon:hover {
  box-shadow: 0 0 20px rgba(189, 0, 255, 0.6);
  transform: translateY(-2px);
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
