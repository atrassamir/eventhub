import { prisma } from '@/lib/db'
import StatsCard from '@/components/ui/StatsCard'
import RegistrationRow from '@/components/ui/RegistrationRow'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'داشبورد ثبت‌نام‌ها',
}

export default async function DashboardPage() {
  // ─── Fetch همه ثبت‌نام‌ها ───
  const registrations = await prisma.registration.findMany({
    include: {
      event: true,
      ticket: true,
    },
    orderBy: { createdAt: 'desc' },
  })

  // ─── محاسبه آمار ───
  const totalCount = registrations.length
  const confirmedCount = registrations.filter(r => r.status === 'CONFIRMED').length
  const totalRevenue = registrations.reduce((sum, r) => sum + (r.totalPrice ?? 0), 0)
  const fullCount = registrations.filter(r => r.type === 'FULL').length

  return (
    <div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-surface-900 mb-1">
          داشبورد ثبت‌نام‌ها 📋
        </h1>
        <p className="text-gray-500">مدیریت و مشاهده همه ثبت‌نام‌ها</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard
          icon="📝"
          label="کل ثبت‌نام‌ها"
          value={totalCount}
        />
        <StatsCard
          icon="✅"
          label="تأیید شده"
          value={confirmedCount}
          sub={`${totalCount - confirmedCount} در انتظار`}
        />
        <StatsCard
          icon="🎟"
          label="ثبت‌نام کامل"
          value={fullCount}
          sub={`${totalCount - fullCount} ثبت‌نام سریع`}
        />
        <StatsCard
          icon="💰"
          label="درآمد کل"
          value={
            totalRevenue === 0
              ? 'رایگان'
              : new Intl.NumberFormat('fa-IR').format(totalRevenue) + ' ت'
          }
        />
      </div>

      {/* List */}
      {registrations.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-5xl mb-4">📭</p>
          <p className="text-gray-400 mb-2">هنوز ثبت‌نامی وجود ندارد</p>
          <Link href="/" className="text-brand-600 text-sm hover:underline">
            رفتن به رویدادها ←
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-bold text-surface-900">
              همه ثبت‌نام‌ها
            </h2>
            <span className="text-sm text-gray-400">
              {totalCount} مورد
            </span>
          </div>
          {registrations.map(registration => (
            <RegistrationRow
              key={registration.id}
              registration={registration}
            />
          ))}
        </div>
      )}

    </div>
  )
}