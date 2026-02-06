import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { type LucideIcon } from 'lucide-react';
import * as React from 'react';

/**
 * Kasana Icon Component (Atom)
 *
 * Wrapper for Lucide icons with consistent sizing and theming.
 * Provides size variants and color options following the Kasana design system.
 *
 * @example
 * <Icon icon={Check} size="md" />
 * <Icon icon={Home} size="lg" variant="primary" />
 * <Icon icon={Calendar} size="sm" variant="muted" />
 */

const iconVariants = cva('inline-flex shrink-0 transition-colors', {
    variants: {
        size: {
            xs: 'h-3 w-3',
            sm: 'h-4 w-4',
            md: 'h-5 w-5',
            lg: 'h-6 w-6',
            xl: 'h-8 w-8',
            '2xl': 'h-10 w-10',
        },
        variant: {
            default: 'text-foreground',
            muted: 'text-muted-foreground',
            primary: 'text-terracotta-500 dark:text-terracotta-400',
            secondary: 'text-sage-500 dark:text-sage-400',
            success: 'text-emerald-600 dark:text-emerald-400',
            warning: 'text-amber-600 dark:text-amber-400',
            error: 'text-red-600 dark:text-red-400',
        },
    },
    defaultVariants: {
        size: 'md',
        variant: 'default',
    },
});

export interface IconProps
    extends
        Omit<React.SVGProps<SVGSVGElement>, 'ref'>,
        VariantProps<typeof iconVariants> {
    /**
     * Lucide icon component to render
     */
    icon: LucideIcon;
}

export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
    ({ icon: IconComponent, size, variant, className, ...props }, ref) => {
        return (
            <IconComponent
                ref={ref}
                className={cn(iconVariants({ size, variant }), className)}
                {...props}
            />
        );
    },
);

Icon.displayName = 'Icon';
