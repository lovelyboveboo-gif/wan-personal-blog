// [Member Req 1] Import Type ReactNode สำหรับ Prop children
import type { ReactNode } from 'react'
// [Member Req 1] Import Icon ของเมนูใน Sidebar
import { RotateCcw, User as UserIcon } from 'lucide-react'
// [Member Req 1] Import NavLink เหมือน Link แต่รู้ว่าเมนูไหนตรงกับหน้าปัจจุบัน
import { NavLink } from 'react-router-dom'
import UserAvatar from '@/components/UserAvatar'
import type { User } from '@/data/mockUsers'

// [Member Req 1] กำหนด Type ของ Prop
type MemberLayoutProps = {
  user: User // ผู้ใช้ที่เข้าสู่ระบบอยู่
  title: string // ชื่อหน้า เช่น "Profile"
  children: ReactNode // เนื้อหาในกล่องด้านขวา
}

// [Member Req 1] Array ของเมนูใน Sidebar สำหรับวนลูปด้วย map()
const sidebarItems = [
  { label: 'Profile', to: '/profile', Icon: UserIcon },
  { label: 'Reset password', to: '/reset-password', Icon: RotateCcw },
]

// [Member Req 1] โครงหน้าที่หน้า Profile และ Reset password ใช้ร่วมกัน: หัวข้อ + Sidebar + กล่องเนื้อหา
function MemberLayout({ user, title, children }: MemberLayoutProps) {
  return (
    <section className="mx-auto w-full max-w-[826px] px-4 py-8 md:py-12">
      {/* หัวข้อ: รูป ชื่อผู้ใช้ เส้นคั่น และชื่อหน้า */}
      <div className="flex items-center gap-4">
        <UserAvatar src={user.avatar} name={user.name} className="size-[60px]" />
        <p className="min-w-0 truncate text-xl font-semibold text-stone-500 md:text-2xl">{user.name}</p>
        <h1 className="shrink-0 border-l border-stone-300 pl-4 text-xl font-semibold text-stone-800 md:text-2xl">
          {title}
        </h1>
      </div>

      {/* [Responsive] Mobile: Sidebar อยู่ด้านบนเป็นแนวนอน / จอ md ขึ้นไป: Sidebar ซ้าย กล่องเนื้อหาขวา */}
      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <nav aria-label="Member menu" className="flex gap-6 md:flex-col md:gap-5 md:pt-3 md:pl-4">
          {sidebarItems.map(({ label, to, Icon }) => (
            // isActive = true เมื่อ URL ตรงกับ to ใช้เปลี่ยนเมนูของหน้าปัจจุบันเป็นสีเข้ม
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 text-base font-medium hover:text-stone-800 ${isActive ? 'text-stone-800' : 'text-stone-400'}`
              }
            >
              <Icon className="size-5" strokeWidth={1.5} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="w-full rounded-2xl bg-[#EFEEEB] p-6 md:w-[550px] md:p-10">{children}</div>
      </div>
    </section>
  )
}

export default MemberLayout
