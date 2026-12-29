// [Member Req 4] Import Icon ของปุ่มและเมนูต่าง ๆ
import { Bell, ChevronDown, LogOut, RotateCcw, SquareArrowOutUpRight, User as UserIcon } from 'lucide-react'
// [Member Req 4] Import Link สำหรับเปลี่ยนหน้าเมื่อกดเมนู
import { Link } from 'react-router-dom'
// [Member Req 4] Import DropdownMenu จาก shadcn/ui
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import UserAvatar from '@/components/UserAvatar'
// [Member Req 4] Import ข้อมูลการแจ้งเตือนจำลอง
// [Admin] เพิ่มการแจ้งเตือนของผู้ดูแล
import { mockAdminMenuNotifications, mockNotifications } from '@/data/mockNotifications'
import type { User } from '@/data/mockUsers'

// [Member Req 4] กำหนด Type ของ Prop
type MemberMenuProps = {
  user: User // ผู้ใช้ที่เข้าสู่ระบบอยู่
  onLogout: () => void // เรียกเมื่อกด Log out
}

// [Member Req 4] Array ของเมนูที่พาไปหน้าอื่น สำหรับวนลูปด้วย map()
const menuItems = [
  { label: 'Profile', to: '/profile', Icon: UserIcon },
  { label: 'Reset password', to: '/reset-password', Icon: RotateCcw },
  { label: 'Admin panel', to: '/admin', Icon: SquareArrowOutUpRight },
]

// [Member Req 4] คลาสของเมนูแต่ละแถว ใช้ร่วมกันทุกเมนู
const menuItemClass = 'cursor-pointer gap-3 px-4 py-3 text-base font-medium text-stone-600'

// [Member Req 4] ส่วนขวาของ Navbar เมื่อเข้าสู่ระบบแล้ว: ปุ่มแจ้งเตือน และเมนูของผู้ใช้
function MemberMenu({ user, onLogout }: MemberMenuProps) {
  // [Admin] ผู้ดูแลเห็นการแจ้งเตือนคนละชุดกับผู้ใช้ทั่วไป
  const isAdmin = user.role === 'admin'
  const notifications = isAdmin ? mockAdminMenuNotifications : mockNotifications

  return (
    <div className="flex items-center gap-3">
      {/* [Member Req 4] ปุ่มกระดิ่ง กดแล้วแสดงรายการแจ้งเตือน */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            aria-label="Notifications"
            className="relative flex size-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 hover:bg-stone-100"
          >
            <Bell className="size-5" strokeWidth={1.5} />
            {/* [Admin] จุดแดงมุมขวาบนของกระดิ่งตาม Figma ของ Admin */}
            {isAdmin && <span className="absolute top-0 right-0 size-2 rounded-full bg-[#EB5164]" />}
          </button>
        </DropdownMenuTrigger>
        {/* [Responsive] กว้าง 362px ตาม Figma แต่ไม่เกินความกว้างจอ Mobile */}
        <DropdownMenuContent
          align="end"
          collisionPadding={16}
          className="w-[362px] max-w-[calc(100vw-2rem)] rounded-xl bg-white p-2"
        >
          {/* วนลูปแสดงการแจ้งเตือนทีละรายการ */}
          {notifications.map((item) => (
            <DropdownMenuItem key={item.id} className="items-start gap-3 p-2">
              <UserAvatar src={item.avatar} name={item.name} className="size-12" />
              <div>
                <p className="text-base leading-snug text-stone-500">
                  <span className="font-semibold text-stone-800">{item.name}</span> {item.message}
                </p>
                <p className="mt-1 text-xs text-orange-400">{item.time}</p>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* [Member Req 4] รูปและชื่อผู้ใช้ กดแล้วแสดงเมนู Profile, Reset password, Admin panel, Log out */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" className="flex cursor-pointer items-center gap-2 text-base font-medium text-stone-700">
            <UserAvatar src={user.avatar} name={user.name} className="size-12" />
            {/* truncate ตัดชื่อที่ยาวเกินด้วย ... ไม่ให้ดัน Navbar */}
            <span className="max-w-28 truncate md:max-w-48">{user.name}</span>
            <ChevronDown className="size-4 text-stone-400" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[249px] rounded-xl bg-white p-1">
          {/* วนลูปสร้างเมนู แต่ละเมนูเป็น Link ไปหน้าที่เกี่ยวข้อง */}
          {menuItems.map(({ label, to, Icon }) => (
            <DropdownMenuItem key={to} asChild className={menuItemClass}>
              <Link to={to}>
                <Icon className="size-5" strokeWidth={1.5} />
                {label}
              </Link>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          {/* Log out: ล้างผู้ใช้ปัจจุบัน แล้วไปหน้า Log in */}
          <DropdownMenuItem asChild onSelect={onLogout} className={menuItemClass}>
            <Link to="/login">
              <LogOut className="size-5" strokeWidth={1.5} />
              Log out
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default MemberMenu
