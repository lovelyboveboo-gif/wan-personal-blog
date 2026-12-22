// [View Post Req 2] Import Icon กากบาท สำหรับปุ่มปิด Dialog
import { X } from 'lucide-react'
// [View Post Req 2] Import AlertDialog จาก shadcn/ui
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

// [View Post Req 2] กำหนด Type ของ Prop
type LoginAlertDialogProps = {
  open: boolean // true = แสดง Dialog
  onOpenChange: (open: boolean) => void // ถูกเรียกเมื่อ Dialog เปิดหรือปิด
}

// [View Post Req 2] Dialog แจ้งให้ผู้ใช้ที่ยังไม่ได้ Login สร้างบัญชีหรือ Login ก่อน
function LoginAlertDialog({ open, onOpenChange }: LoginAlertDialogProps) {
  return (
    // ควบคุมการเปิด/ปิดด้วย State ของ Component แม่ ผ่าน Prop open และ onOpenChange
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="flex flex-col items-center gap-6 bg-white px-6 pt-16 pb-10 text-center data-[size=default]:max-w-[calc(100%-2rem)] data-[size=default]:sm:max-w-lg">
        {/* ปุ่มกากบาทมุมขวาบน กดแล้วปิด Dialog */}
        <AlertDialogCancel
          variant="ghost"
          size="icon"
          aria-label="Close"
          className="absolute top-4 right-4"
        >
          <X className="size-6" />
        </AlertDialogCancel>

        <AlertDialogTitle className="max-w-sm text-3xl font-semibold text-stone-800">
          Create an account to continue
        </AlertDialogTitle>

        {/* ปุ่ม Create account (มีเฉพาะ UI เพราะโจทย์ยังไม่ให้ทำระบบเข้าสู่ระบบ) */}
        <button
          type="button"
          className="cursor-pointer rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
        >
          Create account
        </button>

        <AlertDialogDescription className="text-base font-medium text-stone-500">
          Already have an account?{' '}
          {/* ปุ่ม Log in (มีเฉพาะ UI เช่นกัน) */}
          <button type="button" className="cursor-pointer font-semibold text-stone-800 underline">
            Log in
          </button>
        </AlertDialogDescription>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default LoginAlertDialog
