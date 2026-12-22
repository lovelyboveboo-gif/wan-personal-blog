// [useState Step 1] Import useState จาก React เพื่อเก็บ State ของ Category ที่ถูกเลือก
// [API Req 1] Import useEffect จาก React เพื่อสั่งดึงข้อมูลเมื่อเปิดหน้าเว็บ และเมื่อ category หรือ page เปลี่ยน
import { useEffect, useState } from 'react'
// [API Req 1] Import Axios สำหรับส่ง Request ไปยัง API Server
import axios from 'axios'
// [Scenario 3 Todo 1] Import Icon Search จาก lucide-react สำหรับแสดงในช่องค้นหา
// [API Challenge 2] Import Icon LoaderCircle จาก lucide-react สำหรับแสดงวงกลมหมุนระหว่างโหลด
import { LoaderCircle, Search } from 'lucide-react'
// [Scenario 3 Todo 1] Import Component Input จาก shadcn/ui สำหรับช่องค้นหา
import { Input } from '@/components/ui/input'
// [Scenario 3 Todo 1] Import Component Select จาก shadcn/ui สำหรับเลือก Category บนจอ Mobile
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// [Todo 3] Import Component BlogCard สำหรับแสดง Card ของบทความ
import BlogCard from '@/components/BlogCard'

// [API Req 1] URL ของ API สำหรับดึงบทความ (Base URL + Endpoint /posts) ใช้แทนการ Import ข้อมูลจาก src/data/blogPosts.js
const POSTS_API_URL = "https://blog-post-project-api.vercel.app/posts";
// [API Challenge 1] จำนวนบทความที่โหลดต่อ 1 หน้า
const POSTS_PER_PAGE = 6;
// [แก้รูปแมว] ชื่อไฟล์รูปที่หน้าแมวอยู่ชิดขอบล่าง (ข้อมูลจาก API ไม่มี imagePosition จึงเช็กจากชื่อไฟล์รูปแทน)
const BOTTOM_IMAGE_NAME = "e0haxst38li4g8i0vpsr";

// [API Req 1] กำหนด Type ของบทความ 1 รายการที่ได้จาก API (เฉพาะ field ที่นำมาใช้)
type Post = {
  id: number
  image: string
  category: string
  title: string
  description: string
  author: string
  date: string // รูปแบบ ISO 8601 เช่น "2024-08-21T00:00:00.000Z"
}

// [API Req 1] กำหนด Type ของ Response จาก API (เฉพาะ field ที่นำมาใช้)
type PostsResponse = {
  posts: Post[] // บทความของหน้าที่ขอ
  currentPage: number // หน้าปัจจุบัน
  totalPages: number // จำนวนหน้าทั้งหมด
}

// [Rendering List สถานการณ์ที่ 2] Array ของ Category ทั้งหมด สำหรับนำไปวนลูปสร้างปุ่ม Category ด้วย Array.map()
const categories = ["Highlight", "Cat", "Inspiration", "General"];

