import { UseFormReturn } from 'react-hook-form'
import Button from '@/components/ui/Button'
import { FullRegistrationInput } from '@/lib/validations/registration'
// import { TicketOption } from '@prisma/client'
import { TicketOption } from '@/generated/prisma/client'

interface Props {
    form: UseFormReturn<FullRegistrationInput>
    tickets: TicketOption[]
    onNext: () => void
    onBack: () => void
}

function formatPrice(price: number) {
    if (price === 0) return 'رایگان'
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}

export default function Step2TicketSelection({ form, tickets, onNext, onBack }: Props) {
    const { register, watch, setValue, formState: { errors } } = form

    const selectedType = watch('ticketType')
    const ticketCount = watch('ticketCount') || 1
    const selectedTicket = tickets.find(t => t.type === selectedType)


    return (
        <div className="flex flex-col gap-4">
            <div className="mb-2">
                <h2 className="text-lg font-bold">انتخاب بلیط</h2>
                <p className="text-sm text-gray-500">نوع و تعداد بلیط رو مشخص کن</p>
            </div>

            {/* Ticket Type */}
            <div className="flex flex-col gap-2">
                <label className="label">نوع بلیط</label>
                {tickets.map(ticket => (
                    <label
                        key={ticket.id}
                        className={`flex items-center justify-between p-4 border-2 rounded-lg cursor-pointer transition-all ${selectedType === ticket.type
                                ? 'border-brand-500 bg-brand-50'
                                : 'border-surface-200 hover:border-brand-300'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <input
                                type="radio"
                                value={ticket.type}
                                className="accent-brand-600"
                                {...register('ticketType')}
                            />
                            <div>
                                <p className="font-semibold text-sm">{ticket.label}</p>
                                <p className="text-xs text-gray-400">{ticket.available} ظرفیت باقی‌مانده</p>
                            </div>
                        </div>

                        <span className="font-bold text-brand-600 text-sm">{formatPrice(ticket.price)}</span>

                    </label>
                ))}
                {errors.ticketType && (<p className="error-message">{errors.ticketType.message}</p>)}
            </div>
            

            {/* Ticket Count */}
            {selectedTicket && (
                <div className="flex flex-col gap-2">
                    <label className="label">تعداد بلیط</label>
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={() => setValue('ticketCount', Math.max(1, ticketCount - 1))}
                            className="w-10 h-10 rounded-full border-2 border-surface-200 flex items-center justify-center font-bold text-lg hover:border-brand-400 transition-colors"
                        >
                            −
                        </button>
                        <span className="text-xl font-bold w-8 text-center">{ticketCount}</span>
                        <button
                            type="button"
                            onClick={() => setValue('ticketCount', Math.min(5, ticketCount + 1))}
                            className="w-10 h-10 rounded-full border-2 border-surface-200 flex items-center justify-center font-bold text-lg hover:border-brand-400 transition-colors"
                        >
                            +
                        </button>
                    </div>
                    {errors.ticketCount && (
                        <p className="error-message">{errors.ticketCount.message}</p>
                    )}

                    {/* Price Preview */}
                    <div className="p-3 bg-surface-50 rounded-lg text-sm">
                        <span className="text-gray-500">جمع کل: </span>
                        <span className="font-bold text-brand-600">
                            {formatPrice(selectedTicket.price * ticketCount)}
                        </span>
                    </div>
                </div>
            )}

            <div className="flex gap-3 mt-2">
                <Button variant="secondary" className="flex-1" onClick={onBack}>
                    → مرحله قبل
                </Button>
                <Button variant="primary" className="flex-1" onClick={onNext}>
                    مرحله بعد ←
                </Button>
            </div>
        </div>
    )
}