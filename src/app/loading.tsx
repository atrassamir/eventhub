import { EventCardSkeleton } from '@/components/ui/Skeleton'

export default function HomeLoading() {
  return (
    <div>
      <div className="text-center mb-12">
        <div className="h-10 w-64 bg-surface-200 rounded-lg animate-pulse mx-auto mb-3" />
        <div className="h-5 w-48 bg-surface-200 rounded-lg animate-pulse mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <EventCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}