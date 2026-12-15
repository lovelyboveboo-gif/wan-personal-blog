// [Todo 1] import Component NavBar
import NavBar from './components/NavBar'
// [Todo 2] import Component HeroSection
import HeroSection from './components/HeroSection'

function App() {
  return (
    <>
      {/* [Todo 1] Render NavBar ใน Component App */}
      <NavBar />
      {/* [Todo 2] Render HeroSection ใน Component App */}
      <HeroSection />
      <section>
        <h1>My First React App on Vite</h1>
      </section>
    </>
  )
}

export default App
