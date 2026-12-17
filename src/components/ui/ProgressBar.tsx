interface ProgressBarProps {
  value: number;
  max?: number;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({ value, max = 1, showLabel = false, className = '' }: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="relative w-full h-2 bg-sand rounded-full overflow-hidden" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full bg-olive transition-all duration-slow ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex items-center justify-between mt-2 quiz-progress">
          <span className="quiz-counter">
            <span className="quiz-counter-current">{Math.round(percentage)}</span>
            <span className="quiz-counter-total">%</span>
          </span>
        </div>
      )}
    </div>
  );
}

interface QuizProgressProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export function QuizProgress({ currentStep, totalSteps, className = '' }: QuizProgressProps) {
  const percentage = (currentStep / totalSteps) * 100;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex-1">
        <div className="relative w-full h-2 bg-sand rounded-full overflow-hidden" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="h-full bg-olive transition-all duration-slow ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
      <div className="quiz-counter flex-shrink-0">
        <span className="quiz-counter-current font-playfair text-olive">{currentStep}</span>
        <span className="quiz-counter-total text-charcoal/40">/{totalSteps}</span>
      </div>
    </div>
  );
}