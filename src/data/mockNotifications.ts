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
