'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { simpleRegistrationSchema, type SimpleRegistrationInput } from '@/lib/validations/registration'
import { simpleRegisterAction } from '@/lib/actions/registration'

export default function SimpleRegistrationForm({ eventId }: { eventId: string }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<SimpleRegistrationInput>({
    resolver: zodResolver(simpleRegistrationSchema),
  })

  const onSubmit = (data: SimpleRegistrationInput) => {
    setServerError(null)

    startTransition(async () => {
      const result = await simpleRegisterAction(eventId, data)

      if (result.success) {
        setIsSuccess(true)
        setTimeout(() => router.push('/dashboard'), 2000)
      } else {
        setServerError(result.message)
      }
    })
    
  }

  // ─── Success State ───
  if (isSuccess) {
    return (
      <div className="card text-center py-10">
        <p className="text-5xl mb-4">🎉</p>
        <h2 className="text-xl font-bold text-success mb-2">
          ثبت‌نام موفق!
        </h2>
        <p className="text-gray-500 text-sm"> در حال انتقال به داشبورد...</p>
      </div>
    )
  }

  // ─── Form ───
  return (
    <div className="card max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-1">ثبت‌نام سریع ⚡</h2>
      <p className="text-sm text-gray-500 mb-6">
        اطلاعات پایه رو وارد کن و ثبت‌نامت رو تکمیل کن
      </p>

      <div className="flex flex-col gap-4">

        <Input
          label="نام و نام خانوادگی"
          placeholder="علی محمدی"
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="ایمیل"
          type="email"
          placeholder="ali@example.com"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="شماره موبایل"
          type="tel"
          placeholder="09123456789"
          hint="فرمت: 09123456789"
          error={errors.phone?.message}
          {...register('phone')}
        />

        {/* Server Error */}
        {serverError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-error">
            ⚠️ {serverError}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          loading={isPending}
          className="w-full mt-2"
          onClick={handleSubmit(onSubmit)}
        >
          {isPending ? 'در حال ثبت‌نام...' : 'ثبت‌نام'}
        </Button>

      </div>
    </div>
  )
}