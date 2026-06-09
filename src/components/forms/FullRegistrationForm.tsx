'use client'

import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { TicketOption } from '@/generated/prisma/client'

import StepIndicator from '@/components/ui/StepIndicator'
import Step1PersonalInfo from './steps/Step1PeronalInfo'
import Step2TicketSelection from './steps/Step2TicketSelection'
import Step3Confirm from './steps/Step3Confirm'


import {
  fullRegistrationSchema,
  step1Schema,
  step2Schema,
  type FullRegistrationInput,
} from '@/lib/validations/registration'
import { fullRegisterAction } from '@/lib/actions/registration'


const STEPS = [
  { label: 'اطلاعات شخصی' },
  { label: 'انتخاب بلیط' },
  { label: 'تأیید نهایی' },
]


interface Props {
  eventId: string
  tickets: TicketOption[]
}


export default function FullRegistrationForm({ eventId, tickets }: Props) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<FullRegistrationInput>({
    resolver: zodResolver(fullRegistrationSchema),
    defaultValues: {
      ticketCount: 1,
    },
  })

  // ─── Step 1 → 2: فقط فیلدهای step1 رو validate کن ───
  const handleStep1Next = async () => {
    const valid = await form.trigger(['fullName', 'email', 'phone', 'city'])
    if (valid) setCurrentStep(2)
  }

  // ─── Step 2 → 3: فقط فیلدهای step2 رو validate کن ───
  const handleStep2Next = async () => {
    const valid = await form.trigger(['ticketType', 'ticketCount'])
    if (valid) setCurrentStep(3)
  }

  // ─── Submit نهایی ───
  const handleSubmit = () => {
    setServerError(null)
    const data = form.getValues()

    startTransition(async () => {
      const result = await fullRegisterAction(eventId, data)

      if (result.success) {
        setIsSuccess(true)
        setTimeout(() => router.push('/dashboard'), 2500)
      } else {
        setServerError(result.message)
      }
    })
  }

  // ─── Success ───
  if (isSuccess) {
    return (
      <div className="card text-center py-12">
        <p className="text-6xl mb-4">🎉</p>
        <h2 className="text-xl font-bold text-success mb-2">ثبت‌نام کامل شد!</h2>
        <p className="text-gray-500 text-sm">در حال انتقال به داشبورد...</p>
      </div>
    )
  }

  return (
    <div className="card max-w-lg mx-auto">
      <StepIndicator steps={STEPS} currentStep={currentStep} />

      {currentStep === 1 && (
        <Step1PersonalInfo form={form} onNext={handleStep1Next} />
      )}
      {currentStep === 2 && (
        <Step2TicketSelection
          form={form}
          tickets={tickets}
          onNext={handleStep2Next}
          onBack={() => setCurrentStep(1)}
        />
      )}
      {currentStep === 3 && (
        <Step3Confirm
          form={form}
          tickets={tickets}
          onBack={() => setCurrentStep(2)}
          onSubmit={handleSubmit}
          isPending={isPending}
          serverError={serverError}
        />
      )}
    </div>
  )
}