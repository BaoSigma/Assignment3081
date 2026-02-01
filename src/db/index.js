import { reactive, watch } from 'vue'

// ==========================================================
// 1. XỬ LÝ DANH SÁCH USER (QUAN TRỌNG: CẦN LƯU LOCALSTORAGE)
// ==========================================================

// Dữ liệu mẫu ban đầu (chỉ dùng khi chưa có gì trong LocalStorage)
const defaultUsers = [
  { username: 'Trinb', password: '123', enabled: true, fullname: 'Nguyễn Bá Tri', admin: true },
  { username: 'baobg', password: '123', enabled: false, fullname: 'Bùi Gia Bảo', admin: false },
  {
    username: 'Haihoang',
    password: '123',
    enabled: true,
    fullname: 'Hoàng Trung Hải',
    admin: false,
  },
  { username: 'baodz', password: '123', enabled: true, fullname: 'Bùi Gia Bảo', admin: true },
]

// Hàm kiểm tra và lấy User từ bộ nhớ máy
const loadUsers = () => {
  const savedUsers = localStorage.getItem('vue_app_users')
  if (savedUsers) {
    return JSON.parse(savedUsers)
  }
  return defaultUsers
}

// Khởi tạo biến users chính thức
const users = reactive(loadUsers())

// Tự động lưu khi có ai Đăng ký (users thay đổi -> Lưu ngay)
watch(
  users,
  (newVal) => {
    localStorage.setItem('vue_app_users', JSON.stringify(newVal))
  },
  { deep: true },
)

// ==========================================================
// 2. DANH SÁCH CATEGORY (Giữ nguyên)
// ==========================================================
const cates = reactive([
  { id: 'C01', name: 'Đời sống Gen Z' },
  { id: 'C02', name: 'Bí kíp Coding' },
  { id: 'C03', name: 'Review Công nghệ' },
  { id: 'C04', name: 'Góc Assignment' },
  { id: 'C05', name: 'Tâm sự Coder' },
])

// ==========================================================
// 3. XỬ LÝ BÀI VIẾT (SKITS) - (Giữ nguyên logic cũ của bạn)
// ==========================================================
const defaultSkits = [
  {
    id: 'S01',
    title: 'Khi Bug tìm đến bạn lúc 3 giờ sáng',
    content: "Cảm giác đó thật là 'thốn'. Bạn ngồi nhìn màn hình, màn hình nhìn lại bạn...",
    image: 'https://picsum.photos/id/1/600/400',
    cate: 'C05',
    posted: '2026-01-31',
    author: 'baodz',
  },
  {
    id: 'S02',
    title: 'Flexing nhẹ cái Project SOF3081',
    content: 'Dùng Vue.js kết hợp Bootstrap 5, giao diện mượt mà không tì vết.',
    image: 'https://picsum.photos/id/2/600/400',
    cate: 'C04',
    posted: '2026-01-30',
    author: 'baodz',
  },
  {
    id: 'S03',
    title: 'Tại sao không nên yêu một Lập trình viên?',
    content: 'Vì họ dành cả thanh xuân để debug thay vì rep tin nhắn của bạn.',
    image: 'https://picsum.photos/id/3/600/400',
    cate: 'C01',
    posted: '2026-01-29',
    author: 'baobg',
  },
  {
    id: 'S04',
    title: 'Top 5 bàn phím cơ cho dân chuyên Code',
    content: "Gõ là phải kêu, kêu là phải to, to là phải 'flex'.",
    image: 'https://picsum.photos/id/4/600/400',
    cate: 'C03',
    posted: '2026-01-28',
    author: 'Haihoang',
  },
  {
    id: 'S05',
    title: "Cách để trở thành 'chiến thần' Java",
    content: 'Nắm vững Design Pattern và đừng bao giờ quên dấu chấm phẩy.',
    image: 'https://picsum.photos/id/5/600/400',
    cate: 'C02',
    posted: '2026-01-27',
    author: 'trinb',
  },
  {
    id: 'S06',
    title: 'Học cách sống chung với Deadline',
    content: 'Deadline không đáng sợ, đáng sợ là bạn không biết nó tồn tại.',
    image: 'https://picsum.photos/id/6/600/400',
    cate: 'C04',
    posted: '2026-01-26',
    author: 'baodz',
  },
  {
    id: 'S07',
    title: "Review sương sương chuột Logi 'quốc dân'",
    content: 'Vẩy chuột cực mượt, lướt code cực nhanh, Assignment xong trong 1 nốt nhạc.',
    image: 'https://picsum.photos/id/7/600/400',
    cate: 'C03',
    posted: '2026-01-25',
    author: 'baodz',
  },
  {
    id: 'S08',
    title: 'Văn hóa trà đá vỉa hè của Coder',
    content: 'Nơi mọi thuật toán khó nhằn đều được giải quyết bằng một ly trà 5k.',
    image: 'https://picsum.photos/id/8/600/400',
    cate: 'C01',
    posted: '2026-01-24',
    author: 'trinb',
  },
  {
    id: 'S09',
    title: 'Clean Code: Viết sao cho người sau không chửi?',
    content: 'Đặt tên biến có tâm là cách tốt nhất để bảo vệ bản thân.',
    image: 'https://picsum.photos/id/9/600/400',
    cate: 'C02',
    posted: '2026-01-23',
    author: 'baobg',
  },
  {
    id: 'S10',
    title: 'Tương lai của Web Developer năm 2026',
    content: "AI có thay thế chúng ta không? Hay chúng ta sẽ 'flex' cùng AI?",
    image: 'https://picsum.photos/id/10/600/400',
    cate: 'C03',
    posted: '2026-01-22',
    author: 'baodz',
  },
]

const loadSkits = () => {
  const savedData = localStorage.getItem('vue_skits_data')
  if (savedData) {
    return JSON.parse(savedData)
  }
  return defaultSkits
}

const skits = reactive(loadSkits())

watch(
  skits,
  (newValue) => {
    localStorage.setItem('vue_skits_data', JSON.stringify(newValue))
  },
  { deep: true },
)
const defaultComments = [
  {
    id: 1,
    skitId: 'S01',
    author: 'trinb',
    content: 'Bài viết quá chuẩn, đúng tim đen!',
    time: '2026-02-01 08:30',
  },
  {
    id: 2,
    skitId: 'S01',
    author: 'haihoang',
    content: 'Debug lúc 3h sáng là một trải nghiệm tâm linh.',
    time: '2026-02-01 09:15',
  },
  {
    id: 3,
    skitId: 'S02',
    author: 'baobg',
    content: 'Project xịn quá, cho xin source tham khảo với pro ơi.',
    time: '2026-02-01 10:00',
  },
]

const loadComments = () => {
  const saved = localStorage.getItem('vue_app_comments')
  return saved ? JSON.parse(saved) : defaultComments
}

const comments = reactive(loadComments())

// Tự động lưu comment khi có thay đổi
watch(
  comments,
  (newVal) => {
    localStorage.setItem('vue_app_comments', JSON.stringify(newVal))
  },
  { deep: true },
)

// Nhớ export comments ra nhé
export { cates, skits, users, comments }
