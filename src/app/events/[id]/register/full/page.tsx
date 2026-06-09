import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import FullRegistrationForm from '@/components/forms/FullRegistrationForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ثبت‌نام کامل',
}

export default async function FullRegisterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const event = await prisma.event.findUnique({
    where: { id },
    include: { tickets: true },
  })

  if (!event) notFound()

  return (
    <div className="max-w-lg mx-auto">
      <Link
        href={`/events/${id}`}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-6 transition-colors"
      >
        ← بازگشت به جزئیات رویداد
      </Link>

      <div className="mb-6 text-center">
        <p className="text-sm text-gray-400 mb-1">ثبت‌نام کامل برای</p>
        <h1 className="text-xl font-bold text-surface-900">{event.title}</h1>
      </div>

      <FullRegistrationForm eventId={id} tickets={event.tickets} />
    </div>
  )
}