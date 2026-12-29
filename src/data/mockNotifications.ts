// [Member Req 4] กำหนด Type ของการแจ้งเตือน 1 รายการ
export type Notification = {
  id: number
  name: string // ชื่อคนที่ทำให้เกิดการแจ้งเตือน
  avatar?: string // รูปโปรไฟล์ (? = ไม่มีก็ได้ จะแสดงรูป default)
  message: string
  time: string
}

// [Member Req 4] ข้อมูลการแจ้งเตือนจำลอง (Mock Data) ตาม Figma
export const mockNotifications: Notification[] = [
  {
    id: 1,
    name: 'Thompson P.',
    avatar:
      'https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg',
    message: 'Published new article.',
    time: '2 hours ago',
  },
  {
    id: 2,
    name: 'Jacob Lash',
    message: 'Comment on the article you have commented on.',
    time: '12 September 2024 at 18:30',
  },
]

// [Admin] การแจ้งเตือนใน Navbar เมื่อผู้ดูแลเข้าสู่ระบบ ตาม Figma
export const mockAdminMenuNotifications: Notification[] = [
  { id: 1, name: 'Jacob Lash', message: 'Commented on your article.', time: '4 hours ago' },
]

// [Admin Req 11] Type ของการแจ้งเตือนในหน้า Notification ของ Admin
// Notification & {...} = มีทุก field ของ Notification และเพิ่ม field ใหม่
export type AdminNotification = Notification & {
  articleId: number // บทความที่เกี่ยวข้อง ใช้สร้างลิงก์ของปุ่ม View
  comment?: string // ข้อความคอมเมนต์ (? = ไม่มีก็ได้ เช่น การกดไลก์)
}

// [Admin Req 11] ข้อมูลการแจ้งเตือนจำลองของหน้า Notification
export const mockAdminNotifications: AdminNotification[] = [
  {
    id: 1,
    name: 'Jacob Lash',
    message: 'Commented on your article: The Fascinating World of Cats: Why We Love Our Furry Friends.',
    comment:
      'I loved this article! It really explains why my cat is so independent yet loving. The purring section was super interesting.',
    time: '4 hours ago',
    articleId: 2,
  },
  {
    id: 2,
    name: 'Jacob Lash',
    message: 'liked your article: The Fascinating World of Cats: Why We Love Our Furry Friends.',
    time: '4 hours ago',
    articleId: 2,
  },
]
