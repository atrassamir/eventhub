import { notFound } from 'next/navigation'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import type { Metadata } from 'next'


export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params
    const event = await prisma.event.findUnique({ where: { id } })
    if (!event) return { title: 'رویداد یافت نشد' }
    return { title: event.title }
}


function formatDate(date: Date) {
    return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        weekday: 'long',
    }).format(new Date(date))
}


function formatPrice(price: number) {
    if (price === 0) return 'رایگان'
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}


export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const event = await prisma.event.findUnique({
        where: { id },
        include: {
            tickets: true,
            _count: { select: { registrations: true } }
        }
    })

    if (!event) notFound()

    const totalAvailable = event.tickets.reduce((sum, t) => sum + t.available, 0)

    return (
        <div className="max-w-3xl mx-auto">

            {/* Back */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-6 transition-colors"
            >
                ← بازگشت به رویدادها
            </Link>


            {/* Hero Card */}
            <div className="card mb-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                    <h1 className="text-2xl font-bold text-surface-900 leading-snug">
                        {event.title}
                    </h1>
                    <span className="badge badge-brand shrink-0">
                        {event._count.registrations} ثبت‌نام
                    </span>
                </div>

                <p className="text-gray-600 leading-relaxed mb-6">
                    {event.description}
                </p>


                {/* Meta Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1 p-3 bg-surface-50 rounded-lg">
                        <span className="text-xs text-gray-400">تاریخ و ساعت</span>
                        <span className="text-sm font-medium">📅 {formatDate(event.date)}</span>
                    </div>
                    <div className="flex flex-col gap-1 p-3 bg-surface-50 rounded-lg">
                        <span className="text-xs text-gray-400">مکان برگزاری</span>
                        <span className="text-sm font-medium">📍 {event.location}</span>
                    </div>
                    <div className="flex flex-col gap-1 p-3 bg-surface-50 rounded-lg">
                        <span className="text-xs text-gray-400">ظرفیت باقی‌مانده</span>
                        <span className="text-sm font-medium">🎟 {totalAvailable} نفر</span>
                    </div>
                </div>
            </div>


            {/* Ticket Options */}
            <div className="card mb-6">
                <h2 className="text-lg font-bold mb-4">انواع بلیط</h2>
                <div className="flex flex-col gap-3">
                    {event.tickets.map(ticket => (
                        <div
                            key={ticket.id}
                            className="flex items-center justify-between p-4 border border-surface-200 rounded-lg hover:border-brand-300 transition-colors"
                        >
                            <div className="flex flex-col gap-0.5">
                                <span className="font-semibold text-surface-900">
                                    {ticket.label}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {ticket.available} ظرفیت باقی‌مانده
                                </span>
                            </div>
                            <span className="font-bold text-brand-600">
                                {formatPrice(ticket.price)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>


            {/* CTA */}
            <div className="card bg-brand-50 border-brand-200">
                <h2 className="text-lg font-bold mb-2">ثبت‌نام در رویداد</h2>
                <p className="text-sm text-gray-500 mb-4">
                    دو روش برای ثبت‌نام وجود داره — سریع یا کامل با انتخاب بلیط
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                        href={`/events/${event.id}/register/simple`}
                        className="btn btn-secondary bg-white flex-1 justify-center"
                    >
                        ⚡ ثبت‌نام سریع
                    </Link>
                    <Link
                        href={`/events/${event.id}/register/full`}
                        className="btn btn-primary flex-1 justify-center"
                    >
                        🎟 ثبت‌نام کامل با انتخاب بلیط
                    </Link>
                </div>
            </div>


        </div>
    )
}