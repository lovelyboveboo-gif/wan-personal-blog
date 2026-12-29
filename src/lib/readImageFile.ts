// [Admin Req 3, 10] อ่านไฟล์รูปที่ผู้ใช้เลือกแล้วแปลงเป็น Data URL เพื่อใช้เป็น src ของรูปได้โดยไม่ต้องมี Backend
// ใช้ร่วมกันทั้งรูป thumbnail ของบทความและรูปโปรไฟล์ของ Admin
// คืนค่าเป็น Promise: สำเร็จได้ Data URL / ไม่สำเร็จได้ Error ที่มีข้อความสำหรับแสดงให้ผู้ใช้
export function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    // รับเฉพาะไฟล์รูปภาพ
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please upload an image file'))
      return
    }

    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('Unable to read this file'))
    reader.readAsDataURL(file)
  })
}
