import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react';
import * as React from 'react';
import { useState } from 'react';

/**
 * Kasana Input Component (Atom)
 *
 * Text input field following Kasana prototype conventions:
 * - Optional left icon
 * - Password toggle for password fields
 * - Rounded-xl corners (not rounded-md)
 * - Stone-800 background in dark mode
 * - Border only shown on error
 *
 * @example
 * <Input icon={Mail} type="email" placeholder="Email address" />
 * <Input icon={Lock} type="password" placeholder="Password" />
 * <Input type="text" placeholder="No icon" error="Error message" />
 */

const inputVariants = cva(
    'w-full rounded-xl font-body text-base outline-none transition-all duration-200 placeholder:text-stone-500 dark:placeholder:text-stone-500 disabled:cursor-not-allowed disabled:opacity-50',
    {
        variants: {
            variant: {
                default:
                    'border-2 border-transparent bg-stone-100 text-stone-900 focus:border-terracotta-600 dark:bg-stone-800 dark:text-stone-100 dark:focus:border-terracotta-500',
                error: 'border-2 border-terracotta-500 bg-stone-100 text-stone-900 dark:bg-stone-800 dark:text-stone-100',
            },
            hasIcon: {
                true: 'pl-12 pr-4 py-3.5',
                false: 'px-4 py-3.5',
            },
            hasPasswordToggle: {
                true: 'pr-12',
                false: '',
            },
        },
        defaultVariants: {
            variant: 'default',
            hasIcon: false,
            hasPasswordToggle: false,
        },
    },
);

export interface InputProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'size'
> {
    /**
     * Icon component from lucide-react to display on the left
     */
    icon?: LucideIcon;

    /**
     * Error message to display (also applies error variant)
     */
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, icon: Icon, error, type = 'text', ...props }, ref) => {
        const [showPassword, setShowPassword] = useState(false);
        const isPassword = type === 'password';
        const actualType = isPassword && showPassword ? 'text' : type;

        return (
            <div className="relative w-full">
                {Icon && (
                    <div className="absolute top-1/2 left-4 -translate-y-1/2">
                        <Icon size={20} className="text-stone-500" />
                    </div>
                )}
                <input
                    ref={ref}
                    type={actualType}
                    data-slot="input"
                    className={cn(
                        inputVariants({
                            variant: error ? 'error' : 'default',
                            hasIcon: !!Icon,
                            hasPasswordToggle: isPassword,
                        }),
                        className,
                    )}
                    aria-invalid={error ? true : undefined}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute top-1/2 right-4 -translate-y-1/2"
                        tabIndex={-1}
                    >
                        {showPassword ? (
                            <EyeOff size={20} className="text-stone-500" />
                        ) : (
                            <Eye size={20} className="text-stone-500" />
                        )}
                    </button>
                )}
                {error && (
                    <p className="mt-1.5 ml-1 text-sm text-terracotta-400">
                        {error}
                    </p>
                )}
            </div>
        );
    },
);

Input.displayName = 'Input';
