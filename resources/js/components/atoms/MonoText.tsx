import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana MonoText Component (Atom)
 *
 * Uses JetBrains Mono font (--font-mono) for numbers, stats, streaks, and timers.
 * Provides visual consistency for numeric/technical content.
 *
 * @example
 * <MonoText>14</MonoText>
 * <MonoText size="lg">🔥 30</MonoText>
 * <MonoText size="sm" variant="muted">10:45 AM</MonoText>
 */

const monoTextVariants = cva('font-mono tabular-nums', {
    variants: {
        size: {
            xs: 'text-xs', // 12px - Small timers, counters
            sm: 'text-sm', // 14px - Timestamps, small stats
            base: 'text-base', // 16px - Default mono text
            lg: 'text-lg', // 18px - Emphasized numbers
            xl: 'text-xl', // 20px - Large stats
            '2xl': 'text-2xl', // 24px - Big numbers
            '3xl': 'text-3xl', // 30px - Feature stats
            '4xl': 'text-4xl', // 36px - Hero numbers
            '5xl': 'text-5xl', // 48px - Celebration numbers (streak)
        },
        weight: {
            normal: 'font-normal', // 400
            medium: 'font-medium', // 500
            semibold: 'font-semibold', // 600
        },
        variant: {
            default: 'text-foreground',
            muted: 'text-muted-foreground',
            primary: 'text-terracotta-500',
            secondary: 'text-sage-400',
            streak: 'text-[#f59e0b]',
            xp: 'text-sage-400',
            'level-up': 'text-terracotta-400',
        },
    },
    defaultVariants: {
        size: 'base',
        weight: 'normal',
        variant: 'default',
    },
});

export interface MonoTextProps
    extends
        Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
        VariantProps<typeof monoTextVariants> {
    /**
     * HTML element to render (defaults to <span>)
     */
    as?: 'span' | 'div' | 'p';

    /**
     * Content to display (typically numbers or technical text)
     */
    children: React.ReactNode;
}

export function MonoText({
    size,
    weight,
    variant,
    as = 'span',
    className,
    children,
    ...props
}: MonoTextProps) {
    const Component = as;

    return (
        <Component
            className={cn(
                monoTextVariants({ size, weight, variant }),
                className,
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
