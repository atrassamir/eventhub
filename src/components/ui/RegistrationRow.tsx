import { Registration, Event, TicketOption } from '@/generated/prisma/client'

type RegistrationWithRelations = Registration & {
    event: Event
    ticket: TicketOption | null
}

function formatDate(date: Date) {
    return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date))
}

function formatPrice(price: number) {
    if (price === 0) return 'رایگان'
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}

export default function RegistrationRow({ registration }: { registration: RegistrationWithRelations }) {
    const isConfirmed = registration.status === 'CONFIRMED'
    const isFull = registration.type === 'FULL'

    return (
        <div className="card hover:shadow-md transition-shadow duration-200">

            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                    <h3 className="font-bold text-surface-900 leading-snug">
                        {registration.event.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                        ثبت‌نام در {formatDate(registration.createdAt)}
                    </p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className={`badge ${isConfirmed ? 'badge-success' : 'badge-warning'}`}>
                        {isConfirmed ? '✓ تأیید شده' : '⏳ در انتظار'}
                    </span>
                    <span className="badge badge-brand">
                        {isFull ? '🎟 کامل' : '⚡ سریع'}
                    </span>
                </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-gray-400">نام</span>
                    <span className="font-medium">{registration.fullName}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-gray-400">ایمیل</span>
                    <span className="font-medium text-xs truncate">{registration.email}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-gray-400">موبایل</span>
                    <span className="font-medium">{registration.phone}</span>
                </div>
                {registration.city && (
                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs text-gray-400">شهر</span>
                        <span className="font-medium">{registration.city}</span>
                    </div>
                )}
            </div>

            {/* Ticket Info — فقط برای ثبت‌نام کامل */}
            {isFull && registration.ticket && (
                <div className="mt-3 pt-3 border-t border-surface-100 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400">بلیط:</span>
                        <span className="font-medium">{registration.ticket.label}</span>
                        <span className="text-gray-400">×</span>
                        <span className="font-medium">{registration.ticketCount}</span>
                    </div>
                    <span className="font-bold text-brand-600">
                        {formatPrice(registration.totalPrice ?? 0)}
                    </span>
                </div>
            )}

        </div>
    )
}