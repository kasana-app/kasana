import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana ProgressBar Component (Molecule)
 *
 * Step-based progress indicator for onboarding and multi-step flows.
 * Shows progress as a series of segments that fill from left to right.
 *
 * Based on prototype: kasana-registration.jsx lines 96-110
 *
 * @example
 * <ProgressBar current={2} total={5} />
 * <ProgressBar current={3} total={4} size="lg" />
 */

const progressBarVariants = cva('flex gap-1.5', {
    variants: {
        size: {
            sm: 'gap-1',
            md: 'gap-1.5',
            lg: 'gap-2',
        },
    },
    defaultVariants: {
        size: 'md',
    },
});

const segmentVariants = cva(
    'h-1 flex-1 rounded-full transition-all duration-300',
    {
        variants: {
            size: {
                sm: 'h-0.5',
                md: 'h-1',
                lg: 'h-1.5',
            },
        },
        defaultVariants: {
            size: 'md',
        },
    },
);

export interface ProgressBarProps
    extends
        React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof progressBarVariants> {
    /**
     * Current step (1-indexed)
     */
    current: number;

    /**
     * Total number of steps
     */
    total: number;

    /**
     * Color for completed segments
     */
    completedColor?: string;

    /**
     * Color for incomplete segments
     */
    incompleteColor?: string;
}

export const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
    (
        {
            current,
            total,
            size,
            completedColor = 'bg-terracotta-500',
            incompleteColor = 'bg-stone-300 dark:bg-stone-700',
            className,
            ...props
        },
        ref,
    ) => {
        // Ensure current is within bounds
        const normalizedCurrent = Math.max(0, Math.min(current, total));

        return (
            <div
                ref={ref}
                className={cn(progressBarVariants({ size }), className)}
                role="progressbar"
                aria-valuenow={normalizedCurrent}
                aria-valuemin={0}
                aria-valuemax={total}
                aria-label={`Step ${normalizedCurrent} of ${total}`}
                {...props}
            >
                {Array.from({ length: total }).map((_, index) => {
                    const isCompleted = index < normalizedCurrent;

                    return (
                        <div
                            key={index}
                            className={cn(
                                segmentVariants({ size }),
                                isCompleted ? completedColor : incompleteColor,
                            )}
                            aria-label={
                                isCompleted
                                    ? `Step ${index + 1} completed`
                                    : `Step ${index + 1} incomplete`
                            }
                        />
                    );
                })}
            </div>
        );
    },
);

ProgressBar.displayName = 'ProgressBar';
