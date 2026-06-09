import { prisma } from "@/lib/db";
import EventCard from "@/components/ui/EventCard";


export default async function Home() {
  const events = await prisma.event.findMany({
    include: { tickets: true },
    orderBy: { date: 'asc' }
  })

  return (
    <main className="">

      <div className="">


        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-surface-900 mb-3">
            رویدادهای پیش‌رو 🎯
          </h1>
          <p className="text-gray-500 text-lg">
            رویداد مورد علاقه‌ات رو پیدا کن و ثبت‌نام کن
          </p>
        </div>

        {/* Events Grid */}
        {events.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">📭</p>
            <p>رویدادی یافت نشد</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>

    </main>
  );
}
