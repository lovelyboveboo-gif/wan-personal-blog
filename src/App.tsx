// [Modules Todo 1] Import NavBar และ HeroSection จากไฟล์ components/WebSection.tsx แบบ Named Import
// [Modules Todo 2] เพิ่มการ Import Footer จากไฟล์เดียวกัน
import { NavBar, HeroSection, Footer } from './components/WebSection'
// [Modules Todo 3] Debugging: เปิด Chrome DevTools (คลิกขวา > Inspect > Tab Console) แล้วไม่พบ Error หน้าเว็บแสดงครบ
// ถ้าเจอจอขาวพร้อม Error "does not provide an export named 'NavBar'" แปลว่า export กับ import ไม่ตรงกัน
// ให้เช็กว่าใน WebSection.tsx ใส่ export หน้า function แล้ว (Named Export) และ import ด้วยปีกกา { } (Named Import)
// [Scenario 3 Todo 1] Import ArticleSection แบบ Default Import
import ArticleSection from './components/ArticleSection'
// [Router] Import Routes และ Route สำหรับกำหนดว่า URL ไหนแสดงหน้าไหน
import { Routes, Route } from 'react-router-dom'
// [View Post Req 1] Import หน้าอ่านบทความ
import ViewPostPage from './pages/ViewPostPage'
// [Not Found] Import หน้าที่แสดงเมื่อไม่พบ URL
import NotFoundPage from './pages/NotFoundPage'
// [Req 1 Copy] Import Toaster สำหรับแสดง Sonner
import { Toaster } from './components/ui/sonner'
// [Auth] Import useState สำหรับเก็บรายชื่อผู้ใช้
import { useState } from 'react'
// [Auth Req 2, 4] Import หน้า Sign up และ Log in
import SignUpPage from './pages/SignUpPage'
import LoginPage from './pages/LoginPage'
// [Auth] Import ข้อมูลผู้ใช้จำลองและ Type ของผู้ใช้
import { mockUsers, type User } from './data/mockUsers'

// [Router] รวม HeroSection และ ArticleSection เดิมเป็นหน้า Landing Page
function LandingPage() {
  return (
    <>
      {/* [Todo 2] Render HeroSection */}
      <HeroSection />
      {/* [Scenario 3 Todo 1] Render ArticleSection ต่อจาก HeroSection */}
      <ArticleSection />
    </>
  )
}

function App() {
  // [Auth] เก็บรายชื่อผู้ใช้ไว้ที่ App เพื่อให้หน้า Sign up และ Log in ใช้ข้อมูลชุดเดียวกัน (Lifting State Up)
  // ค่าเริ่มต้นคือ mockUsers และข้อมูลที่สมัครใหม่จะหายเมื่อรีเฟรชหน้า เพราะเป็น Local State
  const [users, setUsers] = useState<User[]>(mockUsers)

  // [Auth Req 2] เพิ่มผู้ใช้ใหม่ต่อท้าย Array เดิมด้วย Spread Operator (...)
  const handleSignUp = (newUser: User) => setUsers((prev) => [...prev, newUser])

  return (
    // [Router] จัดหน้าแนวตั้งสูงอย่างน้อยเท่าจอ เพื่อให้ Footer อยู่ล่างสุดแม้เนื้อหาสั้น (เช่น หน้า Not Found)
    <div className="flex min-h-screen flex-col">
      {/* [Todo 1] Render NavBar ใน Component App (แสดงทุกหน้า) */}
      <NavBar />
      {/* [Router] ส่วนเนื้อหาที่เปลี่ยนไปตาม URL */}
      <main className="flex flex-1 flex-col bg-stone-50">
        <Routes>
          {/* [Router] "/" = หน้า Landing Page */}
          <Route path="/" element={<LandingPage />} />
          {/* [View Post Req 1] ":postId" คือ URL Parameter เช่น /post/1 จะได้ postId เป็น "1" */}
          <Route path="/post/:postId" element={<ViewPostPage />} />
          {/* [Auth Req 2] "/signup" = หน้า Sign up ส่งรายชื่อผู้ใช้และฟังก์ชันเพิ่มผู้ใช้ผ่าน Prop */}
          <Route path="/signup" element={<SignUpPage users={users} onSignUp={handleSignUp} />} />
          {/* [Auth Req 4] "/login" = หน้า Log in ส่งรายชื่อผู้ใช้ผ่าน Prop */}
          <Route path="/login" element={<LoginPage users={users} />} />
          {/* [Not Found] "*" = URL อื่นทั้งหมดที่ไม่ตรงกับ Route ด้านบน */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {/* [Modules Todo 2] Render Footer ใน Component App (แสดงทุกหน้า) */}
      <Footer />
      {/* [Req 1 Copy] จุดแสดง Sonner มุมขวาล่างของจอ วางไว้ที่ App เพื่อให้ทุกหน้าเรียกใช้ได้ */}
      <Toaster position="bottom-right" />
    </div>
  )
}

export default App
