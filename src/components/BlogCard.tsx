// [View Post Req 1] Import Link จาก react-router-dom สำหรับเปลี่ยนหน้าโดยไม่ต้องโหลดเว็บใหม่
import { Link } from 'react-router-dom'
// [View Post Req 1] Import formatDate ที่ย้ายไปไว้ใน src/lib/formatDate.ts
import { formatDate } from '@/lib/formatDate'

// [Todo 1] กำหนด Type ของ Prop ที่ BlogCard รับเข้ามา
type BlogCardProps = {
  id: number // [View Post Req 1] id ของบทความ ใช้สร้าง URL /post/:postId
  image: string // url ของรูปภาพบทความ
  category: string // Category ของบทความ
  title: string // ชื่อบทความ
  description: string // คำอธิบายใต้ชื่อบทความ
  author: string // ชื่อคนเขียน
  date: string // วันที่ Publish บทความ ([API Req 1] รูปแบบ ISO 8601 จาก API)
  // [แก้รูปแมว] ตำแหน่งที่รูปยึดไว้เวลาถูกครอป (ไม่ใส่ = ตรงกลาง) เช่น "bottom" ให้รูปชิดขอบล่างทุกขนาดจอ
  imagePosition?: string
}

// [Todo 1] ปรับ BlogCard ให้รับ Prop (image, category, title, description, author, date) แทนค่าที่ Hardcode ไว้
function BlogCard({ id, image, category, title, description, author, date, imagePosition = 'center' }: BlogCardProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* [View Post Req 1] เปลี่ยน <a href="#"> เป็น <Link> กดรูปภาพแล้วไปหน้า /post/:postId ของบทความนั้น */}
      <Link to={`/post/${id}`} className="relative h-[212px] sm:h-[360px]">
        {/* [Todo 1] ใช้ Prop image เป็น src และ Prop title เป็น alt ของรูปภาพ */}
        {/* [แก้รูปแมว] ถ้า imagePosition เป็น bottom ใช้ object-bottom ให้ส่วนล่างของรูป (หน้าแมว) แสดงเสมอแม้จอจะแคบหรือกว้าง */}
        <img className={`w-full h-full object-cover rounded-md ${imagePosition === 'bottom' ? 'object-bottom' : 'object-center'}`} src={image} alt={title} />
      </Link>
      <div className="flex flex-col">
        <div className="flex">
          {/* [Todo 1] แสดง Category จาก Prop category */}
          <span className="bg-green-200 rounded-full px-3 py-1 text-sm font-semibold text-green-600 mb-2">{category}</span>
        </div>
        {/* [View Post Req 1] เปลี่ยน <a href="#"> เป็น <Link> กดชื่อบทความแล้วไปหน้า /post/:postId ของบทความนั้น */}
        <Link to={`/post/${id}`}>
          {/* [Todo 1] แสดงชื่อบทความจาก Prop title */}
          <h2 className="text-start font-bold text-xl mb-2 line-clamp-2 hover:underline">
            {title}
          </h2>
        </Link>
        {/* [Todo 1] แสดงคำอธิบายจาก Prop description */}
        <p className="text-muted-foreground text-sm mb-4 flex-grow line-clamp-3">
          {description}
        </p>
        <div className="flex items-center text-sm">
          {/* [Todo 1] รูปโปรไฟล์คนเขียนยังใช้ url เดิม (โจทย์ไม่ได้กำหนด Prop) แต่ใช้ Prop author เป็น alt */}
          <img className="w-8 h-8 rounded-full mr-2" src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg" alt={author} />
          {/* [Todo 1] แสดงชื่อคนเขียนจาก Prop author */}
          <span>{author}</span>
          <span className="mx-2 text-gray-300">|</span>
          {/* [Todo 1] แสดงวันที่ Publish จาก Prop date */}
          {/* [API Req 1] แปลงรูปแบบวันที่ด้วย formatDate ก่อนแสดง */}
          <span>{formatDate(date)}</span>
        </div>
      </div>
    </div>
  )
}

// [Todo 1] Export BlogCard แบบ Default Export
export default BlogCard
