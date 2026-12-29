// [Auth Req 4] Import useState สำหรับเก็บค่าในฟอร์ม และ Type ของ Event
import { useState, type ChangeEvent, type FormEvent } from 'react'
// [Auth Req 4] Import Link สำหรับลิงก์ และ useNavigate สำหรับเปลี่ยนหน้าด้วยโค้ด
import { Link, useNavigate } from 'react-router-dom'
// [Login Error] Import Icon กากบาท สำหรับปุ่มปิดกล่องแจ้งเตือน
import { X } from 'lucide-react'
// [Login Error] Import toast สำหรับสั่งให้ Sonner แสดงกล่องแจ้งเตือน
import { toast } from 'sonner'
// [Auth Req 4] Import ช่องกรอกที่แสดง error message ใต้ input ได้
import FormField from '@/components/FormField'
// [Auth] Import Type ของผู้ใช้
import type { User } from '@/data/mockUsers'

// [Auth] กำหนด Type ของ Prop ที่รับมาจาก App
type LoginPageProps = {
  users: User[] // ผู้ใช้ทั้งหมด ใช้ตรวจ email และ password
  onLogin: (email: string) => void // [Member Req 4] เรียกเมื่อ Log in สำเร็จ เพื่อบอก App ว่าใครเข้าสู่ระบบ
  isAdmin?: boolean // [Admin] true = แสดงเป็นหน้า Log in ของ Admin panel
}

// [Auth Req 4] Pick เลือกเฉพาะ email และ password จาก Type User
type LoginForm = Pick<User, 'email' | 'password'>

// [Login Error] id ของกล่องแจ้งเตือน ใช้ id เดิมทุกครั้งเพื่อไม่ให้กล่องซ้อนกันเมื่อกดผิดหลายรอบ
const LOGIN_ERROR_TOAST_ID = 'login-error'

// [Login Error] แสดงกล่องแจ้งเตือนสีแดงมุมขวาล่างตาม Figma
function showLoginErrorToast() {
  // toast.custom() ใช้ JSX ออกแบบหน้าตาเองได้ และส่ง id มาให้ใช้ตอนปิด
  toast.custom(
    (id) => (
      // [Responsive] Mobile: เต็มความกว้าง / จอ md ขึ้นไป: กว้าง 700px
      <div
        role="alert"
        className="flex w-full items-start justify-between gap-4 rounded-lg bg-[#EB5164] p-4 font-sans text-white sm:w-[356px] md:w-[700px]"
      >
        <div>
          <p className="text-base font-semibold md:text-xl">
            Your password is incorrect or this email doesn&apos;t exist
          </p>
          <p className="mt-1 text-sm">Please try another password or email</p>
        </div>
        {/* ปุ่มกากบาท กดแล้วปิดกล่องแจ้งเตือน */}
        <button type="button" aria-label="Close" onClick={() => toast.dismiss(id)} className="cursor-pointer">
          <X className="size-5" />
        </button>
      </div>
    ),
    { id: LOGIN_ERROR_TOAST_ID },
  )
}

