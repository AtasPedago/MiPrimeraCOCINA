import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'terracotta' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      children,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 font-dm heading-sm rounded-xl transition-all duration-normal ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = {
      primary: 'bg-olive text-white hover:bg-olive/90 active:scale-[0.98] focus-visible:ring-olive',
      secondary: 'bg-white text-olive border-2 border-olive hover:bg-olive/5 active:scale-[0.98] focus-visible:ring-olive',
      terracotta: 'bg-terracotta text-white hover:bg-terracotta/90 active:scale-[0.98] focus-visible:ring-terracotta',
      ghost: 'bg-transparent text-charcoal hover:bg-sand active:scale-[0.98] focus-visible:ring-charcoal',
    };

    const sizeClasses = {
      sm: 'px-4 py-2.5 text-sm',
      md: 'px-6 py-3.5',
      lg: 'px-8 py-4 text-lg',
      xl: 'px-10 py-5 text-xl',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
        )}
        <span>{children}</span>
      </button>
    );
  }
);

Button.displayName = 'Button';