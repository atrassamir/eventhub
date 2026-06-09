'use client'

export default function OfflinePage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-7xl mb-4">📡</p>
      <h1 className="text-2xl font-bold text-surface-900 mb-2"> اتصال اینترنت برقرار نیست</h1>
      <p className="text-gray-500 text-sm mb-6 max-w-sm"> لطفاً اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید</p>
      <button onClick={() => window.location.reload()} className="btn btn-primary">
        تلاش دوباره
      </button>
    </div>
  )
}