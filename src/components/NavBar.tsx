// [Todo 1] Component NavBar ตาม Figma: โลโก้ "hh." ด้านซ้าย และปุ่ม Log in / Sign up ด้านขวา
function NavBar() {
  return (
    // [Tailwind] พื้นหลังสีอ่อนและเส้นขอบด้านล่างของ Navigation Bar
    // [Responsive] ระยะขอบซ้ายขวา Mobile: px-4 / จอ md ขึ้นไป: md:px-24
    <nav className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-4 py-3 md:px-24">
      {/* [NavBar] โลโก้ "hh." (จุดเป็นสีเขียว) */}
      <a href="/" className="text-2xl font-medium text-stone-800">
        hh<span className="text-green-500">.</span>
      </a>

      {/* [NavBar] ปุ่ม Log in (ขอบ) และ Sign up (พื้นสีเข้ม) */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-full border border-stone-400 bg-white px-6 py-2 text-sm font-medium text-stone-800 hover:bg-stone-100 md:px-8"
        >
          Log in
        </button>
        <button
          type="button"
          className="rounded-full border border-stone-800 bg-stone-800 px-6 py-2 text-sm font-medium text-white hover:bg-stone-700 md:px-8"
        >
          Sign up
        </button>
      </div>
    </nav>
  )
}

export default NavBar
