// [Todo 2] Component HeroSection ตาม Figma: หัวข้อด้านซ้าย, รูปภาพตรงกลาง, ข้อมูลผู้เขียนด้านขวา
function HeroSection() {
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

export default HeroSection
