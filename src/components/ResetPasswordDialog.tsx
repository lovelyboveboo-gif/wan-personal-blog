// [Member Req 3] Import Icon กากบาท สำหรับปุ่มปิด Dialog
import { X } from 'lucide-react'
// [Member Req 3] Import AlertDialog จาก shadcn/ui
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

// [Member Req 3] กำหนด Type ของ Prop
type ResetPasswordDialogProps = {
  open: boolean // true = แสดง Dialog
  onOpenChange: (open: boolean) => void // ถูกเรียกเมื่อ Dialog เปิดหรือปิด
  onConfirm: () => void // เรียกเมื่อกดปุ่ม Reset
}

// [Member Req 3] Dialog ถามยืนยันก่อนเปลี่ยนรหัสผ่าน
function ResetPasswordDialog({ open, onOpenChange, onConfirm }: ResetPasswordDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="flex flex-col items-center gap-6 bg-white px-6 pt-16 pb-10 text-center data-[size=default]:max-w-[calc(100%-2rem)] data-[size=default]:sm:max-w-[477px]">
        {/* ปุ่มกากบาทมุมขวาบน กดแล้วปิด Dialog โดยไม่เปลี่ยนรหัสผ่าน */}
        <AlertDialogCancel
          variant="ghost"
          size="icon"
          aria-label="Close"
          className="absolute top-4 right-4 cursor-pointer"
        >
          <X className="size-6" />
        </AlertDialogCancel>

        <AlertDialogTitle className="text-2xl font-semibold text-stone-800">Reset password</AlertDialogTitle>
        <AlertDialogDescription className="text-base font-medium text-stone-500">
          Do you want to reset your password?
        </AlertDialogDescription>

        <div className="flex gap-2">
          {/* Cancel: ปิด Dialog / Reset: เรียก onConfirm แล้วปิด Dialog ให้อัตโนมัติ
              เครื่องหมาย ! ท้ายคลาสให้ใช้ค่านี้แทนค่าเดิมของ Button (ปุ่มโค้งมนตาม Figma) */}
          <AlertDialogCancel className="h-12 cursor-pointer rounded-full! border-stone-400 bg-white px-10 text-base! text-stone-800">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="h-12 cursor-pointer rounded-full! bg-stone-800 px-10 text-base! text-white hover:bg-stone-700"
          >
            Reset
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default ResetPasswordDialog
