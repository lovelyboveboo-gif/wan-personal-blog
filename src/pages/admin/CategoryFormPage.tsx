import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import FormField from '@/components/FormField'
import AdminPage from '@/components/admin/AdminPage'
import { primaryButtonClass } from '@/components/admin/adminStyles'
import type { Category } from '@/data/mockArticles'
import { showSuccessToast } from '@/lib/showSuccessToast'
import NotFoundPage from '@/pages/NotFoundPage'

// [Admin Req 8, 9] กำหนด Type ของ Prop ที่รับมาจาก App
type CategoryFormPageProps = {
  categories: Category[]
  onCreate: (name: string) => void
  onUpdate: (id: number, name: string) => void
}

// [Admin Req 8] id ของฟอร์ม ใช้เชื่อมปุ่ม Save ที่อยู่ส่วนหัวกับฟอร์มในเนื้อหา
const FORM_ID = 'category-form'

// [Admin Req 8, 9] เลือกหมวดหมู่จาก URL ก่อนแสดงฟอร์ม
// /admin/categories/create ไม่มี categoryId = สร้างใหม่ / /admin/categories/:categoryId/edit = แก้ไข
function CategoryFormPage(props: CategoryFormPageProps) {
  const { categoryId } = useParams()
  const category = props.categories.find((item) => String(item.id) === categoryId)

  // มี id ใน URL แต่ไม่พบหมวดหมู่ (เช่น ถูกลบไปแล้ว)
  if (categoryId && !category) return <NotFoundPage />

  // key เปลี่ยน = React สร้างฟอร์มใหม่ ค่าในฟอร์มจึงตรงกับหมวดหมู่ใน URL เสมอ
  return <CategoryForm key={categoryId ?? 'create'} {...props} category={category} />
}

// [Admin Req 8, 9] ฟอร์มหมวดหมู่ ใช้ร่วมกันทั้งสร้างและแก้ไข (category = undefined คือสร้างใหม่)
function CategoryForm({
  category,
  categories,
  onCreate,
  onUpdate,
}: CategoryFormPageProps & { category?: Category }) {
  const [name, setName] = useState(category?.name ?? '')
  const [error, setError] = useState<string>()
  const navigate = useNavigate()

  // ทำงานเมื่อกดปุ่ม Save หรือกด Enter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // ป้องกันไม่ให้ Browser โหลดหน้าใหม่ตอน Submit
    event.preventDefault()

    const newName = name.trim()
    if (!newName) {
      setError('Please enter the category name')
      return
    }
    // ตรวจชื่อซ้ำกับหมวดหมู่อื่น (ไม่นับตัวเอง)
    if (categories.some((item) => item.id !== category?.id && item.name.toLowerCase() === newName.toLowerCase())) {
      setError('Category name already exists')
      return
    }

    if (category) {
      onUpdate(category.id, newName)
    } else {
      onCreate(newName)
      // [Admin Req 8] แสดงกล่องแจ้งว่าสร้างสำเร็จ
      showSuccessToast('Create category', 'Category has been successfully created')
    }
    // กลับไปหน้ารายการเพื่อดูผลลัพธ์
    navigate('/admin/categories')
  }

  return (
    <AdminPage
      // Figma ใช้ชื่อ "Create category" ทั้งหน้าสร้างและหน้าแก้ไข
      title="Create category"
      actions={
        // form={FORM_ID} ทำให้ปุ่มที่อยู่นอก <form> Submit ฟอร์มนั้นได้
        <button type="submit" form={FORM_ID} className={primaryButtonClass}>
          Save
        </button>
      }
    >
      <form id={FORM_ID} noValidate onSubmit={handleSubmit} className="max-w-[480px]">
        <FormField
          id="category-name"
          label="Category name"
          placeholder="Category name"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setError(undefined)
          }}
          error={error}
        />
      </form>
    </AdminPage>
  )
}

export default CategoryFormPage
