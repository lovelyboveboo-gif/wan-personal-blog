// [Not Found] Import Icon วงกลมเครื่องหมายตกใจ จาก lucide-react
import { CircleAlert } from 'lucide-react'
// [Not Found] Import Link สำหรับปุ่มกลับหน้าแรก
import { Link } from 'react-router-dom'

// [Not Found] หน้าที่แสดงเมื่อผู้ใช้เข้า URL ที่ไม่มีใน Router
function NotFoundPage() {
  return (
    // flex-1 ให้สูงเต็มพื้นที่ที่เหลือ แล้วจัดเนื้อหาไว้กึ่งกลาง
    <section className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24">
      <CircleAlert className="size-16 text-stone-800" />
      <h1 className="text-2xl font-semibold text-stone-800">Page Not Found</h1>
      {/* [Not Found] กดแล้วกลับไปหน้า Landing Page */}
      <Link
        to="/"
        className="rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
      >
        Go To Homepage
      </Link>
    </section>
  )
}

export default NotFoundPage
