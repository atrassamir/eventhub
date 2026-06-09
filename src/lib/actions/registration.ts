'use server'

import { prisma } from "@/lib/db"
import { simpleRegistrationSchema, fullRegistrationSchema } from "@/lib/validations/registration"


export type ActionResult = {
    success: boolean
    message: string
    registrationId?: string
}


export async function simpleRegisterAction(eventId: string, formData: unknown): Promise<ActionResult> {

    const parsed = simpleRegistrationSchema.safeParse(formData)

    if (!parsed.success) {
        const firstError = parsed.error?.message ?? 'اطلاعات نامعتبر'
        return { success: false, message: firstError }
    }

    const { fullName, email, phone } = parsed.data



    try {
        // ─── ۲. Check event exists ───
        const event = await prisma.event.findUnique({
            where: { id: eventId },
        })

        if (!event) {
            return { success: false, message: 'رویداد یافت نشد' }
        }

        // ─── ۳. Check duplicate ───
        const existing = await prisma.registration.findFirst({
            where: { eventId, email },
        })

        if (existing) {
            return { success: false, message: 'این ایمیل قبلاً ثبت‌نام کرده' }
        }

        // ─── ۴. Save ───
        const registration = await prisma.registration.create({
            data: {
                eventId,
                fullName,
                email,
                phone,
                type: 'SIMPLE',
                status: 'CONFIRMED',
            },
        })

        return {
            success: true,
            message: 'ثبت‌نام با موفقیت انجام شد!',
            registrationId: registration.id,
        }
    } catch (error) {
        console.error('Registration error:', error)
        return { success: false, message: 'خطای سرور. لطفاً دوباره تلاش کنید' }
    }
}



export async function fullRegisterAction(eventId: string, formData: unknown): Promise<ActionResult> {

    // ─── ۱. Validate ───
    const parsed = fullRegistrationSchema.safeParse(formData)
    if (!parsed.success) {
        const firstError = parsed.error.errors[0]?.message ?? 'اطلاعات نامعتبر'
        return { success: false, message: firstError }
    }


    const { fullName, email, phone, city, ticketType, ticketCount } = parsed.data


    try {

        // ─── ۲. Check event + ticket ───
        const ticket = await prisma.ticketOption.findFirst({
            where: { eventId, type: ticketType },
        })

        if (!ticket) return { success: false, message: 'بلیط انتخابی یافت نشد' }
        if (ticket.available < ticketCount)  return { success: false, message: 'ظرفیت کافی وجود ندارد' }


        // ─── ۳. Check duplicate ───
        const existing = await prisma.registration.findFirst({
            where: { eventId, email },
        })
        if (existing) return { success: false, message: 'این ایمیل قبلاً ثبت‌نام کرده' }


        // ─── ۴. Transaction: ذخیره + کاهش ظرفیت ───
        const totalPrice = ticket.price * ticketCount

        const registration = await prisma.$transaction(async (tx) => {
            const reg = await tx.registration.create({
                data: {
                    eventId,
                    ticketId: ticket.id,
                    fullName,
                    email,
                    phone,
                    city,
                    // ticketType,
                    ticketCount,
                    totalPrice,
                    type: 'FULL',
                    status: 'CONFIRMED',
                },
            })
            await tx.ticketOption.update({
                where: { id: ticket.id },
                data: { available: { decrement: ticketCount } },
            })

            return reg
        })
        
        return { success: true, message: 'ثبت‌نام کامل موفق!', registrationId: registration.id }
    } catch (error) {
        console.error(error)
        return { success: false, message: 'خطای سرور. لطفاً دوباره تلاش کنید' }
    }
}