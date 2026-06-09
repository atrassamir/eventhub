import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1">
        {label && ( <label htmlFor={inputId} className="label"> {label} </label> )}
        <input
          ref={ref}
          id={inputId}
          className={`input ${error ? 'input-error' : ''} ${className}`}
          {...props}
        />
        {hint && !error && ( <p className="text-xs text-gray-400">{hint}</p> )}
        {error && ( <p className="error-message">{error}</p> )}
      </div>
    )
  }
)

Input.displayName = 'Input'
export default Input