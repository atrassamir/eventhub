interface StatsCardProps {
    icon: string
    label: string
    value: string | number
    sub?: string
}


export default function StatsCard({ icon, label, value, sub }: StatsCardProps) {
    return (
        <div className="card flex items-center gap-4">
            <div className="text-3xl w-12 h-12 flex items-center justify-center bg-brand-50 rounded-xl shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                <p className="text-2xl font-bold text-surface-900">{value}</p>
                {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
            </div>
        </div>
    )
}