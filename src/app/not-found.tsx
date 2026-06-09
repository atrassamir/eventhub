import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <p className="text-7xl mb-4">🔍</p>
      <h1 className="text-2xl font-bold text-surface-900 mb-2">صفحه پیدا نشد</h1>
      <p className="text-gray-500 mb-6">
        رویداد مورد نظر وجود نداره یا حذف شده
      </p>
      <Link href="/" className="btn btn-primary">بازگشت به صفحه اصلی</Link>
    </div>
  )
}