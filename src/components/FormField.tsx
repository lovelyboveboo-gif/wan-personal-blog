// [Auth] Import ComponentProps สำหรับดึง Type ของ Prop ทั้งหมดของ Input มาใช้
import type { ComponentProps } from 'react'
// [Auth] Import Input จาก shadcn/ui
import { Input } from '@/components/ui/input'

// [Auth] Type ของ Prop: ใช้ Prop ของ Input ได้ทุกตัว (&) และเพิ่ม id, label, error
type FormFieldProps = ComponentProps<typeof Input> & {
  id: string // ใช้จับคู่ label กับ input
  label: string // ชื่อช่องกรอก
  error?: string // ข้อความแจ้งเตือน (? = ไม่ส่งมาก็ได้)
  invalid?: boolean // [Login Error] true = ขอบและตัวอักษรเป็นสีแดง โดยไม่มีข้อความใต้ input
}

// [Auth Req 3, 4] ช่องกรอก 1 ช่อง: label + input + error message ใต้ input ใช้ร่วมกันทั้งหน้า Sign up และ Log in
// ...props คือ Rest Parameter เก็บ Prop ที่เหลือ (เช่น value, onChange) เพื่อส่งต่อให้ Input
// [Login Error] invalid = false คือค่าเริ่มต้น (Default Value) เมื่อไม่ได้ส่ง Prop นี้มา
function FormField({ id, label, error, invalid = false, ...props }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      {/* htmlFor ตรงกับ id ของ input ทำให้กดที่ label แล้ว focus ช่องกรอกได้ */}
      {/* [Member Req 2] ช่องที่แก้ไขไม่ได้ (disabled) ใช้ label สีจางลงตาม Figma */}
      <label htmlFor={id} className={`text-base font-medium ${props.disabled ? 'text-stone-400' : 'text-stone-500'}`}>
        {label}
      </label>
      {/* aria-invalid = true เมื่อมี error ทำให้ Input ของ shadcn/ui เปลี่ยนเป็นขอบแดง
          aria-describedby เชื่อม input กับข้อความ error ให้โปรแกรมอ่านหน้าจออ่านได้
          [Login Error] ถ้า invalid เป็น true ใช้ขอบและตัวอักษรสีแดงตาม Figma และเอาเงารอบขอบออก (ring-0)
          [Member Req 2] disabled: ไม่มีขอบและพื้นหลัง */}
      <Input
        id={id}
        aria-invalid={invalid || Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-12 bg-white px-4 text-base disabled:border-transparent disabled:bg-transparent md:text-base ${invalid ? 'border-[#EB5164] text-[#EB5164] aria-invalid:border-[#EB5164] aria-invalid:ring-0' : 'border-stone-300 text-stone-800'}`}
        {...props}
      />
      {/* Conditional Rendering (&&): แสดงข้อความเฉพาะเมื่อมี error */}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
