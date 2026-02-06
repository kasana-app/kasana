import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana Text Component (Atom)
 *
 * Uses Plus Jakarta Sans font (--font-body) for all body text.
 * Provides consistent text sizing, colors, and weights throughout the app.
 *
 * @example
 * <Text>Default body text</Text>
 * <Text size="sm" variant="muted">Secondary information</Text>
 * <Text size="lg" weight="semibold">Emphasized text</Text>
 */

const textVariants = cva('font-body', {
    variants: {
        size: {
            xs: 'text-xs', // 12px - Captions, timestamps
            sm: 'text-sm', // 14px - Secondary text, metadata
            base: 'text-base', // 16px - Default body text
            lg: 'text-lg', // 18px - Emphasized body text
            xl: 'text-xl', // 20px - Large body text
            '2xl': 'text-2xl', // 24px - Very large body text
        },
        weight: {
            normal: 'font-normal', // 400
            medium: 'font-medium', // 500
            semibold: 'font-semibold', // 600
            bold: 'font-bold', // 700
        },
        variant: {
            default: 'text-foreground',
            muted: 'text-muted-foreground',
            primary: 'text-terracotta-500',
            secondary: 'text-sage-400',
            success: 'text-sage-400',
            warning: 'text-[#e9a23b]',
            error: 'text-[#dc4a4a]',
            overdue: 'text-terracotta-500',
            'due-today': 'text-terracotta-400',
            upcoming: 'text-sage-400',
        },
    },
    defaultVariants: {
        size: 'base',
        weight: 'normal',
        variant: 'default',
    },
});

export interface TextProps
    extends
        Omit<React.HTMLAttributes<HTMLElement>, 'color'>,
        VariantProps<typeof textVariants> {
    /**
     * HTML element to render (defaults to <p>)
     */
    as?: 'p' | 'span' | 'div' | 'label';

    /**
     * Content to display
     */
    children: React.ReactNode;
}

export function Text({
    size,
    weight,
    variant,
    as = 'p',
    className,
    children,
    ...props
}: TextProps) {
    const Component = as;

    return (
        <Component
            className={cn(textVariants({ size, weight, variant }), className)}
            {...props}
        >
            {children}
        </Component>
    );
}
