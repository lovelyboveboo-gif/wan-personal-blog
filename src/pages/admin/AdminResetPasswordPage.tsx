import ResetPasswordForm from '@/components/ResetPasswordForm'
import AdminPage from '@/components/admin/AdminPage'
import { primaryButtonClass } from '@/components/admin/adminStyles'
import type { User } from '@/data/mockUsers'

// [Admin Req 12] กำหนด Type ของ Prop ที่รับมาจาก App
type AdminResetPasswordPageProps = {
  user: User // ข้อมูลของผู้ดูแล
  onUpdateUser: (changes: Partial<User>) => void // เรียกเมื่อยืนยัน เพื่อเปลี่ยนรหัสผ่านที่ App
}

// [Admin Req 12] id ของฟอร์ม ใช้เชื่อมปุ่มที่อยู่ส่วนหัวกับฟอร์มในเนื้อหา
const FORM_ID = 'admin-reset-password-form'

// [Admin Req 12] หน้า Reset password ของ Admin ใช้ฟอร์มและ Dialog ยืนยันเดียวกับหน้าของสมาชิก
function AdminResetPasswordPage({ user, onUpdateUser }: AdminResetPasswordPageProps) {
  return (
    <AdminPage
      title="Reset password"
      actions={
        // form={FORM_ID} ทำให้ปุ่มที่อยู่นอก <form> Submit ฟอร์มนั้นได้
        <button type="submit" form={FORM_ID} className={primaryButtonClass}>
          Reset password
        </button>
      }
    >
      <div className="max-w-[480px]">
        <ResetPasswordForm id={FORM_ID} user={user} onUpdateUser={onUpdateUser} />
      </div>
    </AdminPage>
  )
}

export default AdminResetPasswordPage
