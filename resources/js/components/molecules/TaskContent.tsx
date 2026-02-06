import { cn } from '@/lib/utils';
import * as React from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

/**
 * TaskContent Component
 *
 * Wrapper for task title and optional description with completion styling.
 *
 * Features:
 * - Line-through styling when completed
 * - Text truncation support for long titles
 * - Optional description text
 * - Consistent typography and spacing
 * - Theme-aware colors
 *
 * Used in TaskCard and task list views.
 *
 * @component
 * @example
 * ```tsx
 * <TaskContent title="Clean kitchen counters" />
 *
 * <TaskContent
 *   title="Deep clean bathroom"
 *   description="Include shower, sink, and mirror"
 *   completed
 * />
 *
 * <TaskContent
 *   title="Very long task name that needs truncation"
 *   truncate
 * />
 * ```
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 121-144
 */

export interface TaskContentProps {
    /** Task title/name */
    title: string;
    /** Optional task description */
    description?: string;
    /** Whether task is completed (adds line-through) */
    completed?: boolean;
    /** Truncate long text with ellipsis */
    truncate?: boolean;
    /** Use heading for title (default: true for emphasis) */
    useHeading?: boolean;
    /** Heading level when useHeading is true */
    headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
    /** Additional className */
    className?: string;
}

export const TaskContent: React.FC<TaskContentProps> = ({
    title,
    description,
    completed = false,
    truncate = false,
    useHeading = true,
    headingLevel = 4,
    className,
}) => {
    const titleClasses = cn(
        'transition-colors duration-200',
        completed && 'text-stone-600 line-through dark:text-stone-500',
        !completed && 'text-stone-950 dark:text-stone-100',
        truncate && 'truncate',
    );

    const descriptionClasses = cn(
        'mt-1 transition-colors duration-200',
        completed && 'text-stone-500 line-through dark:text-stone-600',
        !completed && 'text-stone-600 dark:text-stone-400',
        truncate && 'line-clamp-2',
    );

    return (
        <div className={cn('min-w-0 flex-1', className)}>
            {/* Title */}
            {useHeading ? (
                <Heading level={headingLevel} className={titleClasses}>
                    {title}
                </Heading>
            ) : (
                <Text
                    as="p"
                    size="base"
                    weight="medium"
                    className={titleClasses}
                >
                    {title}
                </Text>
            )}

            {/* Optional Description */}
            {description && (
                <Text as="p" size="sm" className={descriptionClasses}>
                    {description}
                </Text>
            )}
        </div>
    );
};

export default TaskContent;
