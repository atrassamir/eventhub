import Link from "next/link";


export default function Header() {

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-surface-200">
            <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">

                <Link href="/" className="flex items-center gap-2 font-bold text-xl text-brand-700">
                    <span className="text-2xl">🎯</span>
                    <span>EventHub</span>
                </Link>

                <nav className="flex items-center gap-2">
                    <Link
                        href="/"
                        className="px-4 py-2 rounded-lg text-sm font-medium text-surface-800 hover:bg-surface-100 transition-colors"
                    >
                        رویدادها
                    </Link>
                    <Link href="/dashboard" className="btn btn-primary text-sm">  ثبت نام های من </Link>
                </nav>

            </div>
        </header>
    )
}