// [Auth Req 4] หน้า Log in
// [Admin] ใช้ร่วมกับหน้า Log in ของ Admin เพราะฟอร์มและการตรวจข้อมูลเหมือนกัน ต่างกันแค่หัวข้อและหน้าปลายทาง
function LoginPage({ users, onLogin, isAdmin = false }: LoginPageProps) {
  // State เก็บค่าในฟอร์ม
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' })
  // State เก็บข้อความ error ของแต่ละช่อง
  const [errors, setErrors] = useState<Partial<LoginForm>>({})
  // [Login Error] State บอกว่า email หรือ password ผิด ใช้เปลี่ยนช่องกรอกทั้ง 2 ช่องเป็นสีแดง
  const [isLoginFailed, setIsLoginFailed] = useState(false)
  // ฟังก์ชันสำหรับพาผู้ใช้ไปหน้าอื่น
  const navigate = useNavigate()

  // ทำงานทุกครั้งที่พิมพ์: อัปเดตค่าและล้าง error ของช่องนั้น
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    // [Login Error] เริ่มพิมพ์แก้ไขแล้ว ให้ทั้ง 2 ช่องกลับเป็นสีปกติ
    setIsLoginFailed(false)
  }

  // ทำงานเมื่อกดปุ่ม Log in หรือกด Enter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // ป้องกันไม่ให้ Browser โหลดหน้าใหม่ตอน Submit
    event.preventDefault()

    const email = form.email.trim().toLowerCase()
    const newErrors: Partial<LoginForm> = {}
    // find() หาผู้ใช้คนแรกที่ email ตรงกัน ถ้าไม่พบจะได้ undefined
    const user = users.find((item) => item.email.toLowerCase() === email)

    // ตรวจว่ากรอกครบทั้ง 2 ช่อง ถ้าไม่ครบแสดงข้อความใต้ input
    if (!email) {
      newErrors.email = 'Please enter your email'
    }
    if (!form.password) {
      newErrors.password = 'Please enter your password'
    }

    setErrors(newErrors)
    // ถ้ามี error อย่างน้อย 1 ช่องให้หยุด
    if (Object.keys(newErrors).length > 0) return

    // [Login Error] ไม่พบบัญชี หรือ (||) รหัสผ่านไม่ตรง: เปลี่ยนช่องเป็นสีแดง แสดงกล่องแจ้งเตือน แล้วหยุด
    if (!user || user.password !== form.password) {
      setIsLoginFailed(true)
      showLoginErrorToast()
      return
    }

    // [Login Error] Log in สำเร็จ ปิดกล่องแจ้งเตือนที่อาจค้างอยู่
    toast.dismiss(LOGIN_ERROR_TOAST_ID)
    // [Member Req 4] บันทึกผู้ใช้ปัจจุบันที่ App ให้ Navbar แสดงเมนูของผู้ใช้
    onLogin(user.email)
    // [Auth Req 4] Log in สำเร็จ พาไปหน้า Landing Page
    // [Admin] ถ้าเป็นหน้า Log in ของ Admin พาไปหน้า Article management
    navigate(isAdmin ? '/admin/articles' : '/')
  }

  return (
    // [Admin] กล่องของ Admin อยู่ค่อนไปด้านบนของจอตาม Figma
    <section
      className={`flex flex-1 flex-col items-center px-4 py-10 ${isAdmin ? 'md:pt-[140px]' : 'justify-center md:py-16'}`}
    >
      {/* [Responsive] Mobile: เต็มความกว้าง px-4 / จอ md ขึ้นไป: กว้างสุด 798px และ md:px-32 */}
      <div className="w-full max-w-[798px] rounded-2xl bg-[#EFEEEB] px-4 py-10 md:px-32 md:py-14">
        {/* [Admin] ข้อความสีส้มเหนือหัวข้อ แสดงเฉพาะหน้าของ Admin */}
        {isAdmin && <p className="mb-3 text-center text-xl font-medium text-orange-300">Admin panel</p>}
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
            invalid={isLoginFailed}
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
            invalid={isLoginFailed}
          />
          {/* type="submit" กดแล้วเรียก onSubmit ของ form */}
          <button
            type="submit"
            className="mt-2 cursor-pointer self-center rounded-full bg-stone-800 px-10 py-3 text-base font-medium text-white hover:bg-stone-700"
          >
            Log in
          </button>
        </form>

        {/* ลิงก์ไปหน้า Sign up สำหรับคนที่ยังไม่มีบัญชี
            [Admin] หน้าของ Admin ไม่มีลิงก์นี้ตาม Figma */}
        {!isAdmin && (
          <p className="mt-6 text-center text-base font-medium text-stone-500">
            Don't have any account?{' '}
            <Link to="/signup" className="font-semibold text-stone-800 underline">
              Sign up
            </Link>
          </p>
        )}
      </div>
    </section>
  )
}

export default LoginPage
