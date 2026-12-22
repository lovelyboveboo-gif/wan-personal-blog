// [View Post Req 2] Import useState สำหรับเก็บสถานะเปิด/ปิดของ Dialog
import { useState } from 'react'
// [View Post Req 2] Import Icon ของปุ่มไลก์ คัดลอกลิงก์ และแชร์ จาก lucide-react
// [Req 1 Copy] เพิ่ม Icon X สำหรับปุ่มปิด Sonner
import { Copy, Facebook, Linkedin, SmilePlus, Twitter, X } from 'lucide-react'
// [Req 1 Copy] Import toast สำหรับสั่งให้ Sonner แสดงขึ้นมา
import { toast } from 'sonner'
// [View Post Req 2] Import Textarea จาก shadcn/ui สำหรับช่องแสดงความคิดเห็น
import { Textarea } from '@/components/ui/textarea'
// [View Post Req 2] Import Dialog แจ้งให้ Login
import LoginAlertDialog from '@/components/LoginAlertDialog'

// [View Post Req 2] กำหนด Type ของ Prop
type PostInteractionsProps = {
  likes: number // จำนวนไลก์ของบทความจาก API
}

// [View Post Req 2] ส่วนไลก์ คัดลอกลิงก์ แชร์ และแสดงความคิดเห็น ใต้เนื้อหาบทความ
function PostInteractions({ likes }: PostInteractionsProps) {
  // State บอกว่า Dialog แจ้ง Login เปิดอยู่หรือไม่ ค่าเริ่มต้นคือปิด
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // โจทย์ให้ถือว่าผู้ใช้ทุกคนยังไม่ได้ Login การไลก์และคอมเมนต์จึงเปิด Dialog เสมอ
  const requireLogin = () => setIsDialogOpen(true)

  // URL ของหน้าปัจจุบัน / encodeURIComponent แปลงอักขระพิเศษให้ใส่ใน Query Parameter ได้
  const postUrl = window.location.href
  const encodedUrl = encodeURIComponent(postUrl)

  // Array ของช่องทางแชร์ สำหรับวนลูปสร้างลิงก์ด้วย map()
  // [Req 1 Share] เปลี่ยน URL ของ Facebook และ Twitter ให้ตรงกับที่โจทย์กำหนด
  const shareLinks = [
    { name: 'Facebook', Icon: Facebook, href: `https://www.facebook.com/share.php?u=${encodedUrl}` },
    { name: 'LinkedIn', Icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: 'Twitter', Icon: Twitter, href: `https://www.twitter.com/share?&url=${encodedUrl}` },
  ]

  // คัดลอก URL ของบทความลง Clipboard ด้วย Clipboard API ของ Browser
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(postUrl)
      // [Req 1 Copy] คัดลอกสำเร็จแล้วแสดง Sonner / toast.custom() ใช้ JSX ออกแบบหน้าตาเองได้ และส่ง id มาให้ใช้ตอนปิด
      toast.custom((id) => (
        <div className="flex w-full items-start justify-between gap-2 rounded-lg bg-[#5DC269] p-4 font-sans text-white sm:w-[356px]">
          <div>
            <p className="text-base font-bold">Copied!</p>
            <p className="mt-1 text-xs">This article has been copied to your clipboard.</p>
          </div>
          {/* [Req 1 Copy] ปุ่มกากบาท กดแล้วปิด Sonner อันนี้ด้วย toast.dismiss(id) */}
          <button type="button" aria-label="Close" onClick={() => toast.dismiss(id)} className="cursor-pointer">
            <X className="size-5" />
          </button>
        </div>
      ))
    } catch (error) {
      console.error('Error copying link:', error)
    }
  }

  return (
    <div className="mt-10">
      {/* แถบไลก์และแชร์
          [Responsive] Mobile: เรียงแนวตั้ง / จอ md ขึ้นไป: ไลก์ซ้าย แชร์ขวา */}
      <div className="flex flex-col gap-4 rounded-2xl bg-[#EFEEEB] p-4 md:flex-row md:justify-between">
        {/* ปุ่มไลก์: ยังไม่ได้ Login จึงเปิด Dialog แทนการเพิ่มจำนวนไลก์ */}
        <button
          type="button"
          aria-label={`Like (${likes})`}
          onClick={requireLogin}
          className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-800 bg-white px-10 text-base font-medium text-stone-800 hover:bg-stone-100"
        >
          <SmilePlus className="size-5" />
          {likes}
        </button>

        <div className="flex gap-2">
          {/* ปุ่มคัดลอกลิงก์บทความ */}
          <button
            type="button"
            onClick={handleCopy}
            className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-stone-800 bg-white px-6 text-base font-medium text-stone-800 hover:bg-stone-100 md:px-10"
          >
            <Copy className="size-5" />
            Copy
          </button>
          {/* ลิงก์แชร์แต่ละช่องทาง เปิดใน Tab ใหม่ (target="_blank") */}
          {shareLinks.map(({ name, Icon, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${name}`}
              className="flex size-12 shrink-0 items-center justify-center rounded-full border border-stone-800 bg-white text-stone-800 hover:bg-stone-100"
            >
              <Icon className="size-5" />
            </a>
          ))}
        </div>
      </div>

      {/* ส่วนแสดงความคิดเห็น */}
      <h2 className="mt-10 mb-4 text-lg font-semibold text-stone-800">Comment</h2>
      {/* readOnly ทำให้พิมพ์ไม่ได้ และเมื่อคลิกจะเปิด Dialog แจ้งให้ Login */}
      <Textarea
        readOnly
        aria-label="Comment"
        placeholder="What are your thoughts?"
        onClick={requireLogin}
        className="min-h-28 resize-none border-stone-400 bg-white px-4 py-3 text-base md:text-base"
      />
      <div className="mt-3 flex justify-end">
        {/* ปุ่ม Send: ยังไม่ได้ Login จึงเปิด Dialog แทนการส่งความคิดเห็น */}
        <button
          type="button"
          onClick={requireLogin}
          className="cursor-pointer rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
        >
          Send
        </button>
      </div>

      {/* Dialog แจ้งให้ Login ใช้ร่วมกันทั้งปุ่มไลก์ ช่องคอมเมนต์ และปุ่ม Send */}
      <LoginAlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  )
}

export default PostInteractions
