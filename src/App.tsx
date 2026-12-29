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
// [Admin] เพิ่ม Outlet คือจุดที่หน้าลูก (Nested Route) จะแสดง
import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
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
// [Member Req 2, 3, 4] Import หน้า Profile และ Reset password
import ProfilePage from './pages/ProfilePage'
import ResetPasswordPage from './pages/ResetPasswordPage'
// [Admin] Import โครงหน้าและหน้าทั้งหมดของ Admin
import AdminLayout from './components/admin/AdminLayout'
import ArticleManagementPage from './pages/admin/ArticleManagementPage'
import ArticleFormPage from './pages/admin/ArticleFormPage'
import CategoryManagementPage from './pages/admin/CategoryManagementPage'
import CategoryFormPage from './pages/admin/CategoryFormPage'
import AdminProfilePage from './pages/admin/AdminProfilePage'
import AdminNotificationPage from './pages/admin/AdminNotificationPage'
import AdminResetPasswordPage from './pages/admin/AdminResetPasswordPage'
// [Auth] Import ข้อมูลผู้ใช้จำลองและ Type ของผู้ใช้
import { mockUsers, type User } from './data/mockUsers'
// [Admin] Import ข้อมูลบทความและหมวดหมู่จำลอง
import {
  mockArticles,
  mockCategories,
  type Article,
  type ArticleFormData,
  type ArticleStatus,
  type Category,
} from './data/mockArticles'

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

