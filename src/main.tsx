import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// [Router] Import BrowserRouter สำหรับเปิดใช้งานระบบ Routing ทั้งเว็บ
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* [Router] ครอบ App ด้วย BrowserRouter เพื่อให้ใช้ Routes, Link และ useParams ได้ */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
