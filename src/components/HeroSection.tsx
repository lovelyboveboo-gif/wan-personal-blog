// [Todo 2] Component HeroSection ตาม Figma: หัวข้อด้านซ้าย, รูปภาพตรงกลาง, ข้อมูลผู้เขียนด้านขวา
function HeroSection() {
  return (
    // [Responsive] Mobile: เรียงแนวตั้ง (flex-col) / จอ md ขึ้นไป: เรียง 3 คอลัมน์ในแถวเดียว (md:flex-row)
    <section className="flex flex-col items-center gap-8 bg-stone-50 px-4 py-10 md:flex-row md:justify-center md:gap-12 md:px-20 md:py-16">
      {/* [HeroSection] หัวข้อและคำอธิบาย
          [Responsive] Mobile: จัดกลาง / จอ md ขึ้นไป: ชิดขวา (md:text-right) */}
      <div className="text-center md:w-1/4 md:text-right">
        <h1 className="text-4xl font-bold text-stone-800 md:text-5xl">
          Stay Informed, Stay Inspired
        </h1>
        <p className="mt-4 text-stone-500">
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration
          and Information.
        </p>
      </div>

      {/* [HeroSection] รูปภาพผู้เขียน
          [Responsive] Mobile: กว้างเต็มจอ / จอ md ขึ้นไป: กว้าง 1/3 */}
      <img
        src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
        alt="Thompson P. with his cat"
        className="h-[470px] w-full rounded-2xl object-cover md:w-1/3"
      />

      {/* [HeroSection] ข้อมูลผู้เขียน */}
      <div className="md:w-1/4">
        <p className="text-xs text-stone-500">-Author</p>
        <h2 className="mt-1 text-xl font-semibold text-stone-800">Thompson P.</h2>
        <p className="mt-3 text-stone-500">
          I am a pet enthusiast and freelance writer who specializes in animal behavior and
          care. With a deep love for cats, I enjoy sharing insights on feline companionship
          and wellness.
        </p>
        <p className="mt-4 text-stone-500">
          When i'm not writing, I spends time volunteering at my local animal shelter,
          helping cats find loving homes.
        </p>
      </div>
    </section>
  )
}

export default HeroSection
