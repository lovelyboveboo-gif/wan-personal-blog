// [Todo 1] import path เพื่อใช้ตั้งค่า Path Alias
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // [Todo 1] ตั้งค่า Path Alias "@" ให้ชี้ไปที่โฟลเดอร์ src สำหรับ shadcn/ui
  // [Fix] เปลี่ยน __dirname เป็น import.meta.dirname ตามที่ Vite แนะนำ (ไม่ให้ขึ้นคำเตือนตอนรัน dev server)
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
