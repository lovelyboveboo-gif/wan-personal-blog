// [Modules Todo 1] Import NavBar และ HeroSection จากไฟล์ components/WebSection.tsx แบบ Named Import
// [Modules Todo 2] เพิ่มการ Import Footer จากไฟล์เดียวกัน
import { NavBar, HeroSection, Footer } from './components/WebSection'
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
