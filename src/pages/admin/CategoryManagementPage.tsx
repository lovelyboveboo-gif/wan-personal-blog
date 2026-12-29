import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import AdminPage from '@/components/admin/AdminPage'
import DeleteDialog from '@/components/admin/DeleteDialog'
import RowActions from '@/components/admin/RowActions'
import SearchInput from '@/components/admin/SearchInput'
import { primaryButtonClass } from '@/components/admin/adminStyles'
import type { Category } from '@/data/mockArticles'

// [Admin Req 7] กำหนด Type ของ Prop ที่รับมาจาก App
type CategoryManagementPageProps = {
  categories: Category[]
  onDelete: (id: number) => void // เรียกเมื่อยืนยันการลบ
}

// [Admin Req 7, 9] หน้ารายการหมวดหมู่: ค้นหาและลบ
function CategoryManagementPage({ categories, onDelete }: CategoryManagementPageProps) {
  // State เก็บคำค้นหา
  const [keyword, setKeyword] = useState('')
  // State เก็บ id ของหมวดหมู่ที่กำลังจะลบ (null = Dialog ปิดอยู่)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  // เก็บเฉพาะหมวดหมู่ที่ชื่อมีคำค้นหา (ไม่สนตัวพิมพ์เล็กใหญ่)
  const searchText = keyword.trim().toLowerCase()
  const filteredCategories = categories.filter((category) => category.name.toLowerCase().includes(searchText))

  return (
    <AdminPage
      title="Category management"
      actions={
        <Link to="/admin/categories/create" className={primaryButtonClass}>
          <Plus className="size-5" />
          Create category
        </Link>
      }
    >
      <SearchInput value={keyword} onChange={setKeyword} />

      <div className="mt-6 overflow-hidden rounded-lg border border-stone-300 text-base font-medium">
        <p className="border-b border-stone-300 px-6 py-3 text-stone-500">Category</p>
        <ul>
          {filteredCategories.map((category) => (
            // even: แถวคู่เป็นสีเทาสลับกับแถวคี่
            <li
              key={category.id}
              className="flex items-center justify-between gap-4 px-6 py-5 text-stone-800 even:bg-[#EFEEEB]"
            >
              <span className="min-w-0 truncate">{category.name}</span>
              <RowActions
                name={category.name}
                editTo={`/admin/categories/${category.id}/edit`}
                onDelete={() => setDeletingId(category.id)}
              />
            </li>
          ))}
        </ul>
        {filteredCategories.length === 0 && <p className="py-10 text-center text-stone-500">No categories found</p>}
      </div>

      {/* [Admin Req 9] Dialog ยืนยันก่อนลบหมวดหมู่ */}
      <DeleteDialog
        itemType="category"
        open={deletingId !== null}
        onClose={() => setDeletingId(null)}
        onConfirm={() => deletingId !== null && onDelete(deletingId)}
      />
    </AdminPage>
  )
}

export default CategoryManagementPage
