import { UseFormReturn } from 'react-hook-form'
import Button from '@/components/ui/Button'
import { FullRegistrationInput } from '@/lib/validations/registration'
import { TicketOption } from '@/generated/prisma/client' 

interface Props {
    form: UseFormReturn<FullRegistrationInput>
    tickets: TicketOption[]
    onBack: () => void
    onSubmit: () => void
    isPending: boolean
    serverError: string | null
}

function formatPrice(price: number) {
    if (price === 0) return 'رایگان'
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}

export default function Step3Confirm({ form, tickets, onBack, onSubmit, isPending, serverError }: Props) {
    const data = form.getValues()
    const selectedTicket = tickets.find(t => t.type === data.ticketType)
    const totalPrice = (selectedTicket?.price ?? 0) * (data.ticketCount ?? 1)

    const rows = [
        { label: 'نام و نام خانوادگی', value: data.fullName },
        { label: 'ایمیل', value: data.email },
        { label: 'موبایل', value: data.phone },
        { label: 'شهر', value: data.city },
        { label: 'نوع بلیط', value: selectedTicket?.label ?? '—' },
        { label: 'تعداد بلیط', value: String(data.ticketCount) },
        { label: 'مبلغ کل', value: formatPrice(totalPrice) },
    ]

    return (
        <div className="flex flex-col gap-4">
            <div className="mb-2">
                <h2 className="text-lg font-bold">تأیید نهایی</h2>
                <p className="text-sm text-gray-500">اطلاعات رو بررسی کن و ثبت‌نام کن</p>
            </div>

            {/* Summary */}
            <div className="card bg-surface-50 border-surface-200 p-0 overflow-hidden">
                {rows.map((row, i) => (
                    <div
                        key={i}
                        className={`flex justify-between items-center px-4 py-3 text-sm ${i < rows.length - 1 ? 'border-b border-surface-200' : 'bg-brand-50 font-bold' }`}
                    >
                        <span className="text-gray-500">{row.label}</span>
                        <span className="text-surface-900">{row.value}</span>
                    </div>
                ))}
            </div>

            {serverError && (<div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-error">⚠️ {serverError}</div>)}

            <div className="flex gap-3 mt-2">
                <Button variant="secondary" className="flex-1" onClick={onBack} disabled={isPending}>
                    → مرحله قبل
                </Button>
                <Button variant="primary" className="flex-1" loading={isPending} onClick={onSubmit}>
                    تأیید و ثبت‌نام 🎟
                </Button>
            </div>
        </div>
    )
}