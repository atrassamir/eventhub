import Skeleton from '@/components/ui/Skeleton'

export default function SimpleRegisterLoading() {
  return (
    <div className="max-w-lg mx-auto">
      <Skeleton className="h-4 w-40 mb-6" />
      <div className="card flex flex-col gap-4">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-64" />
        <div className="flex flex-col gap-4 mt-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
        <Skeleton className="h-10 w-full mt-2" />
      </div>
    </div>
  )
}