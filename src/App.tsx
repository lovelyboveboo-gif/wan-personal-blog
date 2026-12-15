// [Modules Todo 1] Import NavBar และ HeroSection จากไฟล์ components/WebSection.tsx แบบ Named Import
import { NavBar, HeroSection } from './components/WebSection'

function App() {
  return (
    <>
      {/* [Todo 1] Render NavBar ใน Component App */}
      <NavBar />
      {/* [Todo 2] Render HeroSection ใน Component App */}
      <HeroSection />
    </>
  )
}

export default App
