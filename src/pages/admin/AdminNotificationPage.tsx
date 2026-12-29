import { Link } from 'react-router-dom'
import UserAvatar from '@/components/UserAvatar'
import AdminPage from '@/components/admin/AdminPage'
import { mockAdminNotifications } from '@/data/mockNotifications'

// [Admin Req 11] หน้ารายการแจ้งเตือนของ Admin (ใช้ Mock Data)
function AdminNotificationPage() {
  return (
    <AdminPage title="Notification">
      <ul>
        {mockAdminNotifications.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-6 border-b border-stone-300 py-8 first:pt-0"
          >
            <div className="flex min-w-0 gap-3">
              <UserAvatar src={item.avatar} name={item.name} className="size-12" />
              <div>
                <p className="text-base text-stone-500">
                  <span className="font-semibold text-stone-800">{item.name}</span> {item.message}
                </p>
                {/* ข้อความคอมเมนต์ แสดงเฉพาะรายการที่มี */}
                {item.comment && <p className="mt-1 text-base text-stone-800">“{item.comment}”</p>}
                <p className="mt-2 text-xs text-orange-400">{item.time}</p>
              </div>
            </div>
            {/* ปุ่ม View ไปหน้าของบทความที่เกี่ยวข้อง */}
            <Link
              to={`/admin/articles/${item.articleId}/edit`}
              className="shrink-0 text-base font-medium text-stone-800 underline"
            >
              View
            </Link>
          </li>
        ))}
      </ul>
    </AdminPage>
  )
}

export default AdminNotificationPage
