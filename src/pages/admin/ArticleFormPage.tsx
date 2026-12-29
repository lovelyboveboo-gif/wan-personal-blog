import { useState } from 'react'
import { Image as ImageIcon, Trash2 } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import FormField from '@/components/FormField'
import AdminPage from '@/components/admin/AdminPage'
import DeleteDialog from '@/components/admin/DeleteDialog'
import ImageUploadButton from '@/components/admin/ImageUploadButton'
import TextareaField from '@/components/admin/TextareaField'
import { primaryButtonClass, secondaryButtonClass } from '@/components/admin/adminStyles'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Article, ArticleFormData, ArticleStatus, Category } from '@/data/mockArticles'
import { showSuccessToast } from '@/lib/showSuccessToast'
import NotFoundPage from '@/pages/NotFoundPage'

// [Admin Req 3, 5] กำหนด Type ของ Prop ที่รับมาจาก App
type ArticleFormPageProps = {
  articles: Article[]
  categories: Category[]
  authorName: string // ชื่อผู้เขียนของบทความใหม่
  onCreate: (data: ArticleFormData, status: ArticleStatus) => void
  onUpdate: (id: number, data: ArticleFormData, status: ArticleStatus) => void
  onDelete: (id: number) => void
}

// [Admin Req 3] จำนวนตัวอักษรสูงสุดของ Introduction ตาม Figma
const INTRODUCTION_MAX_LENGTH = 120

// [Admin Req 3] ค่าเริ่มต้นของฟอร์มเมื่อสร้างบทความใหม่
const emptyForm: ArticleFormData = { image: '', categoryId: null, title: '', introduction: '', content: '' }

// [Admin Req 3] Type ของ error: ชื่อ field เดียวกับฟอร์ม แต่ค่าเป็นข้อความทั้งหมด
type ArticleErrors = Partial<Record<keyof ArticleFormData, string>>

// [Admin Req 3, 5] เลือกบทความจาก URL ก่อนแสดงฟอร์ม
// /admin/articles/create ไม่มี articleId = สร้างใหม่ / /admin/articles/:articleId/edit = แก้ไข
function ArticleFormPage(props: ArticleFormPageProps) {
  const { articleId } = useParams()
  const article = props.articles.find((item) => String(item.id) === articleId)

  // มี id ใน URL แต่ไม่พบบทความ (เช่น ถูกลบไปแล้ว)
  if (articleId && !article) return <NotFoundPage />

  // key เปลี่ยน = React สร้างฟอร์มใหม่ ค่าในฟอร์มจึงตรงกับบทความใน URL เสมอ
  return <ArticleForm key={articleId ?? 'create'} {...props} article={article} />
}

