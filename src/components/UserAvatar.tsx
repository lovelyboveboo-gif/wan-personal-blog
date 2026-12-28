// [Member Req 2] Import Icon รูปคน สำหรับรูปโปรไฟล์ default
import { User } from 'lucide-react'

// [Member Req 2] กำหนด Type ของ Prop
type UserAvatarProps = {
  src?: string // URL ของรูป (? = ไม่มีรูปก็ได้)
  name: string // ชื่อผู้ใช้ ใช้เป็นคำอธิบายรูป (alt)
  className: string // ขนาดของรูป เช่น "size-12"
}

// [Member Req 2] รูปโปรไฟล์วงกลม ใช้ร่วมกันทั้ง Navbar, Sidebar, หน้า Profile และรายการแจ้งเตือน
function UserAvatar({ src, name, className }: UserAvatarProps) {
  // มีรูป: แสดงรูปของผู้ใช้ / object-cover ตัดรูปให้เต็มวงกลมโดยไม่บิดเบี้ยว
  if (src) {
    return <img src={src} alt={name} className={`shrink-0 rounded-full object-cover ${className}`} />
  }

  // ไม่มีรูป: แสดงรูป default คือไอคอนคนบนวงกลมสีเทาตาม Figma
  return (
    <div
      role="img"
      aria-label={name}
      className={`flex shrink-0 items-center justify-center rounded-full bg-stone-500 text-white ${className}`}
    >
      <User className="size-2/5" strokeWidth={1.5} />
    </div>
  )
}

export default UserAvatar
