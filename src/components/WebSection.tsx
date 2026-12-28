// [Modules Todo 1] รวม React Component ของหน้าเว็บไว้ในไฟล์นี้ แล้ว Export แบบ Named Export
// เพื่อให้ไฟล์ App.tsx สั้นลง อ่านและแก้ไขง่ายขึ้น

// [Modules Todo 2] Import Icon Linkedin และ Github จาก NPM Package lucide-react แบบ Named Import
// [Bonus] เพิ่ม Icon Menu (Hamburger) สำหรับปุ่มเปิด Dropdown บน NavBar จอ Mobile
import { Linkedin, Github, Menu } from 'lucide-react'
// [Bonus] Import Component DropdownMenu จาก shadcn/ui สำหรับเมนู Log in / Sign up บนจอ Mobile
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
// [Auth Req 1] Import Link สำหรับเปลี่ยนหน้าโดยไม่โหลดเว็บใหม่
import { Link } from 'react-router-dom'
// [Member Req 4] Import เมนูของผู้ใช้ที่เข้าสู่ระบบแล้ว
import MemberMenu from '@/components/MemberMenu'
import type { User } from '@/data/mockUsers'

// [Member Req 4] กำหนด Type ของ Prop ของ NavBar
type NavBarProps = {
  user?: User // ผู้ใช้ที่เข้าสู่ระบบอยู่ (undefined = ยังไม่ได้เข้าสู่ระบบ)
  onLogout: () => void // เรียกเมื่อกด Log out
}

// [Modules Todo 1] ย้าย NavBar มาไว้ในไฟล์ WebSection.tsx และใช้ Named Export (export function)
// [Todo 1] Component NavBar ตาม Figma: โลโก้ "hh." ด้านซ้าย และปุ่ม Log in / Sign up ด้านขวา
// [Member Req 4] รับ user มาเลือกว่าจะแสดงเมนูของผู้ใช้ หรือปุ่ม Log in / Sign up
export function NavBar({ user, onLogout }: NavBarProps) {
  return (
    // [Tailwind] พื้นหลังสีอ่อนและเส้นขอบด้านล่างของ Navigation Bar
    // [Responsive] ระยะขอบซ้ายขวา Mobile: px-4 / จอ md ขึ้นไป: md:px-24
    <nav className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-3 md:px-24">
      {/* [NavBar] โลโก้ "hh." (จุดเป็นสีเขียว)
          [Auth] เปลี่ยนจาก a เป็น Link เพื่อไม่ให้โหลดเว็บใหม่ ข้อมูลที่เพิ่งสมัครใน State จึงไม่หาย */}
      <Link to="/" className="text-2xl font-medium text-stone-800">
        hh<span className="text-green-500">.</span>
      </Link>

      {/* [Member Req 4] Conditional Rendering: เข้าสู่ระบบแล้วแสดงกระดิ่งและเมนูของผู้ใช้
          ถ้ายังไม่เข้าสู่ระบบ แสดงปุ่ม Log in / Sign up แบบเดิม */}
      {user ? (
        <MemberMenu user={user} onLogout={onLogout} />
      ) : (
        <>
          {/* [NavBar] ปุ่ม Log in (ขอบ) และ Sign up (พื้นสีเข้ม)
              [Bonus] แสดงเฉพาะจอ md ขึ้นไป (hidden md:flex) บน Mobile ใช้ Dropdown แทน
              [Auth Req 1] เปลี่ยนจาก button เป็น Link: Log in ไป "/login" และ Sign up ไป "/signup" */}
          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/login"
              className="rounded-full border border-stone-400 bg-white px-6 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100 md:px-8"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              className="rounded-full border border-stone-800 bg-stone-800 px-6 py-2 text-sm font-medium text-white hover:bg-stone-700 md:px-8"
            >
              Sign up
            </Link>
          </div>

          {/* [Bonus] Dropdown Menu ของ shadcn/ui (แสดงเฉพาะจอ Mobile: md:hidden) */}
          <DropdownMenu>
            {/* [Bonus] ปุ่ม Hamburger สำหรับเปิด/ปิดเมนู (asChild ให้ใช้ button ของเราเป็น Trigger) */}
            <DropdownMenuTrigger asChild>
              <button type="button" aria-label="Open menu" className="text-stone-800 md:hidden">
                <Menu className="size-6" />
              </button>
            </DropdownMenuTrigger>

            {/* [Bonus] เนื้อหาเมนู: กว้างเต็มจอ (w-screen) อยู่ใต้ NavBar มีเงาด้านล่าง
                align="end" + alignOffset={-16} ให้ชิดขอบขวาของจอ (ชดเชย px-4 ของ nav)
                sideOffset={12} ให้เมนูเริ่มต่อจากเส้นขอบล่างของ NavBar (ชดเชย py-3 ของ nav) */}
            <DropdownMenuContent
              align="end"
              alignOffset={-16}
              sideOffset={12}
              className="flex w-screen flex-col gap-6 rounded-none bg-white px-6 py-10 shadow-lg ring-0 md:hidden"
            >
              {/* [Bonus] ปุ่ม Log in (ขอบเข้ม พื้นขาว) เต็มความกว้าง
                  [Auth Req 1] เปลี่ยนจาก button เป็น Link ไปหน้า "/login" */}
              <DropdownMenuItem asChild>
                <Link
                  to="/login"
                  className="w-full cursor-pointer justify-center rounded-full border border-stone-800 bg-white py-3 text-base font-medium text-stone-800 focus:bg-stone-100"
                >
                  Log in
                </Link>
              </DropdownMenuItem>
              {/* [Bonus] ปุ่ม Sign up (พื้นสีเข้ม ตัวอักษรขาว) เต็มความกว้าง
                  [Auth Req 1] เปลี่ยนจาก button เป็น Link ไปหน้า "/signup" */}
              <DropdownMenuItem asChild>
                <Link
                  to="/signup"
                  className="w-full cursor-pointer justify-center rounded-full bg-stone-800 py-3 text-base font-medium text-white focus:bg-stone-700 focus:text-white"
                >
                  Sign up
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </>
      )}
    </nav>
  )
}

