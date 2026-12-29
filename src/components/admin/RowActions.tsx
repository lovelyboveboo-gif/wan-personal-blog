import { Pencil, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

// [Admin Req 5, 6, 9] กำหนด Type ของ Prop
type RowActionsProps = {
  name: string // ชื่อรายการ ใช้บอกโปรแกรมอ่านหน้าจอว่าปุ่มนี้ของรายการไหน
  editTo: string // URL ของหน้าแก้ไข
  onDelete: () => void // เรียกเมื่อกดถังขยะ เพื่อเปิด Dialog ยืนยัน
}

// [Admin Req 5, 6, 9] ปุ่มดินสอ (แก้ไข) และถังขยะ (ลบ) ท้ายแถว ใช้ร่วมกันทั้งตารางบทความและหมวดหมู่
function RowActions({ name, editTo, onDelete }: RowActionsProps) {
  return (
    <div className="flex justify-end gap-5 text-stone-500">
      <Link to={editTo} aria-label={`Edit ${name}`} className="hover:text-stone-800">
        <Pencil className="size-5" strokeWidth={1.5} />
      </Link>
      <button
        type="button"
        aria-label={`Delete ${name}`}
        onClick={onDelete}
        className="cursor-pointer hover:text-stone-800"
      >
        <Trash2 className="size-5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

export default RowActions