// [Scenario 3 Todo 1] Component ArticleSection: ส่วนค้นหาบทความ (ทำเฉพาะ UI ยังไม่มี Logic การค้นหา)
function ArticleSection() {
  // [useState Step 1] สร้าง State เก็บ Category ที่ถูกเลือก ค่าเริ่มต้นเป็น "Highlight" (เปิดเว็บมาจะเลือก Highlight ไว้)
  const [category, setCategory] = useState("Highlight");
  // [API Req 1] State เก็บบทความที่โหลดมาแล้วทั้งหมด ค่าเริ่มต้นเป็น Array ว่าง
  const [posts, setPosts] = useState<Post[]>([]);
  // [API Challenge 1] State เก็บหมายเลขหน้าที่ต้องการโหลด ค่าเริ่มต้นเป็นหน้า 1
  const [page, setPage] = useState(1);
  // [API Challenge 1] State บอกว่ายังมีบทความให้โหลดเพิ่มหรือไม่ ใช้ซ่อนปุ่ม View more
  const [hasMore, setHasMore] = useState(true);
  // [API Challenge 2] State บอกว่ากำลังโหลดข้อมูลอยู่หรือไม่ ค่าเริ่มต้นเป็น false
  const [isLoading, setIsLoading] = useState(false);

  // [API Req 1, 2 / Challenge 1] ดึงบทความเมื่อเปิดหน้าเว็บครั้งแรก และทุกครั้งที่ category หรือ page เปลี่ยน
  useEffect(() => {
    // สร้าง AbortController ไว้ยกเลิก Request เก่า ป้องกันบทความซ้ำหรือบทความของ Category เก่ามาปน
    const controller = new AbortController();

    // ใช้ async/await เพื่อรอผลลัพธ์จาก Server
    const fetchPosts = async () => {
      // [API Challenge 2] เปลี่ยนเป็น true ก่อนส่ง Request
      setIsLoading(true);
      try {
        // [API Req 1] ส่ง Request แบบ GET ด้วย Axios
        const response = await axios.get<PostsResponse>(POSTS_API_URL, {
          // Query Parameters ที่ส่งไปกับ URL
          params: {
            page,
            limit: POSTS_PER_PAGE,
            // [API Req 2] Highlight = ทุก Category จึงส่ง undefined (Axios จะไม่ใส่ Parameter นี้) นอกนั้นส่งชื่อ Category ที่เลือก
            category: category === "Highlight" ? undefined : category,
          },
          // ผูก Request กับ controller เพื่อให้ยกเลิกได้
          signal: controller.signal,
        });
        const data = response.data;

        // [API Challenge 1] หน้า 1 ใช้บทความชุดใหม่ / หน้าถัดไปใช้ Spread Operator (...) ต่อท้ายบทความเดิม
        setPosts((prevPosts) => (page === 1 ? data.posts : [...prevPosts, ...data.posts]));
        // [API Challenge 1] ถ้าหน้าปัจจุบันยังไม่ใช่หน้าสุดท้าย แปลว่ายังโหลดเพิ่มได้
        setHasMore(data.currentPage < data.totalPages);
      } catch (error) {
        // แสดง Error ใน Console (ไม่นับกรณีที่ Request ถูกยกเลิกเอง)
        if (!axios.isCancel(error)) {
          console.error("Error fetching posts:", error);
        }
      } finally {
        // [API Challenge 2] โหลดเสร็จแล้วเปลี่ยนกลับเป็น false (ถ้าถูกยกเลิกไม่ต้องเปลี่ยน เพราะ Request ใหม่กำลังโหลดอยู่)
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchPosts();

    // Cleanup Function: ยกเลิก Request เก่าก่อน useEffect ทำงานรอบใหม่
    return () => controller.abort();
  }, [category, page]);

  // [API Req 2] เปลี่ยน Category พร้อมล้างบทความเดิมและกลับไปเริ่มที่หน้า 1 (ใช้ร่วมกันทั้งปุ่ม Desktop และ Select บน Mobile)
  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    setPosts([]);
    setPage(1);
    setHasMore(true);
  };

  // [API Challenge 1] กดปุ่ม View more แล้วเพิ่มหมายเลขหน้าอีก 1 (useEffect จะโหลดบทความหน้าถัดไปให้)
  const handleLoadMore = () => {
    setPage((prevPage) => prevPage + 1);
  };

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
              // [API Req 2] เปลี่ยนมาเรียก handleCategoryChange เพื่อดึงบทความของ Category ที่เลือกจาก API
              onClick={() => handleCategoryChange(item)}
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
              ใช้ Prop onValueChange อัปเดต State เมื่อผู้ใช้เลือก Category ใหม่ใน Dropdown
              [API Req 2] เปลี่ยนมาเรียก handleCategoryChange เพื่อดึงบทความของ Category ที่เลือกจาก API */}
          <Select value={category} onValueChange={handleCategoryChange}>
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
        {/* [Rendering List] ใช้ Array.map() วนลูปข้อมูล posts (Array ของ Object)
            [API Req 1] เปลี่ยนจาก blogPosts ในไฟล์ เป็น State posts ที่ได้จาก API
            แล้วสร้าง BlogCard 1 ตัวต่อ 1 บทความ แทนการเขียน BlogCard ซ้ำทีละตัว (หลัก DRY)
            ถ้าต้องการแก้การแสดงผล แก้ที่จุดนี้จุดเดียวก็มีผลกับทุก Card
            [Rendering List] ใส่ key เป็น id ของบทความ (ไม่ซ้ำกัน) เพื่อให้ React ระบุแต่ละรายการได้ถูกต้องเวลา Re-render */}
        {posts.map((post) => (
          // [Rendering List] ส่งข้อมูลของแต่ละบทความ (post) เข้า Prop ของ BlogCard
          <BlogCard
            key={post.id}
            // [View Post Req 1] ส่ง id ให้ BlogCard ใช้สร้างลิงก์ไปหน้า /post/:postId
            id={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
            // [แก้รูปแมว] ถ้าเป็นรูปที่หน้าแมวอยู่ชิดขอบล่าง ให้ยึดรูปด้านล่าง (เช็กจากชื่อไฟล์รูปด้วย includes)
            imagePosition={post.image.includes(BOTTOM_IMAGE_NAME) ? "bottom" : undefined}
          />
        ))}
      </div>

      {/* [API Challenge 2] แสดงวงกลมหมุน (animate-spin) และข้อความ Loading... เฉพาะตอน isLoading เป็น true (Conditional Rendering ด้วย &&) */}
      {isLoading && (
        <div className="mt-16 flex flex-col items-center gap-3 pb-8">
          <LoaderCircle className="size-10 animate-spin text-stone-800" />
          <p className="text-base font-medium text-stone-800">Loading...</p>
        </div>
      )}

      {/* [API Challenge 1] แสดงปุ่ม View more เมื่อโหลดเสร็จแล้วและยังมีบทความเหลือ ถ้าถึงหน้าสุดท้ายปุ่มจะถูกซ่อน */}
      {!isLoading && hasMore && (
        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={handleLoadMore}
            className="cursor-pointer text-base font-medium text-stone-800 underline hover:text-muted-foreground"
          >
            View more
          </button>
        </div>
      )}
    </section>
  )
}

// [Scenario 3 Todo 1] Export ArticleSection แบบ Default Export
export default ArticleSection
