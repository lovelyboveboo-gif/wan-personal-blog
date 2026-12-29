import MemberLayout from '@/components/MemberLayout'
import ResetPasswordForm from '@/components/ResetPasswordForm'
import type { User } from '@/data/mockUsers'

// [Member Req 3] กำหนด Type ของ Prop ที่รับมาจาก App
type ResetPasswordPageProps = {
  user: User // ผู้ใช้ที่เข้าสู่ระบบอยู่
  onUpdateUser: (changes: Partial<User>) => void // เรียกเมื่อยืนยัน เพื่อเปลี่ยนรหัสผ่านที่ App
}

// [Member Req 3] หน้า Reset password
// [Admin Req 12] ย้ายฟอร์มไปไว้ที่ ResetPasswordForm.tsx เพื่อใช้ร่วมกับหน้าของ Admin
function ResetPasswordPage({ user, onUpdateUser }: ResetPasswordPageProps) {
  return (
    <MemberLayout user={user} title="Reset password">
      <ResetPasswordForm user={user} onUpdateUser={onUpdateUser}>
        <button
          type="submit"
          className="mt-2 cursor-pointer self-start rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
        >
          Reset password
        </button>
      </ResetPasswordForm>
    </MemberLayout>
  )
}

export default ResetPasswordPage
