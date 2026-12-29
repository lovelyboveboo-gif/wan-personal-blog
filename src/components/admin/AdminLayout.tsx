// [Admin Req 1] Import Icon ของเมนูใน Sidebar
import { Bell, FileText, FolderOpen, LogOut, RotateCcw, SquareArrowOutUpRight, User as UserIcon } from 'lucide-react'
// [Admin Req 1] NavLink รู้ว่าเมนูไหนตรงกับหน้าปัจจุบัน / Outlet คือจุดที่หน้าลูก (Nested Route) จะแสดง
import { Link, NavLink, Outlet } from 'react-router-dom'

// [Admin Req 1] Array ของเมนูใน Sidebar สำหรับวนลูปด้วย map()
const sidebarItems = [
  { label: 'Article management', to: '/admin/articles', Icon: FileText },
  { label: 'Category management', to: '/admin/categories', Icon: FolderOpen },
  { label: 'Profile', to: '/admin/profile', Icon: UserIcon },
  { label: 'Notification', to: '/admin/notifications', Icon: Bell },
  { label: 'Reset password', to: '/admin/reset-password', Icon: RotateCcw },
]

// [Admin Req 1] คลาสของเมนูแต่ละแถว ใช้ร่วมกันทุกเมนู
const itemClass = 'flex shrink-0 items-center gap-3 px-4 py-4 text-base font-medium whitespace-nowrap md:px-6 md:py-5'

// [Admin Req 1] โครงหน้าของ Admin ทุกหน้า: Sidebar ด้านซ้าย และเนื้อหาของแต่ละหน้าด้านขวา
function AdminLayout({ onLogout }: { onLogout: () => void }) {
  return (
    // [Responsive] Mobile: Sidebar อยู่ด้านบน เมนูเลื่อนแนวนอนได้ / จอ md ขึ้นไป: Sidebar ซ้ายกว้าง 280px
    <div className="flex min-h-screen flex-col bg-stone-50 md:flex-row">
      {/* จอ md ขึ้นไป Sidebar สูงเต็มจอและติดอยู่กับที่ตอนเลื่อนเนื้อหา (sticky) */}
      <aside className="flex shrink-0 flex-col bg-[#EFEEEB] md:sticky md:top-0 md:h-screen md:w-[280px] md:overflow-y-auto">
        <div className="px-4 pt-6 pb-4 md:px-6 md:pt-14 md:pb-12">
          <p className="text-4xl font-medium text-stone-800 md:text-5xl">
            hh<span className="text-green-500">.</span>
          </p>
          <p className="mt-2 text-xl font-medium text-orange-300">Admin panel</p>
        </div>

        <nav aria-label="Admin menu" className="flex flex-1 overflow-x-auto md:flex-col md:overflow-x-visible">
          {sidebarItems.map(({ label, to, Icon }) => (
            // isActive = true เมื่อ URL ขึ้นต้นด้วย to เมนูจึงยังถูกเลือกอยู่ในหน้าสร้างและแก้ไขด้วย
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `${itemClass} ${isActive ? 'bg-[#DAD6D1] text-stone-800' : 'text-stone-500 hover:text-stone-800'}`
              }
            >
              <Icon className="size-5" strokeWidth={1.5} />
              {label}
            </NavLink>
          ))}

          {/* md:mt-auto ดันเมนู 2 อันนี้ไปอยู่ล่างสุดของ Sidebar */}
          <Link to="/" className={`${itemClass} text-stone-500 hover:text-stone-800 md:mt-auto`}>
            <SquareArrowOutUpRight className="size-5" strokeWidth={1.5} />
            hh. website
          </Link>
          {/* Log out: ล้างผู้ใช้ปัจจุบันที่ App แล้วไปหน้า Log in ของ Admin */}
          <Link
            to="/admin/login"
            onClick={onLogout}
            className={`${itemClass} border-stone-300 text-stone-500 hover:text-stone-800 md:border-t`}
          >
            <LogOut className="size-5" strokeWidth={1.5} />
            Log out
          </Link>
        </nav>
      </aside>

      {/* min-w-0 ให้ส่วนเนื้อหาหดได้ ไม่ดันหน้าจอล้น */}
      <main className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
