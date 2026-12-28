// [Member Req 2, 3] Import Icon กากบาท และ toast ของ Sonner
import { X } from 'lucide-react'
import { toast } from 'sonner'

// [Member Req 2, 3] แสดงกล่องแจ้งเตือนสีเขียวมุมขวาล่างตาม Figma ใช้ร่วมกันทั้งหน้า Profile และ Reset password
export function showSuccessToast(title: string, description: string) {
  toast.custom(
    (id) => (
      // [Responsive] Mobile: เต็มความกว้าง / จอ md ขึ้นไป: กว้าง 700px
      <div
        role="status"
        className="flex w-full items-start justify-between gap-4 rounded-lg bg-[#4FAF7F] p-4 font-sans text-white sm:w-[356px] md:w-[700px]"
      >
        <div>
          <p className="text-base font-semibold md:text-xl">{title}</p>
          <p className="mt-1 text-sm">{description}</p>
        </div>
        {/* ปุ่มกากบาท กดแล้วปิดกล่องแจ้งเตือน */}
        <button type="button" aria-label="Close" onClick={() => toast.dismiss(id)} className="cursor-pointer">
          <X className="size-5" />
        </button>
      </div>
    ),
    // ใช้ id เดิมทุกครั้งเพื่อไม่ให้กล่องซ้อนกันเมื่อกดบันทึกหลายรอบ
    { id: 'member-success' },
  )
}
