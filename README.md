# 🎯 EventHub

اپلیکیشن ثبت‌نام آنلاین رویداد ساخته شده با **Next.js 15**، **Prisma**، و **Tailwind CSS v4**.

---

## ✨ امکانات

- مشاهده لیست رویدادها و جزئیات هر رویداد
- **ثبت‌نام سریع** با فرم ساده (نام، ایمیل، موبایل)
- **ثبت‌نام کامل** با فرم چندمرحله‌ای (اطلاعات شخصی، انتخاب بلیط، تأیید نهایی)
- داشبورد مدیریت ثبت‌نام‌ها با آمار کلی
- پشتیبانی از **PWA** — قابل نصب روی موبایل و دسکتاپ
- پشتیبانی از حالت آفلاین

---

## 🛠 Stack فنی

| لایه | ابزار |
|------|-------|
| Framework | Next.js 15 (App Router) |
| زبان | TypeScript |
| استایل | Tailwind CSS v4 + Custom Theme |
| فرم | React Hook Form + Zod |
| دیتابیس | SQLite + Prisma ORM |
| PWA | next-pwa |

---

## 📁 ساختار پروژه

```
src/
├── app/
│   ├── layout.tsx                        # Root layout + metadata
│   ├── page.tsx                          # صفحه اصلی - لیست رویدادها
│   ├── manifest.ts                       # PWA manifest
│   ├── loading.tsx                       # Skeleton صفحه اصلی
│   ├── error.tsx                         # Global error boundary
│   ├── not-found.tsx                     # صفحه 404
│   ├── offline/page.tsx                  # صفحه آفلاین
│   ├── dashboard/
│   │   ├── page.tsx                      # داشبورد ثبت‌نام‌ها
│   │   └── loading.tsx
│   └── events/[id]/
│       ├── page.tsx                      # جزئیات رویداد
│       ├── loading.tsx
│       ├── error.tsx
│       └── register/
│           ├── simple/page.tsx           # فرم ساده
│           └── full/page.tsx             # فرم چندمرحله‌ای
│
├── components/
│   ├── layout/
│   │   └── Header.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── EventCard.tsx
│   │   ├── StepIndicator.tsx
│   │   ├── Skeleton.tsx
│   │   ├── StatsCard.tsx
│   │   └── RegistrationRow.tsx
│   └── forms/
│       ├── SimpleRegistrationForm.tsx
│       ├── FullRegistrationForm.tsx
│       └── steps/
│           ├── Step1PersonalInfo.tsx
│           ├── Step2TicketSelection.tsx
│           └── Step3Confirm.tsx
│
├── lib/
│   ├── db.ts                             # Prisma client (singleton)
│   ├── actions/
│   │   └── registration.ts              # Server Actions
│   └── validations/
│       └── registration.ts              # Zod schemas
│
└── types/
    └── index.ts                          # TypeScript types
```

---

## 🚀 راه‌اندازی پروژه

### ۱. پیش‌نیازها

- Node.js نسخه ۱۸ یا بالاتر
- npm یا yarn

### ۲. نصب dependencies

```bash
git clone https://github.com/your-username/eventhub.git
cd eventhub
npm install
```

### ۳. تنظیم متغیرهای محیطی

فایل `.env` رو در root پروژه بساز:

```env
DATABASE_URL="file:./prisma/dev.db"
```

### ۴. راه‌اندازی دیتابیس

**اجرای migration (ساخت جداول):**

```bash
npx prisma migrate dev --name init
```

**Generate کردن Prisma Client:**

```bash
npx prisma generate
```

**بارگذاری داده‌های اولیه (Seed):**

```bash
npx prisma db seed
```

این دستور ۳ رویداد نمونه با بلیط‌های مختلف در دیتابیس ایجاد می‌کنه.

### ۵. اجرا در محیط development

```bash
npm run dev
```

اپ روی [http://localhost:3000](http://localhost:3000) در دسترسه.

---

## 🗄 مدیریت دیتابیس

### مشاهده دیتابیس با Prisma Studio

```bash
npx prisma studio
```

رابط گرافیکی روی [http://localhost:5555](http://localhost:5555) باز می‌شه.

### Reset کامل دیتابیس

```bash
npx prisma migrate reset
```

این دستور دیتابیس رو پاک می‌کنه، migration ها رو دوباره اجرا می‌کنه، و seed رو هم اجرا می‌کنه.

### اعمال تغییرات schema در development

هر بار که `prisma/schema.prisma` رو تغییر دادی:

```bash
npx prisma migrate dev --name توضیح-تغییر
```

### اعمال migration در production

```bash
npx prisma migrate deploy
```

---

## 📦 Build و استقرار

### Build گرفتن

```bash
npm run build
```

### اجرا در محیط production

```bash
npm run start
```


## 📱 نصب PWA

بعد از باز کردن اپ در مرورگر Chrome یا Safari:

- **Android:** منوی مرورگر ← «افزودن به صفحه اصلی»
- **iOS:** دکمه Share ← «Add to Home Screen»
- **دسکتاپ Chrome:** آیکون نصب در آدرس‌بار

---

## 🧩 مفاهیم پوشش داده شده

- **App Router** و ساختار فایل‌محور Next.js 15
- **Server Components** و **Client Components**
- **Server Actions** برای مدیریت فرم‌ها بدون API route
- **Dynamic Routes** با `[id]`
- **Loading UI** با `loading.tsx` و React Suspense
- **Error Boundaries** با `error.tsx`
- **Metadata API** برای SEO داینامیک
- **React Hook Form** + **Zod** برای validation دو لایه
- **فرم چندمرحله‌ای** با مدیریت state پیشرفته
- **Prisma ORM** با SQLite — مدل‌ها، migration، seed
- **Prisma Transaction** برای عملیات atomic
- **Tailwind CSS v4** با `@theme` و کلاس‌های سفارشی
- **PWA** با service worker، manifest، و offline fallback

---

## 📄 لایسنس

MIT