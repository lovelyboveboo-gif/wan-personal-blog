import { useState, type ChangeEvent, type FormEvent } from 'react'
import FormField from '@/components/FormField'
import UserAvatar from '@/components/UserAvatar'
import AdminPage from '@/components/admin/AdminPage'
import ImageUploadButton from '@/components/admin/ImageUploadButton'
import TextareaField from '@/components/admin/TextareaField'
import { primaryButtonClass } from '@/components/admin/adminStyles'
import type { User } from '@/data/mockUsers'
import { showSuccessToast } from '@/lib/showSuccessToast'

// [Admin Req 10] กำหนด Type ของ Prop ที่รับมาจาก App
type AdminProfilePageProps = {
  user: User // ข้อมูลของผู้ดูแล
  users: User[] // ผู้ใช้ทั้งหมด ใช้ตรวจ username และ email ซ้ำ
  onUpdateUser: (changes: Partial<User>) => void // เรียกเมื่อบันทึก เพื่ออัปเดตข้อมูลที่ App
}

// [Admin Req 10] จำนวนตัวอักษรสูงสุดของ Bio ตาม Figma
const BIO_MAX_LENGTH = 120
// [Admin Req 10] id ของฟอร์ม ใช้เชื่อมปุ่ม Save ที่อยู่ส่วนหัวกับฟอร์มในเนื้อหา
const FORM_ID = 'admin-profile-form'

// [Admin Req 10] Type ของ error แต่ละช่อง
type ProfileErrors = { name?: string; username?: string; email?: string; avatar?: string }

// [Admin Req 10] หน้า Profile ของ Admin
function AdminProfilePage({ user, users, onUpdateUser }: AdminProfilePageProps) {
  // State เก็บค่าในฟอร์ม เริ่มต้นด้วยข้อมูลปัจจุบัน
  const [form, setForm] = useState({
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio ?? '',
  })
  // State เก็บข้อความ error
  const [errors, setErrors] = useState<ProfileErrors>({})

  // ทำงานทุกครั้งที่พิมพ์: อัปเดตค่าและล้าง error ของช่องนั้น
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  // ทำงานเมื่อกดปุ่ม Save หรือกด Enter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // ป้องกันไม่ให้ Browser โหลดหน้าใหม่ตอน Submit
    event.preventDefault()

    const name = form.name.trim()
    const username = form.username.trim()
    const email = form.email.trim()
    const newErrors: ProfileErrors = {}
    // ผู้ใช้คนอื่นทั้งหมด (ไม่นับตัวเอง) ใช้ตรวจข้อมูลซ้ำ
    const otherUsers = users.filter((item) => item.email !== user.email)

    if (!name) {
      newErrors.name = 'Please enter your name'
    }

    if (!username) {
      newErrors.username = 'Please enter your username'
    } else if (otherUsers.some((item) => item.username.toLowerCase() === username.toLowerCase())) {
      newErrors.username = 'Username is already taken'
    }

    // ตรวจรูปแบบ email แบบเดียวกับหน้า Sign up
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email'
    } else if (otherUsers.some((item) => item.email.toLowerCase() === email.toLowerCase())) {
      newErrors.email = 'Email is already taken'
    }

    setErrors(newErrors)
    // ถ้ามี error อย่างน้อย 1 ช่องให้หยุด ไม่บันทึก
    if (Object.keys(newErrors).length > 0) return

    // บันทึกข้อมูลที่ App แล้วแสดงกล่องแจ้งว่าแก้ไขสำเร็จ
    const changes = { name, username, email, avatar: form.avatar, bio: form.bio.trim() }
    onUpdateUser(changes)
    setForm(changes)
    showSuccessToast('Saved profile', 'Your profile has been successfully updated')
  }

  return (
    <AdminPage
      title="Profile"
      actions={
        // form={FORM_ID} ทำให้ปุ่มที่อยู่นอก <form> Submit ฟอร์มนั้นได้
        <button type="submit" form={FORM_ID} className={primaryButtonClass}>
          Save
        </button>
      }
    >
      <form id={FORM_ID} noValidate onSubmit={handleSubmit} className="flex flex-col gap-7">
        {/* ช่องกรอกกว้างไม่เกิน 480px ส่วน Bio เต็มความกว้างตาม Figma */}
        <div className="flex w-full max-w-[480px] flex-col gap-7">
          {/* รูปโปรไฟล์และปุ่มอัปโหลด (จะเปลี่ยนจริงเมื่อกด Save) */}
          <div className="flex flex-col items-center gap-7 border-b border-stone-300 pb-10 sm:flex-row">
            <UserAvatar src={form.avatar} name={form.name} className="size-[120px]" />
            <ImageUploadButton
              label="Upload profile picture"
              error={errors.avatar}
              onUpload={(avatar) => {
                setForm((prev) => ({ ...prev, avatar }))
                setErrors((prev) => ({ ...prev, avatar: undefined }))
              }}
              onError={(message) => setErrors((prev) => ({ ...prev, avatar: message }))}
            />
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
          <FormField
            id="email"
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
        </div>

        <TextareaField
          id="bio"
          name="bio"
          label={`Bio (max ${BIO_MAX_LENGTH} letters)`}
          rows={5}
          maxLength={BIO_MAX_LENGTH}
          value={form.bio}
          onChange={handleChange}
        />
      </form>
    </AdminPage>
  )
}

export default AdminProfilePage
