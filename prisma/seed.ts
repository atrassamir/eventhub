import 'dotenv/config'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../src/generated/prisma/client'


function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL!
  const adapter = new PrismaBetterSqlite3({ url: connectionString })
  return new PrismaClient({ adapter })
}

const prisma = createPrismaClient()


async function main() {
    console.log('🌱 Seeding...')

    // پاک کردن داده‌های قبلی
    await prisma.registration.deleteMany()
    await prisma.ticketOption.deleteMany()
    await prisma.event.deleteMany()

    // رویداد ۱
    await prisma.event.create({
        data: {
            title: 'کنفرانس توسعه‌دهندگان ایران ۱۴۰۴',
            description: 'بزرگترین گردهمایی توسعه‌دهندگان ایرانی با حضور متخصصان برتر در حوزه‌های React، Next.js، و هوش مصنوعی.',
            date: new Date('2025-09-15T09:00:00'),
            location: 'تهران، مرکز همایش‌های بین‌المللی',
            tickets: {
                create: [
                    { type: 'FREE', label: 'بلیط رایگان', price: 0, available: 100 },
                    { type: 'STANDARD', label: 'بلیط عادی', price: 250000, available: 200 },
                    { type: 'VIP', label: 'بلیط VIP', price: 750000, available: 50 },
                ]
            }
        }
    })


    // رویداد ۲
    await prisma.event.create({
        data: {
            title: 'کارگاه Next.js 15 و App Router',
            description: 'کارگاه عملی یک‌روزه برای یادگیری عمیق Next.js 15، Server Components، و Server Actions.',
            date: new Date('2025-08-20T10:00:00'),
            location: 'اصفهان، پارک علم و فناوری',
            tickets: {
                create: [
                    { type: 'STANDARD', label: 'بلیط عادی', price: 180000, available: 60 },
                    { type: 'VIP', label: 'بلیط VIP', price: 450000, available: 20 },
                ]
            }
        }
    })


    // رویداد ۳
    await prisma.event.create({
        data: {
            title: 'meetup ماهانه React تهران',
            description: 'جلسه ماهانه جامعه React تهران. ارائه‌های کوتاه، شبکه‌سازی، و گفتگو درباره آخرین تغییرات اکوسیستم.',
            date: new Date('2025-07-25T18:00:00'),
            location: 'تهران، کافه‌کتاب آینده',
            tickets: {
                create: [
                    { type: 'FREE', label: 'ورود رایگان', price: 0, available: 80 },
                ]
            }
        }
    })


    console.log('✅ Done!')
}

main().catch(console.error).finally(() => prisma.$disconnect())