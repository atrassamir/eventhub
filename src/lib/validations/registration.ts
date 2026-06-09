import { z } from "zod";


export const simpleRegistrationSchema = z.object({
    fullName: z
        .string()
        .min(3, 'نام باید حداقل ۳ کاراکتر باشد')
        .max(50, 'نام نباید بیشتر از ۵۰ کاراکتر باشد'),
    email: z
        .string()
        .email('ایمیل معتبر وارد کنید'),
    phone: z
        .string()
        .regex(/^09[0-9]{9}$/, 'شماره موبایل معتبر وارد کنید (مثال: 09123456789)'),
})


export type SimpleRegistrationInput = z.infer<typeof simpleRegistrationSchema>



export const step1Schema = z.object({
        fullName: z
        .string()
        .min(3, 'نام باید حداقل ۳ کاراکتر باشد')
        .max(50, 'نام نباید بیشتر از ۵۰ کاراکتر باشد'),
    email: z
        .string()
        .email('ایمیل معتبر وارد کنید'),
    phone: z
        .string()
        .regex(/^09[0-9]{9}$/, 'شماره موبایل معتبر وارد کنید (مثال: 09123456789)'),
    city: z
        .string()
        .min(2, 'نام شهر را درست وارد کنید')
})

export const step2Schema = z.object({
    ticketType: z.enum(['FREE', 'STANDARD', 'VIP'], { message: 'نوع بلیط را انتخاب کنید'}),
    ticketCount: z
        .number()
        .min(1)
        .max(5)
})

export const fullRegistrationSchema = step1Schema.merge(step2Schema)

export type Step1Input = z.infer<typeof step1Schema>
export type Step2Input = z.infer<typeof step2Schema>
export type FullRegistrationInput = z.infer<typeof fullRegistrationSchema>