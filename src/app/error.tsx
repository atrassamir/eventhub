'use client'

import { useEffect } from 'react'
import Button from '@/components/ui/Button'

export default function GlobalError({ error, reset, }: { error: Error & { digest?: string }, reset: () => void }) {
    
  useEffect(() => {
    console.error('Global error:', error)
  }, [error])

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-6xl mb-4">⚠️</p>
      <h2 className="text-xl font-bold text-surface-900 mb-2"> مشکلی پیش آمد</h2>
      <p className="text-gray-500 text-sm mb-6 max-w-sm">{error.message || 'خطای غیرمنتظره‌ای رخ داد. لطفاً دوباره تلاش کنید.'}</p>
      {error.digest && ( <p className="text-xs text-gray-400 mb-4 font-mono"> کد خطا: {error.digest}</p> )}
      <div className="flex gap-3">
        <Button variant="primary" onClick={reset}> تلاش دوباره </Button>
        <Button variant="secondary" onClick={() => window.location.href = '/'}>
          بازگشت به خانه
        </Button>
      </div>
    </div>
  )
}