// [Modules Todo 1] รวม React Component ของหน้าเว็บไว้ในไฟล์นี้ แล้ว Export แบบ Named Export
// เพื่อให้ไฟล์ App.tsx สั้นลง อ่านและแก้ไขง่ายขึ้น

// [Modules Todo 1] ย้าย NavBar มาไว้ในไฟล์ WebSection.tsx และใช้ Named Export (export function)
// [Todo 1] Component NavBar ตาม Figma: โลโก้ "hh." ด้านซ้าย และปุ่ม Log in / Sign up ด้านขวา
export function NavBar() {
  return (
    // [Tailwind] พื้นหลังสีอ่อนและเส้นขอบด้านล่างของ Navigation Bar
    // [Responsive] ระยะขอบซ้ายขวา Mobile: px-4 / จอ md ขึ้นไป: md:px-24
    <nav className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-3 md:px-24">
      {/* [NavBar] โลโก้ "hh." (จุดเป็นสีเขียว) */}
      <a href="/" className="text-2xl font-medium text-stone-800">
        hh<span className="text-green-500">.</span>
      </a>

      {/* [NavBar] ปุ่ม Log in (ขอบ) และ Sign up (พื้นสีเข้ม) */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-full border border-stone-400 bg-white px-6 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100 md:px-8"
        >
          Log in
        </button>
        <button
          type="button"
          className="rounded-full border border-stone-800 bg-stone-800 px-6 py-2 text-sm font-medium text-white hover:bg-stone-700 md:px-8"
        >
          Sign up
        </button>
      </div>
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
