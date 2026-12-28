// [Modules Todo 1] Import NavBar และ HeroSection จากไฟล์ components/WebSection.tsx แบบ Named Import
// [Modules Todo 2] เพิ่มการ Import Footer จากไฟล์เดียวกัน
import { NavBar, HeroSection, Footer } from './components/WebSection'
// [Modules Todo 3] Debugging: เปิด Chrome DevTools (คลิกขวา > Inspect > Tab Console) แล้วไม่พบ Error หน้าเว็บแสดงครบ
// ถ้าเจอจอขาวพร้อม Error "does not provide an export named 'NavBar'" แปลว่า export กับ import ไม่ตรงกัน
// ให้เช็กว่าใน WebSection.tsx ใส่ export หน้า function แล้ว (Named Export) และ import ด้วยปีกกา { } (Named Import)
// [Scenario 3 Todo 1] Import ArticleSection แบบ Default Import
import ArticleSection from './components/ArticleSection'
// [Router] Import Routes และ Route สำหรับกำหนดว่า URL ไหนแสดงหน้าไหน
// [Member] เพิ่ม Navigate สำหรับพาไปหน้าอื่นเมื่อยังไม่ได้เข้าสู่ระบบ
import { Routes, Route, Navigate } from 'react-router-dom'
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
// [Member Req 2, 3, 4] Import หน้า Profile, Reset password และ Admin panel
import ProfilePage from './pages/ProfilePage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import AdminPage from './pages/AdminPage'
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

  // [Member] เก็บ email ของผู้ใช้ที่เข้าสู่ระบบอยู่ เริ่มต้นเป็นผู้ใช้คนแรก (สมมติว่าเข้าสู่ระบบแล้วตามโจทย์)
  // null = ออกจากระบบแล้ว
  const [currentEmail, setCurrentEmail] = useState<string | null>(mockUsers[0].email)
  // [Member] หาข้อมูลผู้ใช้ปัจจุบันจาก users เมื่อแก้ไขโปรไฟล์ Navbar และทุกหน้าจึงเปลี่ยนตามทันที
  const currentUser = users.find((user) => user.email === currentEmail)

  // [Member Req 2, 3] แก้ไขเฉพาะผู้ใช้ปัจจุบัน ส่วนคนอื่นคืนค่าเดิม
  const handleUpdateUser = (changes: Partial<User>) =>
    setUsers((prev) => prev.map((user) => (user.email === currentEmail ? { ...user, ...changes } : user)))

  return (
    // [Router] จัดหน้าแนวตั้งสูงอย่างน้อยเท่าจอ เพื่อให้ Footer อยู่ล่างสุดแม้เนื้อหาสั้น (เช่น หน้า Not Found)
    <div className="flex min-h-screen flex-col">
      {/* [Todo 1] Render NavBar ใน Component App (แสดงทุกหน้า) */}
      {/* [Member Req 4] ส่งผู้ใช้ปัจจุบันและฟังก์ชัน Log out ให้ NavBar */}
      <NavBar user={currentUser} onLogout={() => setCurrentEmail(null)} />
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
          <Route path="/login" element={<LoginPage users={users} onLogin={setCurrentEmail} />} />
          {/* [Member Req 2] "/profile" = หน้า Profile (ถ้า Log out แล้วให้ไปหน้า Log in) */}
          <Route
            path="/profile"
            element={
              currentUser ? (
                <ProfilePage user={currentUser} users={users} onUpdateUser={handleUpdateUser} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          {/* [Member Req 3] "/reset-password" = หน้า Reset password (ถ้า Log out แล้วให้ไปหน้า Log in) */}
          <Route
            path="/reset-password"
            element={
              currentUser ? (
                <ResetPasswordPage user={currentUser} onUpdateUser={handleUpdateUser} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          {/* [Member Req 4] "/admin" = หน้า Admin panel */}
          <Route path="/admin" element={<AdminPage />} />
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
