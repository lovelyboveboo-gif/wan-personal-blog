// [Member Req 2] Import รูปหมูเด้ง ใช้เป็นรูปโปรไฟล์เริ่มต้นของ Moodeng ja
// ที่มารูป: ข่าวสด (ครอปเฉพาะส่วนหน้า)
import moodengImage from '@/assets/moodeng.jpg'

// [Auth] กำหนด Type ของข้อมูลผู้ใช้ 1 คน และ export ให้ไฟล์อื่นใช้ร่วมกัน
export type User = {
  name: string
  username: string
  email: string
  password: string
  avatar?: string // [Member Req 2] URL ของรูปโปรไฟล์ (? = ไม่มีก็ได้ จะแสดงรูป default)
  role?: 'admin' // [Admin] มีค่าเป็น 'admin' เฉพาะผู้ดูแล (? = ผู้ใช้ทั่วไปไม่มีค่านี้)
  bio?: string // [Admin Req 10] แนะนำตัวสั้น ๆ แสดงในหน้า Profile ของ Admin
}

// [Auth Req 3, 4] ข้อมูลผู้ใช้จำลอง (Mock Data) ใช้ทดสอบกรณีข้อมูลซ้ำและการ Log in
// เป็นข้อมูลปลอมสำหรับแบบฝึกหัดเท่านั้น ระบบจริงห้ามเก็บรหัสผ่านไว้ในโค้ดฝั่งหน้าเว็บ
export const mockUsers: User[] = [
  // [Member Req 2] ผู้ใช้ตาม Figma ใช้เป็นคนที่เข้าสู่ระบบอยู่แล้วเมื่อเปิดเว็บ
  {
    name: 'Moodeng ja',
    username: 'moodeng.cute',
    email: 'moodeng.cute@gmail.com',
    password: 'password123',
    avatar: moodengImage, // [Member Req 2] รูปโปรไฟล์หมูเด้งตาม Figma
  },
  {
    name: 'Test User',
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
  },
  // [Admin] ผู้ดูแลตาม Figma ใช้ Log in ที่ /admin/login และเป็นเจ้าของข้อมูลในหน้า Admin
  {
    name: 'Thompson P.',
    username: 'thompson',
    email: 'adminthompson@gmail.com',
    password: 'password123',
    avatar:
      'https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg',
    role: 'admin',
    bio: 'I am a pet enthusiast and freelance writer who specializes in animal behavior and care.',
  },
]
