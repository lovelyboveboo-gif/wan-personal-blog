// [View Post Req 1] Import Hook ของ React สำหรับเก็บข้อมูลและดึงข้อมูลเมื่อเปิดหน้า
import { useEffect, useState } from 'react'
// [View Post Req 1] Import Axios สำหรับส่ง Request ไปยัง API Server
import axios from 'axios'
// [View Post Req 1] Import Icon วงกลมหมุนระหว่างโหลด
import { LoaderCircle } from 'lucide-react'
// [View Post Req 1] Import ReactMarkdown สำหรับแปลงเนื้อหา Markdown เป็น HTML Tag
import ReactMarkdown from 'react-markdown'
// [View Post Req 1] Import useParams สำหรับอ่าน postId จาก URL
import { useParams } from 'react-router-dom'
// [View Post Req 2] Import ส่วนไลก์ แชร์ และแสดงความคิดเห็น
import PostInteractions from '@/components/PostInteractions'
import { formatDate } from '@/lib/formatDate'
import NotFoundPage from '@/pages/NotFoundPage'

// [View Post Req 1] URL ของ API สำหรับดึงบทความ
const POSTS_API_URL = 'https://blog-post-project-api.vercel.app/posts'
// [View Post Req 1] รูปโปรไฟล์ผู้เขียน (รูปเดียวกับหน้า Landing Page เพราะ API ไม่ได้ส่งมา)
const AUTHOR_IMAGE_URL =
  'https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg'
// [แก้รูปแมว] ชื่อไฟล์รูปที่หน้าแมวอยู่ชิดขอบล่าง (รูปเดียวกับที่เช็กใน ArticleSection.tsx)
const BOTTOM_IMAGE_NAME = 'e0haxst38li4g8i0vpsr'

// [View Post Req 1] กำหนด Type ของบทความที่ได้จาก API
type PostDetail = {
  id: number
  image: string
  category: string
  title: string
  description: string
  author: string
  date: string
  likes: number
  content: string // เนื้อหาบทความในรูปแบบ Markdown
}

