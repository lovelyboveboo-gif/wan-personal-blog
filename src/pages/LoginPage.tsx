// [Auth Req 4] Import useState สำหรับเก็บค่าในฟอร์ม และ Type ของ Event
import { useState, type ChangeEvent, type FormEvent } from 'react'
// [Auth Req 4] Import Link สำหรับลิงก์ และ useNavigate สำหรับเปลี่ยนหน้าด้วยโค้ด
import { Link, useNavigate } from 'react-router-dom'
// [Auth Req 4] Import ช่องกรอกที่แสดง error message ใต้ input ได้
import FormField from '@/components/FormField'
// [Auth] Import Type ของผู้ใช้
import type { User } from '@/data/mockUsers'

// [Auth] กำหนด Type ของ Prop ที่รับมาจาก App
type LoginPageProps = {
  users: User[] // ผู้ใช้ทั้งหมด ใช้ตรวจ email และ password
}

// [Auth Req 4] Pick เลือกเฉพาะ email และ password จาก Type User
type LoginForm = Pick<User, 'email' | 'password'>

// [Auth Req 4] หน้า Log in
function LoginPage({ users }: LoginPageProps) {
  // State เก็บค่าในฟอร์ม
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' })
  // State เก็บข้อความ error ของแต่ละช่อง
  const [errors, setErrors] = useState<Partial<LoginForm>>({})
  // ฟังก์ชันสำหรับพาผู้ใช้ไปหน้าอื่น
  const navigate = useNavigate()

  // ทำงานทุกครั้งที่พิมพ์: อัปเดตค่าและล้าง error ของช่องนั้น
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  // ทำงานเมื่อกดปุ่ม Log in หรือกด Enter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // ป้องกันไม่ให้ Browser โหลดหน้าใหม่ตอน Submit
    event.preventDefault()

    const email = form.email.trim().toLowerCase()
    const newErrors: Partial<LoginForm> = {}
    // find() หาผู้ใช้คนแรกที่ email ตรงกัน ถ้าไม่พบจะได้ undefined
    const user = users.find((item) => item.email.toLowerCase() === email)

    // ตรวจ email: ไม่ได้กรอก หรือไม่พบบัญชี
    if (!email) {
      newErrors.email = 'Please enter your email'
    } else if (!user) {
      newErrors.email = 'No account found with this email'
    }

    // ตรวจ password: ไม่ได้กรอก หรือพบบัญชีแต่รหัสผ่านไม่ตรง
    if (!form.password) {
      newErrors.password = 'Please enter your password'
    } else if (user && user.password !== form.password) {
      newErrors.password = 'Incorrect password, please try again'
    }

    setErrors(newErrors)
    // ถ้ามี error อย่างน้อย 1 ช่องให้หยุด
    if (Object.keys(newErrors).length > 0) return

    // [Auth Req 4] Log in สำเร็จ พาไปหน้า Landing Page
    navigate('/')
  }

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-10 md:py-16">
      {/* [Responsive] Mobile: เต็มความกว้าง px-4 / จอ md ขึ้นไป: กว้างสุด 798px และ md:px-32 */}
      <div className="w-full max-w-[798px] rounded-2xl bg-[#EFEEEB] px-4 py-10 md:px-32 md:py-14">
        <h1 className="text-center text-4xl font-semibold text-stone-800">Log in</h1>

        {/* noValidate ปิดข้อความเตือนของ Browser เพื่อใช้ error message ของเราเอง */}
        <form noValidate onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          {/* Controlled Input: value มาจาก State และ onChange อัปเดต State */}
          <FormField
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="Email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <FormField
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="Password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          {/* type="submit" กดแล้วเรียก onSubmit ของ form */}
          <button
            type="submit"
            className="mt-2 cursor-pointer self-center rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
          >
            Log in
          </button>
        </form>

        {/* ลิงก์ไปหน้า Sign up สำหรับคนที่ยังไม่มีบัญชี */}
        <p className="mt-6 text-center text-base font-medium text-stone-500">
          Don't have any account?{' '}
          <Link to="/signup" className="font-semibold text-stone-800 underline">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  )
}

export default LoginPage
