// [Todo 1] import path เพื่อใช้ตั้งค่า Path Alias
import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // [Todo 1] ตั้งค่า Path Alias "@" ให้ชี้ไปที่โฟลเดอร์ src สำหรับ shadcn/ui
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
