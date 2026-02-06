import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana Textarea Component (Atom)
 *
 * Multi-line text input with Kasana styling, error states, and auto-resize option.
 * Uses Plus Jakarta Sans font (body) and Kasana design tokens.
 *
 * @example
 * <Textarea placeholder="Task notes..." />
 * <Textarea error="Description is required" />
 * <Textarea rows={5} />
 */

const textareaVariants = cva(
    'flex w-full rounded-md border bg-transparent px-3 py-2 font-body text-base shadow-xs transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50 resize-y',
    {
        variants: {
            variant: {
                default:
                    'border-input focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                error: 'border-destructive ring-destructive/20 dark:ring-destructive/40 focus-visible:border-destructive focus-visible:ring-destructive/30',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    },
);

export interface TextareaProps
    extends
        React.TextareaHTMLAttributes<HTMLTextAreaElement>,
        VariantProps<typeof textareaVariants> {
    /**
     * Error message to display (also applies error variant)
     */
    error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, variant, error, rows = 4, ...props }, ref) => {
        return (
            <div className="w-full">
                <textarea
                    ref={ref}
                    data-slot="textarea"
                    rows={rows}
                    className={cn(
                        textareaVariants({
                            variant: error ? 'error' : variant,
                        }),
                        className,
                    )}
                    aria-invalid={error ? true : undefined}
                    {...props}
                />
                {error && (
                    <p className="mt-1.5 text-sm text-destructive">{error}</p>
                )}
            </div>
        );
    },
);

Textarea.displayName = 'Textarea';
