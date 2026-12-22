// [Req 2 Search] Import Hook และ Type ของ React
import { useEffect, useState, type ChangeEvent, type FocusEvent } from 'react'
// [Req 2 Search] Import Axios สำหรับส่ง Request ไปยัง API Server
import axios from 'axios'
// [Req 2 Search] Import Icon แว่นขยาย
import { Search } from 'lucide-react'
// [Req 2 Search] Import Link สำหรับไปหน้า View Post โดยไม่ต้องโหลดเว็บใหม่
import { Link } from 'react-router-dom'
// [Req 2 Search] Import Input จาก shadcn/ui
import { Input } from '@/components/ui/input'

// [Req 2 Search] URL ของ API สำหรับค้นหาบทความ
const POSTS_API_URL = 'https://blog-post-project-api.vercel.app/posts'
// [Req 2 Search] จำนวนบทความสูงสุดที่แสดงในรายการ (6 รายการตามรูปตัวอย่าง)
const SEARCH_LIMIT = 6
// [Req 2 Search] เวลาที่รอหลังหยุดพิมพ์ก่อนส่ง Request (มิลลิวินาที)
const SEARCH_DELAY = 300

// [Req 2 Search] Type ของผลการค้นหา 1 รายการ (เฉพาะ field ที่นำมาใช้)
type SearchResult = {
  id: number
  title: string
}

// [Req 2 Search] ช่องค้นหาบทความ พร้อมรายการชื่อบทความที่ตรงกับคำค้นหา
function ArticleSearch() {
  // State เก็บคำค้นหาที่ผู้ใช้พิมพ์
  const [keyword, setKeyword] = useState('')
  // State เก็บบทความที่ค้นเจอ
  const [results, setResults] = useState<SearchResult[]>([])
  // State บอกว่ารายการผลการค้นหาเปิดอยู่หรือไม่
  const [isOpen, setIsOpen] = useState(false)

  // ค้นหาบทความทุกครั้งที่ keyword เปลี่ยน
  useEffect(() => {
    // trim() ตัดช่องว่างหัวท้าย ถ้าไม่มีคำค้นหาก็ไม่ต้องส่ง Request
    const searchText = keyword.trim()
    if (!searchText) return

    // ใช้ยกเลิก Request เก่า ป้องกันผลของคำค้นหาเก่ามาทับผลของคำใหม่
    const controller = new AbortController()

    const searchPosts = async () => {
      try {
        // GET /posts?keyword=...&limit=6 โดย API จะค้นจาก Title, Description และเนื้อหาให้
        const response = await axios.get<{ posts: SearchResult[] }>(POSTS_API_URL, {
          params: { keyword: searchText, limit: SEARCH_LIMIT },
          signal: controller.signal,
        })
        setResults(response.data.posts)
      } catch (error) {
        // Request ที่ถูกยกเลิกเอง ไม่นับเป็น Error
        if (axios.isCancel(error)) return
        console.error('Error searching posts:', error)
        setResults([])
      }
    }

    // Debounce: รอให้หยุดพิมพ์ก่อนค่อยค้นหา จะได้ไม่ส่ง Request ทุกตัวอักษร
    const timer = setTimeout(searchPosts, SEARCH_DELAY)

    // Cleanup Function: ยกเลิกตัวจับเวลาและ Request เก่าก่อนค้นหารอบใหม่
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [keyword])

  // เก็บคำที่พิมพ์ลง State และเปิดรายการ ถ้าลบคำค้นหาจนว่างให้ล้างผลเดิมด้วย
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setKeyword(value)
    setIsOpen(true)
    if (!value.trim()) setResults([])
  }

  // ปิดรายการเมื่อ Focus ออกไปนอกกล่องค้นหา (ถ้ากด Tab ไปที่ลิงก์ในรายการจะยังเปิดอยู่)
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }

  return (
    // relative ให้รายการผลการค้นหาอ้างอิงตำแหน่งจากกล่องนี้
    // [Responsive] Mobile: กว้างเต็มและอยู่บนสุด / จอ md ขึ้นไป: กว้าง 360px และอยู่ด้านขวา
    <div
      className="relative order-first w-full md:order-last md:w-[360px]"
      onFocus={() => setIsOpen(true)}
      onBlur={handleBlur}
    >
      {/* Controlled Input: ผูกค่ากับ State keyword ด้วย value และ onChange */}
      <Input
        type="text"
        placeholder="Search"
        aria-label="Search articles"
        autoComplete="off"
        value={keyword}
        onChange={handleChange}
        className="h-12 rounded-lg bg-white py-3 pr-12 pl-4 text-base md:text-base"
      />
      <Search className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-stone-500" />

      {/* แสดงรายการเมื่อเปิดอยู่และมีผลการค้นหา (Conditional Rendering ด้วย &&)
          absolute + top-full วางใต้ช่องค้นหา / z-20 ให้ลอยทับการ์ดบทความ */}
      {isOpen && results.length > 0 && (
        <ul
          // ป้องกันไม่ให้ช่องค้นหาเสีย Focus ตอนกดเมาส์ รายการจะได้ไม่ปิดก่อนที่ลิงก์จะทำงาน
          onMouseDown={(event) => event.preventDefault()}
          className="absolute top-full right-0 left-0 z-20 mt-2 rounded-xl bg-white p-1 shadow-lg"
        >
          {/* วนลูปสร้างลิงก์ 1 รายการต่อ 1 บทความ คลิกแล้วไปหน้า /post/:postId */}
          {results.map((post) => (
            <li key={post.id}>
              <Link
                to={`/post/${post.id}`}
                className="block rounded-lg px-4 py-2 text-sm text-stone-800 hover:bg-[#EFEEEB] hover:text-stone-500"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ArticleSearch