// [Modules Todo 1] ย้าย HeroSection มาไว้ในไฟล์ WebSection.tsx และใช้ Named Export (export function)
// [Todo 2] Component HeroSection ตาม Figma: หัวข้อด้านซ้าย, รูปภาพตรงกลาง, ข้อมูลผู้เขียนด้านขวา
export function HeroSection() {
  return (
    // [Responsive] Mobile: เรียงแนวตั้ง (flex-col) / จอ md ขึ้นไป: เรียง 3 คอลัมน์ในแถวเดียว (md:flex-row)
    // [Figma] ทั้ง 3 คอลัมน์จัดกึ่งกลางแนวตั้ง (items-center) ห่างกัน gap-12
    <section className="flex flex-col items-center gap-8 bg-stone-50 px-4 py-10 md:flex-row md:justify-center md:gap-12 md:py-12">
      {/* [HeroSection] หัวข้อและคำอธิบาย
          [Responsive] Mobile: จัดกลาง / จอ md ขึ้นไป: ชิดขวาและกว้าง 270px (md:text-right) */}
      <div className="text-center md:w-[270px] md:text-right">
        {/* [Figma] ตัดบรรทัดหัวข้อเป็น 3 บรรทัด: Stay / Informed, / Stay Inspired */}
        <h1 className="text-4xl font-semibold leading-tight text-stone-800 md:text-5xl">
          Stay
          <br />
          Informed,
          <br />
          Stay Inspired
        </h1>
        <p className="mt-6 text-sm leading-relaxed text-stone-500">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration
          and Information.
        </p>
      </div>

      {/* [HeroSection] รูปภาพผู้เขียน
          [Responsive] Mobile: กว้างเต็มจอ / จอ md ขึ้นไป: ขนาด 305x416px ตาม Figma */}
      <img
        src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
        alt="Thompson P. with his cat"
        className="h-[416px] w-full rounded-2xl object-cover md:w-[305px]"
      />

      {/* [HeroSection] ข้อมูลผู้เขียน
          [Responsive] จอ md ขึ้นไป: กว้าง 270px */}
      <div className="w-full md:w-[270px]">
        <p className="text-xs text-stone-500">-Author</p>
        <h2 className="mt-1 text-xl font-semibold text-stone-800">Thompson P.</h2>
        <p className="mt-3 text-sm leading-relaxed text-stone-500">
          I am a pet enthusiast and freelance writer who specializes in animal behavior and
          care. With a deep love for cats, I enjoy sharing insights on feline companionship
          and wellness.
        </p>
        <p className="mt-6 text-sm leading-relaxed text-stone-500">
          When i'm not writing, I spends time volunteering at my local animal shelter,
          helping cats find loving homes.
        </p>
      </div>
    </section>
  )
}