// [View Post Req 1] หน้าอ่านบทความ เข้าได้ผ่าน /post/:postId
function ViewPostPage() {
  // อ่าน postId จาก URL Parameter เช่น /post/1 จะได้ "1"
  const { postId } = useParams()
  // State เก็บบทความ ค่าเริ่มต้นเป็น null (ยังไม่มีข้อมูล)
  const [post, setPost] = useState<PostDetail | null>(null)
  // State เก็บสถานะการดึงข้อมูล: กำลังโหลด / สำเร็จ / ไม่พบบทความ / เกิดข้อผิดพลาด
  const [status, setStatus] = useState<'loading' | 'success' | 'notFound' | 'error'>('loading')

  // ดึงบทความเมื่อเปิดหน้า และทุกครั้งที่ postId เปลี่ยน
  useEffect(() => {
    // ใช้ยกเลิก Request เก่าเมื่อออกจากหน้าหรือเปลี่ยนบทความ
    const controller = new AbortController()

    const fetchPost = async () => {
      setStatus('loading')
      // เลื่อนกลับไปบนสุด เพราะเปลี่ยนหน้าด้วย Link แล้วตำแหน่ง Scroll เดิมจะยังค้างอยู่
      window.scrollTo(0, 0)
      try {
        // นำ postId จาก URL มาสร้าง Request: GET /posts/:postId
        const response = await axios.get<PostDetail>(`${POSTS_API_URL}/${postId}`, {
          signal: controller.signal,
        })
        setPost(response.data)
        setStatus('success')
      } catch (error) {
        // Request ที่ถูกยกเลิกเอง ไม่นับเป็น Error
        if (axios.isCancel(error)) return
        console.error('Error fetching post:', error)
        // Server ตอบ 404 = ไม่มีบทความ id นี้ / นอกนั้นเป็นข้อผิดพลาดอื่น เช่น อินเทอร์เน็ตหลุด
        const isNotFound = axios.isAxiosError(error) && error.response?.status === 404
        setStatus(isNotFound ? 'notFound' : 'error')
      }
    }

    fetchPost()

    // Cleanup Function: ยกเลิก Request เก่า
    return () => controller.abort()
  }, [postId])

  // ระหว่างโหลด แสดงวงกลมหมุนและข้อความ Loading...
  if (status === 'loading') {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24">
        <LoaderCircle className="size-10 animate-spin text-stone-800" />
        <p className="text-base font-medium text-stone-800">Loading...</p>
      </div>
    )
  }

  // ไม่มีบทความ id นี้ แสดงหน้า Not Found
  if (status === 'notFound') return <NotFoundPage />

  // ดึงข้อมูลไม่สำเร็จ แสดงข้อความแจ้งผู้ใช้
  if (status === 'error' || !post) {
    return (
      <p className="flex flex-1 items-center justify-center px-4 py-24 text-base text-stone-800">
        Unable to load this article. Please try again.
      </p>
    )
  }

  return (
    // [Responsive] Mobile: รูปเต็มความกว้างจอ / จอ md ขึ้นไป: มีระยะขอบ และกว้างไม่เกิน 1200px
    <article className="mx-auto w-full max-w-[1200px] pb-16 md:px-8 md:pt-12">
      {/* รูปภาพของบทความ
          [แก้รูปแมว] ถ้าเป็นรูปที่หน้าแมวอยู่ชิดขอบล่าง ใช้ object-bottom ให้เห็นหน้าแมวทั้งบนคอมและมือถือ
          รูปอื่นใช้ object-center (ตรงกลาง) เหมือนเดิม */}
      <img
        src={post.image}
        alt={post.title}
        className={`h-[212px] w-full object-cover md:h-[560px] md:rounded-2xl ${post.image.includes(BOTTOM_IMAGE_NAME) ? 'object-bottom' : 'object-center'}`}
      />

      {/* [Responsive] Mobile: เรียงแนวตั้ง / จอ lg ขึ้นไป: เนื้อหาซ้าย ข้อมูลผู้เขียนขวา */}
      <div className="mt-8 flex flex-col gap-10 px-4 md:px-0 lg:flex-row lg:items-start lg:gap-12">
        {/* min-w-0 ให้คอลัมน์เนื้อหาหดได้ ไม่ดันหน้าจอล้น */}
        <div className="min-w-0 flex-1">
          {/* Category และวันที่ */}
          <div className="flex items-center gap-4">
            <span className="rounded-full bg-green-200 px-3 py-1 text-sm font-semibold text-green-600">
              {post.category}
            </span>
            <span className="text-sm font-medium text-stone-500">{formatDate(post.date)}</span>
          </div>

          {/* ชื่อและคำอธิบายบทความ */}
          <h1 className="mt-4 text-2xl font-semibold text-stone-800 md:text-4xl md:leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base text-stone-800">{post.description}</p>

          {/* แปลง content จาก Markdown เป็น HTML Tag เช่น "## หัวข้อ" เป็น <h2>
              ใช้ [&_h2] และ [&_p] ของ Tailwind ใส่สไตล์ให้ Tag ที่อยู่ข้างใน */}
          <div className="mt-10 text-base text-stone-800 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mb-4">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>

          {/* [View Post Req 2] ส่วนไลก์ แชร์ และแสดงความคิดเห็น */}
          <PostInteractions likes={post.likes} />
        </div>

        {/* กล่องข้อมูลผู้เขียน จอ lg ขึ้นไปจะติดอยู่กับจอตอนเลื่อน (sticky) */}
        <aside className="w-full rounded-2xl bg-[#EFEEEB] p-6 lg:sticky lg:top-8 lg:w-[305px] lg:shrink-0">
          <div className="flex items-center gap-4 border-b border-stone-300 pb-5">
            <img src={AUTHOR_IMAGE_URL} alt={post.author} className="size-14 rounded-full object-cover" />
            <div>
              <p className="text-xs text-stone-500">Author</p>
              <p className="text-xl font-semibold text-stone-800">{post.author}</p>
            </div>
          </div>
          <p className="mt-5 text-base text-stone-500">
            I am a pet enthusiast and freelance writer who specializes in animal behavior and care.
            With a deep love for cats, I enjoy sharing insights on feline companionship and wellness.
          </p>
          <p className="mt-4 text-base text-stone-500">
            When I&apos;m not writing, I spend time volunteering at my local animal shelter, helping
            cats find loving homes.
          </p>
        </aside>
      </div>
    </article>
  )
}

export default ViewPostPage
