// [Admin Req 1] Import Type ReactNode สำหรับ Prop ที่เป็น JSX
import type { ReactNode } from 'react'

// [Admin Req 1] กำหนด Type ของ Prop
type AdminPageProps = {
  title: string // ชื่อหน้า
  actions?: ReactNode // ปุ่มด้านขวาของหัวข้อ (? = ไม่มีก็ได้ เช่น หน้า Notification)
  children: ReactNode // เนื้อหาของหน้า
}

// [Admin Req 1] ส่วนหัว (ชื่อหน้า + ปุ่ม) และพื้นที่เนื้อหา ใช้ร่วมกันทุกหน้าของ Admin
function AdminPage({ title, actions, children }: AdminPageProps) {
  return (
    <>
      <header className="flex min-h-24 flex-wrap items-center justify-between gap-4 border-b border-stone-300 px-4 py-4 md:px-15">
        <h1 className="text-2xl font-semibold text-stone-800">{title}</h1>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </header>
      <div className="px-4 py-8 md:px-15 md:py-10">{children}</div>
    </>
  )
}

export default AdminPage
