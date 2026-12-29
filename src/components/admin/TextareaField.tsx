import type { ComponentProps } from 'react'
import { Textarea } from '@/components/ui/textarea'

// [Admin Req 3, 10] Type ของ Prop: ใช้ Prop ของ Textarea ได้ทุกตัว (&) และเพิ่ม id, label, error
type TextareaFieldProps = ComponentProps<typeof Textarea> & {
  id: string // ใช้จับคู่ label กับ textarea
  label: string // ชื่อช่องกรอก
  error?: string // ข้อความแจ้งเตือน (? = ไม่ส่งมาก็ได้)
}

// [Admin Req 3, 10] ช่องกรอกหลายบรรทัด: label + textarea + error message (แบบเดียวกับ FormField)
// field-sizing-fixed ให้ความสูงเป็นไปตาม rows และเลื่อนข้างในเมื่อข้อความยาว
function TextareaField({ id, label, error, ...props }: TextareaFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-base font-medium text-stone-500">
        {label}
      </label>
      <Textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field-sizing-fixed border-stone-300 bg-white px-4 py-3 text-base text-stone-800 md:text-base"
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

export default TextareaField
