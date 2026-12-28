// [Member Req 2] Import useState สำหรับเก็บค่าในฟอร์ม และ Type ของ Event
import { useState, type ChangeEvent, type FormEvent } from 'react'
import FormField from '@/components/FormField'
import MemberLayout from '@/components/MemberLayout'
import UserAvatar from '@/components/UserAvatar'
import { showSuccessToast } from '@/lib/showSuccessToast'
import type { User } from '@/data/mockUsers'

// [Member Req 2] กำหนด Type ของ Prop ที่รับมาจาก App
type ProfilePageProps = {
  user: User // ผู้ใช้ที่เข้าสู่ระบบอยู่
  users: User[] // ผู้ใช้ทั้งหมด ใช้ตรวจ username ซ้ำ
  onUpdateUser: (changes: Partial<User>) => void // เรียกเมื่อบันทึก เพื่ออัปเดตข้อมูลที่ App
}

// [Member Req 2] Type ของ error แต่ละช่อง
type ProfileErrors = { name?: string; username?: string; avatar?: string }

// [Member Req 2] หน้า Profile ดูและแก้ไขข้อมูลของตัวเอง
function ProfilePage({ user, users, onUpdateUser }: ProfilePageProps) {
  // State เก็บค่าในฟอร์ม เริ่มต้นด้วยข้อมูลปัจจุบันของผู้ใช้ (Email แก้ไขไม่ได้จึงไม่ต้องเก็บ)
  const [form, setForm] = useState({ name: user.name, username: user.username, avatar: user.avatar })
  // State เก็บข้อความ error
  const [errors, setErrors] = useState<ProfileErrors>({})

  // ทำงานทุกครั้งที่พิมพ์: อัปเดตค่าและล้าง error ของช่องนั้น
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  // ทำงานเมื่อเลือกไฟล์รูป: อ่านไฟล์แล้วแสดงตัวอย่างทันที (จะเปลี่ยนจริงเมื่อกด Save)
  const handleUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    // ล้างค่า input เพื่อให้เลือกไฟล์เดิมซ้ำได้
    event.target.value = ''
    if (!file) return

    // รับเฉพาะไฟล์รูปภาพ
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, avatar: 'Please upload an image file' }))
      return
    }

    // FileReader แปลงไฟล์เป็น Data URL (ข้อความ) เพื่อใช้เป็น src ของรูปได้โดยไม่ต้องมี Backend
    const reader = new FileReader()
    reader.onload = () => {
      setForm((prev) => ({ ...prev, avatar: reader.result as string }))
      setErrors((prev) => ({ ...prev, avatar: undefined }))
    }
    reader.onerror = () => setErrors((prev) => ({ ...prev, avatar: 'Unable to read this file' }))
    reader.readAsDataURL(file)
  }

  // ทำงานเมื่อกดปุ่ม Save หรือกด Enter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // ป้องกันไม่ให้ Browser โหลดหน้าใหม่ตอน Submit
    event.preventDefault()

    const name = form.name.trim()
    const username = form.username.trim()
    const newErrors: ProfileErrors = {}

    if (!name) {
      newErrors.name = 'Please enter your name'
    }
    // ตรวจ username ซ้ำกับผู้ใช้คนอื่น (ไม่นับตัวเอง โดยเทียบจาก email)
    if (!username) {
      newErrors.username = 'Please enter your username'
    } else if (
      users.some((item) => item.email !== user.email && item.username.toLowerCase() === username.toLowerCase())
    ) {
      newErrors.username = 'Username is already taken'
    }

    setErrors(newErrors)
    // ถ้ามี error อย่างน้อย 1 ช่องให้หยุด ไม่บันทึก
    if (Object.keys(newErrors).length > 0) return

    // บันทึกข้อมูลที่ App แล้วแสดงกล่องแจ้งว่าแก้ไขสำเร็จ
    onUpdateUser({ name, username, avatar: form.avatar })
    setForm((prev) => ({ ...prev, name, username }))
    showSuccessToast('Saved profile', 'Your profile has been successfully updated')
  }

  return (
    <MemberLayout user={user} title="Profile">
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* รูปโปรไฟล์และปุ่มอัปโหลด
            [Responsive] Mobile: เรียงแนวตั้ง / จอ sm ขึ้นไป: แถวเดียวกัน */}
        <div className="flex flex-col items-center gap-6 border-b border-stone-300 pb-10 sm:flex-row">
          <UserAvatar src={form.avatar} name={form.name} className="size-[120px]" />
          <div>
            {/* label ครอบ input type="file" ที่ซ่อนไว้ (sr-only) กดที่ปุ่มแล้วเปิดหน้าต่างเลือกไฟล์ */}
            <label className="inline-block cursor-pointer rounded-full border border-stone-400 bg-white px-10 py-3 text-base font-medium text-stone-800 focus-within:ring-3 focus-within:ring-ring/50 hover:bg-stone-100">
              Upload profile picture
              <input type="file" accept="image/*" onChange={handleUpload} className="sr-only" />
            </label>
            {errors.avatar && (
              <p role="alert" className="mt-2 text-sm text-red-500">
                {errors.avatar}
              </p>
            )}
          </div>
        </div>

        <FormField
          id="name"
          name="name"
          label="Name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          id="username"
          name="username"
          label="Username"
          autoComplete="username"
          value={form.username}
          onChange={handleChange}
          error={errors.username}
        />
        {/* Email แสดงอย่างเดียว แก้ไขไม่ได้ (disabled) ตาม Figma */}
        <FormField id="email" name="email" type="email" label="Email" value={user.email} disabled />

        <button
          type="submit"
          className="mt-2 cursor-pointer self-start rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
        >
          Save
        </button>
      </form>
    </MemberLayout>
  )
}

export default ProfilePage
