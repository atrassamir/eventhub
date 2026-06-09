type Step = { label: string }

interface StepIndicatorProps {
    steps: Step[]
    currentStep: number
}


export default function StepIndicator({ steps, currentStep} : StepIndicatorProps) {

    return (
        <div className="flex items-center justify-center mb-8">
            { steps.map((step, index) => {
                const stepNumber = index + 1;
                const isDone = stepNumber < currentStep;
                const isActive = stepNumber === currentStep;

                return (
                    <div key={index} className="flex items-center">

                        {/* Dot */}
                        <div className="flex flex-col items-center gap-1">
                            <div
                                className={`step-dot ${isDone
                                        ? 'step-dot-done'
                                        : isActive
                                            ? 'step-dot-active'
                                            : 'step-dot-pending'
                                    }`}
                            >
                                {isDone ? '✓' : stepNumber}
                            </div>
                            <span className={`text-xs ${isActive ? 'text-brand-600 font-semibold' : 'text-gray-400'}`}>
                                {step.label}
                            </span>
                        </div>

                        {/* Line */}
                        {index < steps.length - 1 && (
                            <div
                                className={`step-line mb-4 ${isDone ? 'step-line-done' : 'step-line-pending'
                                    }`}
                            />
                        )}

                    </div>
                )
            })}
        </div>
    )
}