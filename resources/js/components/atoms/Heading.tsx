import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana Heading Component (Atom)
 *
 * Uses Outfit font (--font-display) for headings, celebrations, and big moments.
 * Supports semantic HTML levels (h1-h6) with independent visual styling.
 *
 * @example
 * <Heading level={1}>Clean Kitchen</Heading>
 * <Heading level={2} as="h1">Visually h2, semantically h1</Heading>
 * <Heading level={3} className="text-terracotta-500">Colored Heading</Heading>
 */

const headingVariants = cva('font-display font-semibold tracking-tight', {
    variants: {
        level: {
            1: 'text-5xl md:text-6xl leading-tight', // 48px / 60px - Hero stats, celebrations
            2: 'text-4xl md:text-5xl leading-tight', // 36px / 48px - Page titles
            3: 'text-3xl md:text-4xl leading-snug', // 30px / 36px - Section headers
            4: 'text-2xl md:text-3xl leading-snug', // 24px / 30px - Card titles
            5: 'text-xl md:text-2xl leading-normal', // 20px / 24px - Subsection headers
            6: 'text-lg md:text-xl leading-normal', // 18px / 20px - Small headers
        },
    },
    defaultVariants: {
        level: 1,
    },
});

export interface HeadingProps
    extends
        React.HTMLAttributes<HTMLHeadingElement>,
        VariantProps<typeof headingVariants> {
    /**
     * Visual level (1-6) - controls size and weight
     */
    level?: 1 | 2 | 3 | 4 | 5 | 6;

    /**
     * Semantic HTML element to render (defaults to match level)
     * Use this when visual level differs from semantic level
     */
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

    /**
     * Content to display
     */
    children: React.ReactNode;
}

export function Heading({
    level = 1,
    as,
    className,
    children,
    ...props
}: HeadingProps) {
    const Component =
        as || (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');

    return (
        <Component
            className={cn(headingVariants({ level }), className)}
            {...props}
        >
            {children}
        </Component>
    );
}
