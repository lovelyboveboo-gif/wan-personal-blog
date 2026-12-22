// [Auth] กำหนด Type ของข้อมูลผู้ใช้ 1 คน และ export ให้ไฟล์อื่นใช้ร่วมกัน
export type User = {
  name: string
  username: string
  email: string
  password: string
}

// [Auth Req 3, 4] ข้อมูลผู้ใช้จำลอง (Mock Data) ใช้ทดสอบกรณีข้อมูลซ้ำและการ Log in
// เป็นข้อมูลปลอมสำหรับแบบฝึกหัดเท่านั้น ระบบจริงห้ามเก็บรหัสผ่านไว้ในโค้ดฝั่งหน้าเว็บ
export const mockUsers: User[] = [
  {
    name: 'Test User',
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
  },
]