// [Modules Todo 2] Component Footer ตาม Figma: "Get in touch" + Icon ช่องทางติดต่อด้านซ้าย และลิงก์ "Home page" ด้านขวา
// เก็บไว้ในไฟล์เดียวกับ NavBar และ HeroSection และใช้ Named Export
export function Footer() {
  return (
    // [Figma] พื้นหลังสี #EFEEEB สูง 144px (py-[60px]) ระยะขอบซ้ายขวา 120px
    // [Responsive] Mobile: เรียงแนวตั้งและจัดกลาง (flex-col) / จอ md ขึ้นไป: ซ้าย-ขวาในแถวเดียว (md:flex-row)
    <footer className="flex flex-col items-center gap-6 bg-[#EFEEEB] px-4 py-10 md:flex-row md:justify-between md:px-[120px] md:py-[60px]">
      {/* [Footer] ข้อความ "Get in touch" และ Icon ช่องทางการติดต่อ */}
      <div className="flex items-center gap-6">
        <p className="text-base font-medium text-stone-800">Get in touch</p>

        {/* [Footer] Icon วงกลมสีเข้ม ขนาด 24px ห่างกัน 16px */}
        <div className="flex items-center gap-4">
          {/* [Modules Todo 2] Icon Linkedin จาก lucide-react */}
          <a
            href="https://www.linkedin.com"
            aria-label="LinkedIn"
            className="flex size-6 items-center justify-center rounded-full bg-stone-700 text-white hover:bg-stone-500"
          >
            <Linkedin className="size-3" fill="currentColor" strokeWidth={0} />
          </a>

          {/* [Modules Todo 2] Icon Github จาก lucide-react */}
          <a
            href="https://github.com"
            aria-label="GitHub"
            className="flex size-6 items-center justify-center rounded-full bg-stone-700 text-white hover:bg-stone-500"
          >
            <Github className="size-3.5" fill="currentColor" strokeWidth={0} />
          </a>

          {/* [Modules Todo 2] lucide-react ไม่มี Icon ของ Google จึงใช้ตัวอักษร "G" ในวงกลมแทน ให้หน้าตาเหมือน Figma */}
          <a
            href="https://www.google.com"
            aria-label="Google"
            className="flex size-6 items-center justify-center rounded-full bg-stone-700 text-xs font-bold text-white hover:bg-stone-500"
          >
            G
          </a>
        </div>
      </div>

      {/* [Footer] ลิงก์ "Home page" ขีดเส้นใต้
          [Auth] เปลี่ยนจาก a เป็น Link ด้วยเหตุผลเดียวกับโลโก้บน NavBar */}
      <Link to="/" className="text-base font-medium text-stone-800 underline hover:text-stone-500">
        Home page
      </Link>
    </footer>
  )
}
