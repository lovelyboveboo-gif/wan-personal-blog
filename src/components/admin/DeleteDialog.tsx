import { X } from 'lucide-react'
// [Admin Req 6, 9] Import AlertDialog จาก shadcn/ui
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

// [Admin Req 6, 9] กำหนด Type ของ Prop
type DeleteDialogProps = {
  itemType: 'article' | 'category' // สิ่งที่จะลบ ใช้สร้างข้อความใน Dialog
  open: boolean // true = แสดง Dialog
  onClose: () => void // เรียกเมื่อ Dialog ปิด
  onConfirm: () => void // เรียกเมื่อกดปุ่ม Delete
}

// [Admin Req 6, 9] Dialog ถามยืนยันก่อนลบ ใช้ร่วมกันทั้งบทความและหมวดหมู่
function DeleteDialog({ itemType, open, onClose, onConfirm }: DeleteDialogProps) {
  return (
    // onOpenChange ส่ง false มาเมื่อ Dialog กำลังจะปิด (กด Cancel, กากบาท หรือ Esc)
    <AlertDialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <AlertDialogContent className="flex flex-col items-center gap-6 bg-white px-6 pt-16 pb-10 text-center data-[size=default]:max-w-[calc(100%-2rem)] data-[size=default]:sm:max-w-[477px]">
        {/* ปุ่มกากบาทมุมขวาบน กดแล้วปิด Dialog โดยไม่ลบ */}
        <AlertDialogCancel
          variant="ghost"
          size="icon"
          aria-label="Close"
          className="absolute top-4 right-4 cursor-pointer"
        >
          <X className="size-6" />
        </AlertDialogCancel>

        <AlertDialogTitle className="text-2xl font-semibold text-stone-800">Delete {itemType}</AlertDialogTitle>
        <AlertDialogDescription className="text-base font-medium text-stone-500">
          Do you want to delete this {itemType}?
        </AlertDialogDescription>

        <div className="flex gap-2">
          {/* Cancel: ปิด Dialog / Delete: เรียก onConfirm แล้วปิด Dialog ให้อัตโนมัติ */}
          <AlertDialogCancel className="h-12 cursor-pointer rounded-full! border-stone-400 bg-white px-10 text-base! text-stone-800">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="h-12 cursor-pointer rounded-full! bg-stone-800 px-10 text-base! text-white hover:bg-stone-700"
          >
            Delete
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default DeleteDialog
