import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

export interface RadioOptionProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

export const RadioOption = forwardRef<HTMLInputElement, RadioOptionProps>(
  ({ label, description, icon, className = '', id, ...props }, ref) => {
    const inputId = id || `radio-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <label
        className={`relative flex items-start gap-4 p-4 sm:p-5 rounded-xl border-2 border-sand bg-white cursor-pointer transition-all duration-fast has-[:checked]:border-olive has-[:checked]:bg-olive/5 has-[:checked]:shadow-card ${className}`}
        htmlFor={inputId}
      >
        <input
          ref={ref}
          type="radio"
          id={inputId}
          className="absolute opacity-0 pointer-events-none"
          {...props}
        />
        <span
          className="relative flex-shrink-0 w-5 h-5 rounded-full border-2 border-sand transition-all duration-fast after:content-[''] after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:w-2 after:h-2 after:rounded-full after:bg-olive after:opacity-0 after:scale-0 peer-checked:border-olive peer-checked:after:opacity-100 peer-checked:after:scale-100"
          aria-hidden="true"
        />
        <div className="flex-1 min-w-0">
          <span className="block font-dm body text-charcoal">{label}</span>
          {description && (
            <span className="block mt-1 font-lato body-sm text-charcoal/60">{description}</span>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 text-olive" aria-hidden="true">
            {icon}
          </div>
        )}
      </label>
    );
  }
);

RadioOption.displayName = 'RadioOption';