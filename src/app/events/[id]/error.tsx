'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'

export default function EventError({ error, reset, }: { error: Error & { digest?: string }, reset: () => void }) {
    
  const router = useRouter()

  useEffect(() => {
    console.error('Event error:', error)
  }, [error])

  return (
    <div className="max-w-md mx-auto text-center py-16">
      <p className="text-5xl mb-4">🎪</p>
      <h2 className="text-xl font-bold mb-2">خطا در بارگذاری رویداد</h2>
      <p className="text-gray-500 text-sm mb-6">
        اطلاعات این رویداد قابل بارگذاری نیست
      </p>
      <div className="flex gap-3 justify-center">
        <Button variant="secondary" onClick={() => router.push('/')}>
          بازگشت به رویدادها
        </Button>
        <Button variant="primary" onClick={reset}>
          تلاش دوباره
        </Button>
      </div>
    </div>
  )
}