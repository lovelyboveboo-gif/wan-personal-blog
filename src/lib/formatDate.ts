// [View Post Req 1] ย้าย formatDate ออกมาจาก BlogCard.tsx เพื่อให้ BlogCard และ ViewPostPage ใช้ร่วมกันได้ (หลัก DRY)
// [API Req 1] แปลงวันที่จาก ISO 8601 ("2024-09-11T00:00:00.000Z") เป็น "11 September 2024"
// - "en-GB" เรียงแบบ วัน เดือน ปี
// - timeZone: "UTC" ใช้เวลาเดียวกับข้อมูลจาก API วันที่จึงไม่คลาดเคลื่อนตาม Timezone ของผู้ใช้
export function formatDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}
