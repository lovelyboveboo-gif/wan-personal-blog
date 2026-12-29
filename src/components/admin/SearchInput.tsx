import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

// [Admin Req 2, 7] กำหนด Type ของ Prop
type SearchInputProps = {
  value: string // คำค้นหาปัจจุบัน
  onChange: (value: string) => void // เรียกทุกครั้งที่พิมพ์
}

// [Admin Req 2, 7] ช่องค้นหาพร้อมไอคอนแว่นขยาย ใช้ร่วมกันทั้งหน้าบทความและหน้าหมวดหมู่
function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="relative w-full md:w-[360px]">
      <Search className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-stone-500" strokeWidth={1.5} />
      <Input
        aria-label="Search"
        placeholder="Search..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 border-stone-300 bg-white pr-4 pl-12 text-base md:text-base"
      />
    </div>
  )
}

export default SearchInput
