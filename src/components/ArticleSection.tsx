// [useState Step 1] Import useState จาก React เพื่อเก็บ State ของ Category ที่ถูกเลือก
import { useState } from 'react'
// [Scenario 3 Todo 1] Import Icon Search จาก lucide-react สำหรับแสดงในช่องค้นหา
import { Search } from 'lucide-react'
// [Scenario 3 Todo 1] Import Component Input จาก shadcn/ui สำหรับช่องค้นหา
import { Input } from '@/components/ui/input'
// [Scenario 3 Todo 1] Import Component Select จาก shadcn/ui สำหรับเลือก Category บนจอ Mobile
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// [Todo 3] Import Component BlogCard สำหรับแสดง Card ของบทความ
import BlogCard from '@/components/BlogCard'
// [Todo 3] Import ข้อมูลบทความ (Named Export) จาก src/data/blogPosts.js
import { blogPosts } from '@/data/blogPosts'

// [Rendering List สถานการณ์ที่ 2] Array ของ Category ทั้งหมด สำหรับนำไปวนลูปสร้างปุ่ม Category ด้วย Array.map()
const categories = ["Highlight", "Cat", "Inspiration", "General"];

// [Scenario 3 Todo 1] Component ArticleSection: ส่วนค้นหาบทความ (ทำเฉพาะ UI ยังไม่มี Logic การค้นหา)
function ArticleSection() {
  // [useState Step 1] สร้าง State เก็บ Category ที่ถูกเลือก ค่าเริ่มต้นเป็น "Highlight" (เปิดเว็บมาจะเลือก Highlight ไว้)
  const [category, setCategory] = useState("Highlight");

  return (
    // [Figma] พื้นหลังสีอ่อน
    // [Responsive] Mobile: ไม่มีระยะขอบซ้ายขวา / จอ md ขึ้นไป: ระยะขอบซ้ายขวา 120px
    <section className="bg-stone-50 pt-12 pb-10 md:px-[120px]">
      {/* [ArticleSection] หัวข้อ "Latest articles"
          [Responsive] Mobile: ระยะขอบซ้ายขวา 16px (px-4) / จอ md ขึ้นไป: ไม่มี (ใช้ของ section) */}
      <h2 className="px-4 text-xl font-bold text-stone-800 md:px-0">Latest articles</h2>

      {/* [ArticleSection] แถบค้นหาพื้นหลังสี #EFEEEB
          [Responsive] Mobile: เต็มความกว้าง เรียงแนวตั้ง / จอ md ขึ้นไป: มุมโค้ง เรียงแนวนอน (Category ซ้าย, Search ขวา) */}
      <div className="mt-8 flex flex-col gap-4 bg-[#EFEEEB] px-4 py-4 md:flex-row md:items-center md:justify-between md:rounded-2xl md:px-6">
        {/* [ArticleSection] ปุ่ม Category แบบ Tab (แสดงเฉพาะจอ md ขึ้นไป) ปุ่ม Highlight เป็นปุ่มที่ถูกเลือก */}
        <div className="hidden items-center gap-2 md:flex">
          {/* [Rendering List สถานการณ์ที่ 2 Todo 1] ใช้ Array.map() วนลูป categories สร้าง button 1 ปุ่มต่อ 1 Category
              แทนการเขียน button ซ้ำทีละปุ่ม (หลัก DRY)
              ใช้ชื่อ Category เป็น key เพราะไม่ซ้ำกัน
              [useState Step 2] ตั้งชื่อตัวแปรในลูปเป็น item เพื่อไม่ให้ชนกับ State category */}
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              // [useState Step 2] เปลี่ยนสีปุ่มตามสถานะ
              // - ปุ่มที่ถูกเลือก: พื้นหลังสี #DAD6D1 (เข้มกว่าพื้นหลังแถบ #EFEEEB)
              // - ปุ่มที่ไม่ถูกเลือก: เมื่อ Hover พื้นหลังเป็นสี stone-50 (อ่อนกว่าพื้นหลังแถบ #EFEEEB)
              className={
                category === item
                  ? "rounded-lg bg-[#DAD6D1] px-5 py-3 text-base font-medium text-stone-800"
                  : "cursor-pointer rounded-lg px-5 py-3 text-base font-medium text-stone-500 hover:bg-stone-50"
              }
              // [useState Step 2] ปิดการคลิกปุ่มของ Category ที่ถูกเลือกอยู่ด้วย HTML Attribute disabled
              disabled={category === item}
              // [useState Step 2] คลิกแล้วอัปเดต State เป็น Category ของปุ่มนั้น
              onClick={() => setCategory(item)}
            >
              {/* [Rendering List สถานการณ์ที่ 2 Todo 1] แสดงชื่อ Category จาก Array */}
              {item}
            </button>
          ))}
        </div>

        {/* [ArticleSection] ช่องค้นหา (Input ของ shadcn/ui) และ Icon Search ด้านขวา
            [Responsive] Mobile: กว้างเต็ม / จอ md ขึ้นไป: กว้าง 360px
            ลำดับ: Mobile อยู่บนสุด (order-first) / จอ md ขึ้นไป: อยู่ด้านขวา (md:order-last) */}
        <div className="relative order-first w-full md:order-last md:w-[360px]">
          <Input
            type="text"
            placeholder="Search"
            className="h-12 rounded-lg bg-white py-3 pr-12 pl-4 text-base md:text-base"
          />
          <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500" />
        </div>

        {/* [ArticleSection] เลือก Category ด้วย Select ของ shadcn/ui (แสดงเฉพาะจอ Mobile) */}
        <div className="flex flex-col gap-1 md:hidden">
          <p className="text-base font-medium text-stone-500">Category</p>
          {/* [useState Step 3] ผูก Select กับ State category (value) เพื่อให้ค่าที่แสดงตรงกับปุ่มบน Desktop เสมอ
              ใช้ Prop onValueChange อัปเดต State เมื่อผู้ใช้เลือก Category ใหม่ใน Dropdown */}
          <Select value={category} onValueChange={(value) => setCategory(value)}>
            <SelectTrigger className="w-full bg-white px-4 text-base text-stone-500 data-[size=default]:h-12">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {/* [Rendering List สถานการณ์ที่ 2 Todo 2] ใช้ Array.map() วนลูป categories สร้าง SelectItem 1 ตัวต่อ 1 Category
                  แทนการเขียน SelectItem ซ้ำทีละตัว (หลัก DRY)
                  ใช้ชื่อ Category เป็น key และ value เพราะไม่ซ้ำกัน
                  [useState Step 3] ตั้งชื่อตัวแปรในลูปเป็น item เพื่อไม่ให้ชนกับ State category */}
              {categories.map((item) => (
                <SelectItem key={item} value={item}>
                  {/* [Rendering List สถานการณ์ที่ 2 Todo 2] แสดงชื่อ Category จาก Array */}
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* [Todo 3] แสดงบทความทั้งหมดด้วย CSS Grid
          [Responsive] Mobile: 1 Column (grid-cols-1) และระยะขอบซ้ายขวา 16px / จอ md ขึ้นไป: 2 Column (md:grid-cols-2) */}
      <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-12 px-4 md:grid-cols-2 md:px-0">
        {/* [Rendering List] ใช้ Array.map() วนลูปข้อมูล blogPosts (Array ของ Object)
            แล้วสร้าง BlogCard 1 ตัวต่อ 1 บทความ แทนการเขียน BlogCard ซ้ำทีละตัว (หลัก DRY)
            ถ้าต้องการแก้การแสดงผล แก้ที่จุดนี้จุดเดียวก็มีผลกับทุก Card
            [Rendering List] ใส่ key เป็น id ของบทความ (ไม่ซ้ำกัน) เพื่อให้ React ระบุแต่ละรายการได้ถูกต้องเวลา Re-render */}
        {blogPosts.map((post) => (
          // [Rendering List] ส่งข้อมูลของแต่ละบทความ (post) เข้า Prop ของ BlogCard
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
            // [แก้รูปแมว] ส่งตำแหน่งรูปจากข้อมูลบทความ (มีเฉพาะบางบทความ)
            imagePosition={post.imagePosition}
          />
        ))}
      </div>
    </section>
  )
}

// [Scenario 3 Todo 1] Export ArticleSection แบบ Default Export
export default ArticleSection
