// [Modules Todo 1] Import NavBar และ HeroSection จากไฟล์ components/WebSection.tsx แบบ Named Import
// [Modules Todo 2] เพิ่มการ Import Footer จากไฟล์เดียวกัน
import { NavBar, HeroSection, Footer } from './components/WebSection'
// [Modules Todo 3] Debugging: เปิด Chrome DevTools (คลิกขวา > Inspect > Tab Console) แล้วไม่พบ Error หน้าเว็บแสดงครบ
// ถ้าเจอจอขาวพร้อม Error "does not provide an export named 'NavBar'" แปลว่า export กับ import ไม่ตรงกัน
// ให้เช็กว่าใน WebSection.tsx ใส่ export หน้า function แล้ว (Named Export) และ import ด้วยปีกกา { } (Named Import)
// [Scenario 3 Todo 1] Import ArticleSection แบบ Default Import
import ArticleSection from './components/ArticleSection'

function App() {
  return (
    <>
      {/* [Todo 1] Render NavBar ใน Component App */}
      <NavBar />
      {/* [Todo 2] Render HeroSection ใน Component App */}
      <HeroSection />
      {/* [Scenario 3 Todo 1] Render ArticleSection ใน Component App ต่อจาก HeroSection */}
      <ArticleSection />
      {/* [Modules Todo 2] Render Footer ใน Component App */}
      <Footer />
    </>
  )
}

export default App