// [Admin] โครงหน้าของเว็บฝั่งผู้อ่าน: NavBar + เนื้อหา + Footer
// แยกออกมาเพราะหน้า Admin ใช้ Sidebar ของตัวเอง ไม่มี NavBar และ Footer
function SiteLayout({ user, onLogout }: { user?: User; onLogout: () => void }) {
  return (
    // [Router] จัดหน้าแนวตั้งสูงอย่างน้อยเท่าจอ เพื่อให้ Footer อยู่ล่างสุดแม้เนื้อหาสั้น (เช่น หน้า Not Found)
    <div className="flex min-h-screen flex-col">
      {/* [Todo 1] Render NavBar (แสดงทุกหน้าของฝั่งผู้อ่าน) */}
      {/* [Member Req 4] ส่งผู้ใช้ปัจจุบันและฟังก์ชัน Log out ให้ NavBar */}
      <NavBar user={user} onLogout={onLogout} />
      {/* [Router] ส่วนเนื้อหาที่เปลี่ยนไปตาม URL */}
      <main className="flex flex-1 flex-col bg-stone-50">
        <Outlet />
      </main>
      {/* [Modules Todo 2] Render Footer (แสดงทุกหน้าของฝั่งผู้อ่าน) */}
      <Footer />
    </div>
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

  // [Member Req 2, 3] แก้ไขเฉพาะผู้ใช้ที่ email ตรงกัน ส่วนคนอื่นคืนค่าเดิม
  // [Admin Req 10, 12] รับ email เพิ่ม เพื่อใช้ร่วมกันทั้งสมาชิกและ Admin
  const updateUser = (email: string, changes: Partial<User>) => {
    setUsers((prev) => prev.map((user) => (user.email === email ? { ...user, ...changes } : user)))
    // ถ้าผู้ใช้ปัจจุบันเปลี่ยน email ให้จำ email ใหม่แทน
    if (changes.email && email === currentEmail) setCurrentEmail(changes.email)
  }

  const handleLogout = () => setCurrentEmail(null)

  // [Admin] ผู้ดูแลที่เป็นเจ้าของข้อมูลในหน้า Admin (มีใน mockUsers เสมอ จึงใส่ ! บอก TypeScript ว่าไม่เป็น undefined)
  // โจทย์ยังไม่ให้ทำระบบตรวจสิทธิ์ จึงเปิดหน้า Admin ได้โดยไม่ต้อง Log in
  const admin = users.find((user) => user.role === 'admin')!

  // [Admin] เก็บบทความและหมวดหมู่ไว้ที่ App เพื่อให้ทุกหน้าของ Admin ใช้ข้อมูลชุดเดียวกัน
  // ข้อมูลจะกลับเป็นค่าเริ่มต้นเมื่อรีเฟรชหน้า เพราะเป็น Local State
  const [articles, setArticles] = useState<Article[]>(mockArticles)
  const [categories, setCategories] = useState<Category[]>(mockCategories)

  // [Admin Req 3, 4] เพิ่มบทความใหม่ไว้บนสุดของรายการ ใช้เวลาปัจจุบันเป็น id เพื่อไม่ให้ซ้ำ
  const createArticle = (data: ArticleFormData, status: ArticleStatus) =>
    setArticles((prev) => [{ ...data, id: Date.now(), author: admin.name, status }, ...prev])

  // [Admin Req 5] แก้ไขเฉพาะบทความที่ id ตรงกัน
  const updateArticle = (id: number, data: ArticleFormData, status: ArticleStatus) =>
    setArticles((prev) => prev.map((article) => (article.id === id ? { ...article, ...data, status } : article)))

  // [Admin Req 6] ลบบทความ: เก็บเฉพาะบทความที่ id ไม่ตรง
  const deleteArticle = (id: number) => setArticles((prev) => prev.filter((article) => article.id !== id))

  // [Admin Req 8, 9] เพิ่ม แก้ไข และลบหมวดหมู่
  const createCategory = (name: string) => setCategories((prev) => [...prev, { id: Date.now(), name }])
  const updateCategory = (id: number, name: string) =>
    setCategories((prev) => prev.map((category) => (category.id === id ? { ...category, name } : category)))
  const deleteCategory = (id: number) => setCategories((prev) => prev.filter((category) => category.id !== id))

  // [Admin Req 3, 5] หน้าฟอร์มบทความ ใช้หน้าเดียวกันทั้ง Route สร้างและแก้ไข
  const articleFormPage = (
    <ArticleFormPage
      articles={articles}
      categories={categories}
      authorName={admin.name}
      onCreate={createArticle}
      onUpdate={updateArticle}
      onDelete={deleteArticle}
    />
  )
  // [Admin Req 8, 9] หน้าฟอร์มหมวดหมู่ ใช้หน้าเดียวกันทั้ง Route สร้างและแก้ไข
  const categoryFormPage = (
    <CategoryFormPage categories={categories} onCreate={createCategory} onUpdate={updateCategory} />
  )

  return (
    <>
      <Routes>
        {/* [Admin] Layout Route: ทุกหน้าข้างในแสดงพร้อม NavBar และ Footer */}
        <Route element={<SiteLayout user={currentUser} onLogout={handleLogout} />}>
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
                <ProfilePage user={currentUser} users={users} onUpdateUser={(changes) => updateUser(currentUser.email, changes)} />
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
                <ResetPasswordPage user={currentUser} onUpdateUser={(changes) => updateUser(currentUser.email, changes)} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          {/* [Not Found] "*" = URL อื่นทั้งหมดที่ไม่ตรงกับ Route ใด */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* [Admin] "/admin/login" = หน้า Log in ของ Admin ส่งเฉพาะผู้ใช้ที่เป็น admin ไปตรวจ */}
        <Route
          path="/admin/login"
          element={
            <main className="flex min-h-screen flex-col bg-stone-50">
              <LoginPage isAdmin users={[admin]} onLogin={setCurrentEmail} />
            </main>
          }
        />

        {/* [Admin Req 1] ทุกหน้าใต้ "/admin" แสดงพร้อม Sidebar ของ AdminLayout */}
        <Route path="/admin" element={<AdminLayout onLogout={handleLogout} />}>
          {/* index = เข้า "/admin" เฉย ๆ ให้ไปหน้า Article management */}
          <Route index element={<Navigate to="/admin/articles" replace />} />
          {/* [Admin Req 2, 6] รายการบทความ */}
          <Route
            path="articles"
            element={<ArticleManagementPage articles={articles} categories={categories} onDelete={deleteArticle} />}
          />
          {/* [Admin Req 3, 5] สร้างและแก้ไขบทความ */}
          <Route path="articles/create" element={articleFormPage} />
          <Route path="articles/:articleId/edit" element={articleFormPage} />
          {/* [Admin Req 7, 9] รายการหมวดหมู่ */}
          <Route
            path="categories"
            element={<CategoryManagementPage categories={categories} onDelete={deleteCategory} />}
          />
          {/* [Admin Req 8, 9] สร้างและแก้ไขหมวดหมู่ */}
          <Route path="categories/create" element={categoryFormPage} />
          <Route path="categories/:categoryId/edit" element={categoryFormPage} />
          {/* [Admin Req 10] โปรไฟล์ */}
          <Route
            path="profile"
            element={
              <AdminProfilePage
                user={admin}
                users={users}
                onUpdateUser={(changes) => updateUser(admin.email, changes)}
              />
            }
          />
          {/* [Admin Req 11] การแจ้งเตือน */}
          <Route path="notifications" element={<AdminNotificationPage />} />
          {/* [Admin Req 12] เปลี่ยนรหัสผ่าน */}
          <Route
            path="reset-password"
            element={
              <AdminResetPasswordPage user={admin} onUpdateUser={(changes) => updateUser(admin.email, changes)} />
            }
          />
        </Route>
      </Routes>
      {/* [Req 1 Copy] จุดแสดง Sonner มุมขวาล่างของจอ วางไว้ที่ App เพื่อให้ทุกหน้าเรียกใช้ได้ */}
      <Toaster position="bottom-right" />
    </>
  )
}

export default App
