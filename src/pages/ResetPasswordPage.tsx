// [Member Req 3] Import useState สำหรับเก็บค่าในฟอร์ม และ Type ของ Event
import { useState, type ChangeEvent, type FormEvent } from 'react'
import FormField from '@/components/FormField'
import MemberLayout from '@/components/MemberLayout'
import ResetPasswordDialog from '@/components/ResetPasswordDialog'
import { showSuccessToast } from '@/lib/showSuccessToast'
import type { User } from '@/data/mockUsers'

// [Member Req 3] กำหนด Type ของ Prop ที่รับมาจาก App
type ResetPasswordPageProps = {
  user: User // ผู้ใช้ที่เข้าสู่ระบบอยู่
  onUpdateUser: (changes: Partial<User>) => void // เรียกเมื่อยืนยัน เพื่อเปลี่ยนรหัสผ่านที่ App
}

// [Member Req 3] ค่าเริ่มต้นของฟอร์ม ใช้ทั้งตอนเปิดหน้าและตอนล้างฟอร์มหลังเปลี่ยนสำเร็จ
const emptyForm = { currentPassword: '', newPassword: '', confirmPassword: '' }

// [Member Req 3] หน้า Reset password
function ResetPasswordPage({ user, onUpdateUser }: ResetPasswordPageProps) {
  // State เก็บค่าในฟอร์ม
  const [form, setForm] = useState(emptyForm)
  // State เก็บข้อความ error ของแต่ละช่อง
  const [errors, setErrors] = useState<Partial<typeof emptyForm>>({})
  // State บอกว่า Dialog ยืนยันเปิดอยู่หรือไม่
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // ทำงานทุกครั้งที่พิมพ์: อัปเดตค่าและล้าง error ของช่องนั้น
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  // ทำงานเมื่อกดปุ่ม Reset password: ตรวจข้อมูลก่อน ถ้าถูกต้องจึงเปิด Dialog ยืนยัน
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const newErrors: Partial<typeof emptyForm> = {}

    if (!form.currentPassword) {
      newErrors.currentPassword = 'Please enter your current password'
    } else if (form.currentPassword !== user.password) {
      newErrors.currentPassword = 'Current password is incorrect'
    }

    // ใช้เงื่อนไขเดียวกับหน้า Sign up คืออย่างน้อย 6 ตัวอักษร
    if (!form.newPassword) {
      newErrors.newPassword = 'Please enter your new password'
    } else if (form.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters'
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your new password'
    } else if (form.confirmPassword !== form.newPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    // ถ้ามี error อย่างน้อย 1 ช่องให้หยุด ไม่เปิด Dialog
    if (Object.keys(newErrors).length > 0) return

    setIsDialogOpen(true)
  }

  // ทำงานเมื่อกด Reset ใน Dialog: เปลี่ยนรหัสผ่าน ล้างฟอร์ม และแจ้งว่าสำเร็จ
  const handleConfirm = () => {
    onUpdateUser({ password: form.newPassword })
    setForm(emptyForm)
    showSuccessToast('Reset password', 'Your password has been successfully updated')
  }

  return (
    <MemberLayout user={user} title="Reset password">
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
        <FormField
          id="currentPassword"
          name="currentPassword"
          type="password"
          label="Current password"
          placeholder="Current password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
        />
        <FormField
          id="newPassword"
          name="newPassword"
          type="password"
          label="New password"
          placeholder="New password"
          autoComplete="new-password"
          value={form.newPassword}
          onChange={handleChange}
          error={errors.newPassword}
        />
        <FormField
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm new password"
          placeholder="Confirm new password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />
        <button
          type="submit"
          className="mt-2 cursor-pointer self-start rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
        >
          Reset password
        </button>
      </form>

      {/* Dialog ยืนยันก่อนเปลี่ยนรหัสผ่าน */}
      <ResetPasswordDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} onConfirm={handleConfirm} />
    </MemberLayout>
  )
}

export default ResetPasswordPage
