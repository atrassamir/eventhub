import Link from "next/link";
import { Event, TicketOption } from "@/generated/prisma/client";


type EventWithTickets = Event & {
    tickets: TicketOption[]
}


function formatDate(date: Date) {
    return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(date))
}


function formatPrice(price: number) {
    if (price === 0) return 'رایگان'
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}


export default function EventCard({ event }: { event: EventWithTickets }) {
    const minPrice = Math.min(...event.tickets.map(t => t.price))
    const totalAvailable = event.tickets.reduce((sum, t) => sum + t.available, 0)

    return (
        <div className="card hover:shadow-lg transition-shadow duration-200 flex flex-col gap-4">


            {/* Header */}
            <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-bold text-surface-900 leading-snug">
                    {event.title}
                </h2>
                <span className="badge badge-brand shrink-0">
                    {formatPrice(minPrice)}
                </span>
            </div>


            {/* Description */}
            <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
                {event.description}
            </p>


            {/* Meta */}
            <div className="flex flex-col gap-1.5 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <span>📅</span>
                    <span>{formatDate(event.date)}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span>🎟</span>
                    <span>{totalAvailable} ظرفیت باقی‌مانده</span>
                </div>
            </div>


            {/* Ticket Types */}
            <div className="flex gap-2 flex-wrap">
                {event.tickets.map(ticket => (
                    <span key={ticket.id} className="badge badge-brand text-xs">
                        {ticket.label}
                    </span>
                ))}
            </div>


            {/* Actions */}
            <div className="flex gap-2 mt-auto pt-2 border-t border-surface-100">
                <Link href={`/events/${event.id}`} className="btn btn-secondary flex-1 text-sm">
                    جزئیات
                </Link>
                <Link href={`/events/${event.id}/register/simple`} className="btn btn-primary flex-1 text-sm">
                    ثبت‌نام سریع
                </Link>
            </div>

        </div>
    )
}