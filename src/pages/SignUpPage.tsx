// [Auth Req 2] Import useState สำหรับเก็บค่าในฟอร์ม และ Type ของ Event
import { useState, type ChangeEvent, type FormEvent } from 'react'
// [Auth Req 2] Import Icon เครื่องหมายถูก สำหรับหน้าจอสมัครสำเร็จ
import { Check } from 'lucide-react'
// [Auth Req 2] Import Link สำหรับลิงก์ไปหน้า Log in และปุ่ม Continue
import { Link } from 'react-router-dom'
// [Auth Req 3] Import ช่องกรอกที่แสดง error message ใต้ input ได้
import FormField from '@/components/FormField'
// [Auth] Import Type ของผู้ใช้
import type { User } from '@/data/mockUsers'

// [Auth] กำหนด Type ของ Prop ที่รับมาจาก App
type SignUpPageProps = {
  users: User[] // ผู้ใช้ทั้งหมดที่มีอยู่ ใช้ตรวจข้อมูลซ้ำ
  onSignUp: (user: User) => void // เรียกเมื่อสมัครสำเร็จ เพื่อเพิ่มผู้ใช้ใหม่
}

// [Auth Req 3] Type ของ error: ใช้ชื่อช่องเดียวกับ User แต่ Partial ทำให้ไม่ต้องมีครบทุกช่อง
type FormErrors = Partial<User>

// [Auth Req 3] ตรวจข้อมูลทุกช่อง แล้วคืนค่า Object ของข้อความ error (ถ้าถูกต้องทั้งหมดจะได้ Object ว่าง)
function validate(form: User, users: User[]) {
  const errors: FormErrors = {}

  if (!form.name) {
    errors.name = 'Please enter your name'
  }

  // some() คืนค่า true ถ้ามีผู้ใช้อย่างน้อย 1 คนที่ตรงเงื่อนไข / toLowerCase() ทำให้ไม่สนตัวพิมพ์เล็กใหญ่
  if (!form.username) {
    errors.username = 'Please enter your username'
  } else if (users.some((user) => user.username.toLowerCase() === form.username.toLowerCase())) {
    errors.username = 'Username is already taken'
  }

  // Regular Expression ตรวจรูปแบบ email: ข้อความ@ข้อความ.ข้อความ และไม่มีช่องว่าง
  if (!form.email) {
    errors.email = 'Please enter your email'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Email must be a valid email'
  } else if (users.some((user) => user.email.toLowerCase() === form.email.toLowerCase())) {
    errors.email = 'Email is already taken, please try another email'
  }

  if (!form.password) {
    errors.password = 'Please enter your password'
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return errors
}

// [Auth Req 2] หน้า Sign up
function SignUpPage({ users, onSignUp }: SignUpPageProps) {
  // State เก็บค่าทุกช่องในฟอร์มเป็น Object เดียว
  const [form, setForm] = useState<User>({ name: '', username: '', email: '', password: '' })
  // State เก็บข้อความ error ของแต่ละช่อง
  const [errors, setErrors] = useState<FormErrors>({})
  // State บอกว่าสมัครสำเร็จแล้วหรือยัง
  const [isSuccess, setIsSuccess] = useState(false)

  // ทำงานทุกครั้งที่พิมพ์ ใช้ฟังก์ชันเดียวกับทุกช่อง โดยดูจาก name ของ input
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    // Spread (...) คัดลอกค่าเดิม แล้ว [name] (Computed Property) แก้เฉพาะช่องที่กำลังพิมพ์
    setForm((prev) => ({ ...prev, [name]: value }))
    // ล้าง error ของช่องที่กำลังแก้ไข
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  // ทำงานเมื่อกดปุ่ม Sign up หรือกด Enter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // ป้องกันไม่ให้ Browser โหลดหน้าใหม่ตอน Submit
    event.preventDefault()

    // trim() ตัดช่องว่างหัวท้ายออกก่อนตรวจ (ไม่ตัดใน password เพราะช่องว่างเป็นส่วนหนึ่งของรหัสได้)
    const newUser: User = {
      name: form.name.trim(),
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
    }

    const newErrors = validate(newUser, users)
    setErrors(newErrors)
    // Object.keys() ได้ Array ชื่อช่องที่มี error ถ้ามีอย่างน้อย 1 ช่องให้หยุด ไม่สมัครต่อ
    if (Object.keys(newErrors).length > 0) return

    // ข้อมูลถูกต้อง: ส่งผู้ใช้ใหม่ให้ App เก็บ แล้วเปลี่ยนเป็นหน้าจอสมัครสำเร็จ
    onSignUp(newUser)
    setIsSuccess(true)
  }

  // [Auth Req 2] Success State: สมัครสำเร็จแล้วแสดงหน้าจอนี้แทนฟอร์ม (Early Return)
  if (isSuccess) {
    return (
      <section className="flex flex-1 flex-col items-center justify-center px-4 py-10 md:py-16">
        <div className="flex w-full max-w-[798px] flex-col items-center gap-8 rounded-2xl bg-[#EFEEEB] px-4 py-16 text-center">
          <div className="flex size-20 items-center justify-center rounded-full bg-green-500 text-white">
            <Check className="size-10" />
          </div>
          <h1 className="text-2xl font-semibold text-stone-800">Registration success</h1>
          {/* [Auth Req 2] ปุ่ม Continue ไปหน้าถัดไป คือหน้า Log in */}
          <Link
            to="/login"
            className="rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
          >
            Continue
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="flex flex-1 flex-col items-center justify-center px-4 py-10 md:py-16">
      {/* [Responsive] Mobile: เต็มความกว้าง px-4 / จอ md ขึ้นไป: กว้างสุด 798px และ md:px-32 */}
      <div className="w-full max-w-[798px] rounded-2xl bg-[#EFEEEB] px-4 py-10 md:px-32 md:py-14">
        <h1 className="text-center text-4xl font-semibold text-stone-800">Sign up</h1>

        {/* noValidate ปิดข้อความเตือนของ Browser เพื่อใช้ error message ของเราเอง */}
        <form noValidate onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          {/* Controlled Input: value มาจาก State และ onChange อัปเดต State */}
          <FormField
            id="name"
            name="name"
            label="Name"
            placeholder="Full name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <FormField
            id="username"
            name="username"
            label="Username"
            placeholder="Username"
            autoComplete="username"
            value={form.username}
            onChange={handleChange}
            error={errors.username}
          />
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
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          {/* type="submit" กดแล้วเรียก onSubmit ของ form */}
          <button
            type="submit"
            className="mt-2 cursor-pointer self-center rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
          >
            Sign up
          </button>
        </form>

        {/* ลิงก์ไปหน้า Log in สำหรับคนที่มีบัญชีแล้ว */}
        <p className="mt-6 text-center text-base font-medium text-stone-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-stone-800 underline">
            Log in
          </Link>
        </p>
      </div>
    </section>
  )
}

export default SignUpPage
