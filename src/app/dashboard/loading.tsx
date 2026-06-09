import Skeleton from '@/components/ui/Skeleton'

export default function DashboardLoading() {
    return (
        <div>
            {/* Header */}
            <div className="mb-8">
                <Skeleton className="h-9 w-56 mb-2" />
                <Skeleton className="h-4 w-40" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="card flex items-center gap-4">
                        <Skeleton className="w-12 h-12 rounded-xl shrink-0" />
                        <div className="flex flex-col gap-2 flex-1">
                            <Skeleton className="h-3 w-20" />
                            <Skeleton className="h-7 w-16" />
                        </div>
                    </div>
                ))}
            </div>

            {/* List */}
            <div className="flex flex-col gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="card flex flex-col gap-3">
                        <div className="flex justify-between">
                            <Skeleton className="h-5 w-2/3" />
                            <Skeleton className="h-5 w-20 rounded-full" />
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {Array.from({ length: 4 }).map((_, j) => (
                                <Skeleton key={j} className="h-10" />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}