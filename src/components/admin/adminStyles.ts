// [Admin] คลาสของปุ่มตาม Figma ใช้ได้ทั้งกับ button และ Link
const buttonBaseClass =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-10 py-3 text-base font-medium'
// ปุ่มหลัก พื้นสีเข้ม เช่น Save
export const primaryButtonClass = `${buttonBaseClass} border-stone-800 bg-stone-800 text-white hover:bg-stone-700`
// ปุ่มรอง พื้นขาวมีขอบ เช่น Save as draft
export const secondaryButtonClass = `${buttonBaseClass} border-stone-400 bg-white text-stone-800 hover:bg-stone-100`
