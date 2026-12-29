import type { ChangeEvent } from 'react'
import { secondaryButtonClass } from '@/components/admin/adminStyles'
import { readImageFile } from '@/lib/readImageFile'

// [Admin Req 3, 10] กำหนด Type ของ Prop
type ImageUploadButtonProps = {
  label: string // ข้อความบนปุ่ม
  error?: string // ข้อความแจ้งเตือนใต้ปุ่ม
  onUpload: (image: string) => void // เรียกเมื่ออ่านรูปสำเร็จ พร้อม Data URL ของรูป
  onError: (message: string) => void // เรียกเมื่อไฟล์ใช้ไม่ได้ พร้อมข้อความแจ้งเตือน
}

// [Admin Req 3, 10] ปุ่มอัปโหลดรูป ใช้ร่วมกันทั้งรูป thumbnail และรูปโปรไฟล์
function ImageUploadButton({ label, error, onUpload, onError }: ImageUploadButtonProps) {
  // ทำงานเมื่อเลือกไฟล์: อ่านไฟล์แล้วส่งรูปกลับไปให้หน้าที่เรียกใช้
  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // ล้างค่า input เพื่อให้เลือกไฟล์เดิมซ้ำได้
    event.target.value = ''
    if (!file) return

    try {
      onUpload(await readImageFile(file))
    } catch (error) {
      onError((error as Error).message)
    }
  }

  return (
    <div>
      {/* label ครอบ input type="file" ที่ซ่อนไว้ (sr-only) กดที่ปุ่มแล้วเปิดหน้าต่างเลือกไฟล์ */}
      <label className={`${secondaryButtonClass} relative focus-within:ring-3 focus-within:ring-ring/50`}>
        {label}
        <input type="file" accept="image/*" onChange={handleChange} className="sr-only" />
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

export default ImageUploadButton