// [Admin Req 3, 5] ฟอร์มบทความ ใช้ร่วมกันทั้งสร้างและแก้ไข (article = undefined คือสร้างใหม่)
function ArticleForm({
  article,
  categories,
  authorName,
  onCreate,
  onUpdate,
  onDelete,
}: ArticleFormPageProps & { article?: Article }) {
  // State เก็บค่าในฟอร์ม ถ้าแก้ไขให้เริ่มจากข้อมูลเดิม
  const [form, setForm] = useState<ArticleFormData>(article ?? emptyForm)
  // State เก็บข้อความ error
  const [errors, setErrors] = useState<ArticleErrors>({})
  // State บอกว่า Dialog ยืนยันการลบเปิดอยู่หรือไม่
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const navigate = useNavigate()

  // อัปเดตเฉพาะ field ที่เปลี่ยน และล้าง error ของ field นั้น
  const updateField = <K extends keyof ArticleFormData>(field: K, value: ArticleFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  // หมวดหมู่ที่เลือกอยู่ (undefined = ยังไม่ได้เลือก หรือหมวดหมู่ถูกลบไปแล้ว)
  const selectedCategory = categories.find((category) => category.id === form.categoryId)

  // [Admin Req 3, 4, 5] บันทึกบทความตามสถานะของปุ่มที่กด
  const handleSave = (status: ArticleStatus) => {
    const newErrors: ArticleErrors = {}

    // Draft ยังเขียนไม่เสร็จได้ จึงบังคับแค่ชื่อบทความ
    if (!form.title.trim()) newErrors.title = 'Please enter the article title'
    // Publish ต้องกรอกครบทุกช่อง
    if (status === 'published') {
      if (!form.image) newErrors.image = 'Please upload a thumbnail image'
      if (!selectedCategory) newErrors.categoryId = 'Please select a category'
      if (!form.introduction.trim()) newErrors.introduction = 'Please enter the introduction'
      if (!form.content.trim()) newErrors.content = 'Please enter the content'
    }

    setErrors(newErrors)
    // ถ้ามี error อย่างน้อย 1 ช่องให้หยุด ไม่บันทึก
    if (Object.keys(newErrors).length > 0) return

    const data: ArticleFormData = {
      image: form.image,
      categoryId: selectedCategory?.id ?? null,
      title: form.title.trim(),
      introduction: form.introduction.trim(),
      content: form.content.trim(),
    }

    if (article) {
      onUpdate(article.id, data, status)
    } else {
      onCreate(data, status)
      // [Admin Req 4] แสดงกล่องแจ้งว่าสร้างสำเร็จ ข้อความต่างกันตามสถานะ
      if (status === 'draft') {
        showSuccessToast('Create article and saved as draft', 'You can publish article later')
      } else {
        showSuccessToast('Create article and published', 'Your article has been successfully published')
      }
    }
    // กลับไปหน้ารายการเพื่อดูผลลัพธ์
    navigate('/admin/articles')
  }

  // [Admin Req 6] ลบบทความแล้วกลับไปหน้ารายการ
  const handleDelete = () => {
    if (!article) return
    onDelete(article.id)
    navigate('/admin/articles')
  }

  return (
    <AdminPage
      // Figma ใช้ชื่อ "Create article" ทั้งหน้าสร้างและหน้าแก้ไข
      title="Create article"
      actions={
        <>
          <button type="button" onClick={() => handleSave('draft')} className={secondaryButtonClass}>
            Save as draft
          </button>
          {/* บทความที่เผยแพร่อยู่แล้วใช้คำว่า Save ตาม Figma นอกนั้นใช้ Save and publish */}
          <button type="button" onClick={() => handleSave('published')} className={primaryButtonClass}>
            {article?.status === 'published' ? 'Save' : 'Save and publish'}
          </button>
        </>
      }
    >
      <div className="flex flex-col gap-7">
        {/* รูป thumbnail และปุ่มอัปโหลด */}
        <div>
          <p className="mb-1 text-base font-medium text-stone-500">Thumbnail image</p>
          {/* [Responsive] Mobile: เรียงแนวตั้ง / จอ lg ขึ้นไป: รูปซ้าย ปุ่มขวาชิดล่าง */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end">
            {form.image ? (
              <img
                src={form.image}
                alt="Thumbnail preview"
                className="aspect-[460/260] w-full max-w-[460px] rounded-lg object-cover"
              />
            ) : (
              <div className="flex aspect-[460/260] w-full max-w-[460px] items-center justify-center rounded-lg border border-dashed border-stone-300 bg-[#EFEEEB] text-stone-400">
                <ImageIcon className="size-8" strokeWidth={1.5} />
              </div>
            )}
            <ImageUploadButton
              label="Upload thumbnail image"
              error={errors.image}
              onUpload={(image) => updateField('image', image)}
              onError={(message) => setErrors((prev) => ({ ...prev, image: message }))}
            />
          </div>
        </div>

        {/* หมวดหมู่ */}
        <div className="flex w-full max-w-[480px] flex-col gap-1">
          <label htmlFor="category" className="text-base font-medium text-stone-500">
            Category
          </label>
          <Select
            value={selectedCategory ? String(selectedCategory.id) : ''}
            onValueChange={(value) => updateField('categoryId', Number(value))}
          >
            <SelectTrigger
              id="category"
              aria-invalid={Boolean(errors.categoryId)}
              className="w-full border-stone-300 bg-white px-4 text-base text-stone-800 data-[size=default]:h-12"
            >
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={String(category.id)}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.categoryId && (
            <p role="alert" className="text-sm text-red-500">
              {errors.categoryId}
            </p>
          )}
        </div>

        {/* ชื่อผู้เขียน แสดงอย่างเดียว แก้ไขไม่ได้ (disabled) ตาม Figma */}
        <div className="w-full max-w-[480px]">
          <FormField
            id="author"
            label="Author name"
            value={article?.author ?? authorName}
            disabled
            className="h-12 border-stone-300 px-4 text-base text-stone-500 md:text-base"
          />
        </div>

        <FormField
          id="title"
          label="Title"
          placeholder="Article title"
          value={form.title}
          onChange={(event) => updateField('title', event.target.value)}
          error={errors.title}
        />
        <TextareaField
          id="introduction"
          label={`Introduction (max ${INTRODUCTION_MAX_LENGTH} letters)`}
          placeholder="Introduction"
          rows={5}
          maxLength={INTRODUCTION_MAX_LENGTH}
          value={form.introduction}
          onChange={(event) => updateField('introduction', event.target.value)}
          error={errors.introduction}
        />
        <TextareaField
          id="content"
          label="Content"
          placeholder="Content"
          rows={22}
          value={form.content}
          onChange={(event) => updateField('content', event.target.value)}
          error={errors.content}
        />

        {/* [Admin Req 6] ปุ่มลบ แสดงเฉพาะตอนแก้ไข */}
        {article && (
          <button
            type="button"
            onClick={() => setIsDeleteOpen(true)}
            className="flex cursor-pointer items-center gap-2 self-start text-base font-medium text-stone-800 underline"
          >
            <Trash2 className="size-5" strokeWidth={1.5} />
            Delete article
          </button>
        )}
      </div>

      <DeleteDialog
        itemType="article"
        open={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </AdminPage>
  )
}

export default ArticleFormPage
