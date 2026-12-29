import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import AdminPage from '@/components/admin/AdminPage'
import DeleteDialog from '@/components/admin/DeleteDialog'
import RowActions from '@/components/admin/RowActions'
import SearchInput from '@/components/admin/SearchInput'
import { primaryButtonClass } from '@/components/admin/adminStyles'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Article, Category } from '@/data/mockArticles'

// [Admin Req 2] กำหนด Type ของ Prop ที่รับมาจาก App
type ArticleManagementPageProps = {
  articles: Article[]
  categories: Category[]
  onDelete: (id: number) => void // เรียกเมื่อยืนยันการลบ
}

// [Admin Req 2] ค่าของตัวเลือก "ทั้งหมด" ในตัวกรอง
const ALL = 'all'

// [Admin Req 2] คลาสของตัวกรอง ใช้ร่วมกันทั้ง Status และ Category
const filterClass = 'w-full bg-white px-4 text-base text-stone-500 data-[size=default]:h-12 md:w-[200px]'

// [Admin Req 2, 6] หน้ารายการบทความ: ค้นหา กรอง และลบ
function ArticleManagementPage({ articles, categories, onDelete }: ArticleManagementPageProps) {
  // State เก็บคำค้นหาและตัวกรอง
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState(ALL)
  const [categoryId, setCategoryId] = useState(ALL)
  // State เก็บ id ของบทความที่กำลังจะลบ (null = Dialog ปิดอยู่)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  // filter() เก็บเฉพาะบทความที่ตรงทั้งคำค้นหา สถานะ และหมวดหมู่
  const searchText = keyword.trim().toLowerCase()
  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchText) &&
      (status === ALL || article.status === status) &&
      (categoryId === ALL || String(article.categoryId) === categoryId),
  )

  return (
    <AdminPage
      title="Article management"
      actions={
        <Link to="/admin/articles/create" className={primaryButtonClass}>
          <Plus className="size-5" />
          Create article
        </Link>
      }
    >
      {/* [Responsive] Mobile: เรียงแนวตั้ง / จอ lg ขึ้นไป: ช่องค้นหาซ้าย ตัวกรองขวา */}
      <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">
        <SearchInput value={keyword} onChange={setKeyword} />
        <div className="flex gap-4">
          {/* ถ้าเลือก "ทั้งหมด" ส่ง value เป็น '' เพื่อให้แสดง placeholder ตาม Figma */}
          <Select value={status === ALL ? '' : status} onValueChange={setStatus}>
            <SelectTrigger aria-label="Status" className={filterClass}>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All</SelectItem>
              <SelectItem value="published">Published</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
          <Select value={categoryId === ALL ? '' : categoryId} onValueChange={setCategoryId}>
            <SelectTrigger aria-label="Category" className={filterClass}>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All</SelectItem>
              {/* value ของ Select ต้องเป็นข้อความ จึงแปลง id ด้วย String() */}
              {categories.map((category) => (
                <SelectItem key={category.id} value={String(category.id)}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* overflow-x-auto ให้ตารางเลื่อนแนวนอนได้เมื่อจอแคบ
          relative ให้ข้อความ sr-only ในตารางอยู่ในกรอบนี้ ไม่ดันหน้าจอล้น */}
      <div className="relative mt-6 overflow-x-auto rounded-lg border border-stone-300">
        <table className="w-full min-w-[720px] text-left text-base font-medium">
          <thead className="border-b border-stone-300 text-stone-500">
            <tr>
              <th className="px-6 py-3 font-medium">Article title</th>
              <th className="w-36 px-4 py-3 font-medium">Category</th>
              <th className="w-36 px-4 py-3 font-medium">Status</th>
              {/* หัวคอลัมน์ของปุ่มแก้ไขและลบ ซ่อนไว้แต่โปรแกรมอ่านหน้าจออ่านได้ */}
              <th className="w-28 px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredArticles.map((article) => (
              // even: แถวคู่เป็นสีเทาสลับกับแถวคี่
              <tr key={article.id} className="text-stone-800 even:bg-[#EFEEEB]">
                {/* max-w-0 + truncate ตัดชื่อที่ยาวเกินคอลัมน์ด้วย ... */}
                <td className="max-w-0 truncate px-6 py-5">{article.title}</td>
                {/* หาชื่อหมวดหมู่จาก id ถ้ายังไม่ได้เลือกหรือหมวดหมู่ถูกลบไปแล้ว แสดง "-" */}
                <td className="truncate px-4 py-5">
                  {categories.find((category) => category.id === article.categoryId)?.name ?? '-'}
                </td>
                {/* [Admin Req 4] สถานะ: Published สีเขียว / Draft สีเทา */}
                <td className={`px-4 py-5 ${article.status === 'published' ? 'text-[#12B279]' : 'text-stone-500'}`}>
                  <span className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-current" />
                    {article.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <RowActions
                    name={article.title}
                    editTo={`/admin/articles/${article.id}/edit`}
                    onDelete={() => setDeletingId(article.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredArticles.length === 0 && <p className="py-10 text-center text-stone-500">No articles found</p>}
      </div>

      {/* [Admin Req 6] Dialog ยืนยันก่อนลบบทความ */}
      <DeleteDialog
        itemType="article"
        open={deletingId !== null}
        onClose={() => setDeletingId(null)}
        onConfirm={() => deletingId !== null && onDelete(deletingId)}
      />
    </AdminPage>
  )
}

export default ArticleManagementPage
