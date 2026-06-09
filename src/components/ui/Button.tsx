import type { ButtonHTMLAttributes } from "react";

type Variant = 'primary' | 'secondary' | 'accent'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant: Variant
    size?: Size
    loading?: boolean
}

const sizeClasses: Record<Size, string> = {
    sm: 'text-sm px-3 py-1.5',
    md: '',
    lg: 'text-base px-6 py-3'
}

export default function Button({
    variant = 'primary',
    size = 'md',
    loading = false,
    children,
    className = '',
    disabled,
    ...props
}: ButtonProps) {
    return (
        <button
            className={`btn btn-${variant} ${sizeClasses[size]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading && (<span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />)}
            {children}
        </button>
    )
}