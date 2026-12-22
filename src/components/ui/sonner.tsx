// [Req 1 Copy] Import Toaster ของ Sonner (ตั้งชื่อใหม่เป็น Sonner ด้วย as เพื่อไม่ให้ชนกับ Component ของเรา)
import { Toaster as Sonner, type ToasterProps } from "sonner"

// [Req 1 Copy] Toaster คือจุดที่ Toast จะแสดงขึ้นมา รับ Prop แล้วส่งต่อให้ Sonner ด้วย Spread Operator (...)
function Toaster(props: ToasterProps) {
  return <Sonner theme="light" {...props} />
}

export { Toaster }
