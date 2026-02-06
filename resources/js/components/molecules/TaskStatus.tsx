import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * TaskStatus Component
 *
 * Visual indicator for task state using circles with different fill levels.
 *
 * States:
 * - todo: Empty circle (○) - Task not started
 * - in-progress: Half-filled circle (◉) - Task in progress
 * - done: Filled circle (●) - Task completed
 *
 * Used in task list views, dashboard widgets, and progress tracking.
 *
 * @component
 * @example
 * ```tsx
 * <TaskStatus status="todo" />        // ○ Empty circle
 * <TaskStatus status="in-progress" /> // ◉ Half-filled
 * <TaskStatus status="done" />        // ● Filled
 * ```
 */

const taskStatusVariants = cva(
    'inline-flex items-center justify-center rounded-full border-2 transition-all duration-200',
    {
        variants: {
            status: {
                todo: 'border-stone-400 bg-transparent dark:border-stone-600',
                'in-progress':
                    'border-terracotta-500 bg-terracotta-500/30 dark:border-terracotta-400 dark:bg-terracotta-400/30',
                done: 'border-sage-400 bg-sage-400 dark:border-sage-400 dark:bg-sage-400',
            },
            size: {
                xs: 'h-2 w-2 border',
                sm: 'h-3 w-3 border',
                md: 'h-4 w-4 border-2',
                lg: 'h-5 w-5 border-2',
                xl: 'h-6 w-6 border-2',
            },
        },
        defaultVariants: {
            status: 'todo',
            size: 'md',
        },
    },
);

export interface TaskStatusProps
    extends
        Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>,
        VariantProps<typeof taskStatusVariants> {
    /** Visual label for screen readers */
    label?: string;
}

export const TaskStatus = React.forwardRef<HTMLDivElement, TaskStatusProps>(
    ({ status, size, className, label, ...props }, ref) => {
        // Default labels for accessibility
        const defaultLabels = {
            todo: 'Not started',
            'in-progress': 'In progress',
            done: 'Completed',
        };

        const ariaLabel =
            label ?? (status ? defaultLabels[status] : 'Task status');

        return (
            <div
                ref={ref}
                role="status"
                aria-label={ariaLabel}
                className={cn(taskStatusVariants({ status, size }), className)}
                {...props}
            />
        );
    },
);

TaskStatus.displayName = 'TaskStatus';

export default TaskStatus;
