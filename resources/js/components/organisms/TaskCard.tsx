import { cn } from '@/lib/utils';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState } from 'react';
import { TaskCheckbox } from '../atoms/TaskCheckbox';
import { Text } from '../atoms/Text';
import { TaskContent } from '../molecules/TaskContent';
import { TaskMeta } from '../molecules/TaskMeta';

/**
 * TaskCard Component
 *
 * The cornerstone organism that combines all task-related molecules into a
 * complete, interactive task card with smart device-aware interactions.
 *
 * Features:
 * - Interactive completion toggle (click checkbox)
 * - Smart swipe gestures (touch devices only)
 *   - Swipe right (>100px) to complete
 *   - Swipe left (>100px) to delete
 * - Overdue state with pulsing indicator
 * - Due date badge
 * - Smooth animations and transitions
 * - Theme-aware styling (light/dark)
 *
 * Interaction Modes:
 * - **Desktop**: Click checkbox to complete (swipe disabled)
 * - **Touch Devices**: Click checkbox OR swipe gestures
 * - **Storybook**: Use `forceEnableSwipe` to test swipe on desktop
 *
 * @component
 * @example
 * ```tsx
 * // Production usage (auto-detects touch)
 * <TaskCard
 *   task={{
 *     id: '1',
 *     title: 'Clean kitchen counters',
 *     room: 'kitchen',
 *     duration: '10 min',
 *     due: 'Today',
 *     completed: false
 *   }}
 *   onComplete={(task) => console.log('Completed:', task)}
 *   onDelete={(task) => console.log('Deleted:', task)}
 * />
 *
 * // Storybook testing (force enable swipe on desktop)
 * <TaskCard
 *   task={task}
 *   forceEnableSwipe={true}
 * />
 * ```
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 69-155
 */

type RoomType =
    | 'kitchen'
    | 'bathroom'
    | 'bedroom'
    | 'living-room'
    | 'laundry'
    | 'general'
    | 'outdoor'
    | 'pet'
    | 'balcony';

export interface Task {
    /** Unique task identifier */
    id: string;
    /** Task title/name */
    title: string;
    /** Optional task description */
    description?: string;
    /** Room type */
    room: RoomType;
    /** Estimated duration (e.g., "10 min") */
    duration?: string;
    /** Due date label (e.g., "Today", "Tomorrow", "Overdue") */
    due?: string;
    /** Whether task is completed */
    completed?: boolean;
}

export interface TaskCardProps {
    /** Task data */
    task: Task;
    /** Callback when task is completed */
    onComplete?: (task: Task) => void;
    /** Callback when task is deleted */
    onDelete?: (task: Task) => void;
    /** Enable swipe gestures on touch devices (default: true, auto-detects touch) */
    enableSwipe?: boolean;
    /** Force enable swipe even on desktop (for Storybook/testing) */
    forceEnableSwipe?: boolean;
    /** Show due date badge (default: true if task.due exists) */
    showDueBadge?: boolean;
    /** Additional className */
    className?: string;
}

export const TaskCard: React.FC<TaskCardProps> = ({
    task,
    onComplete,
    onDelete,
    enableSwipe = true,
    forceEnableSwipe = false,
    showDueBadge = true,
    className,
}) => {
    const [completed, setCompleted] = useState(task.completed ?? false);
    const [animating, setAnimating] = useState(false);

    // Detect if device has touch capability
    const isTouchDevice =
        typeof window !== 'undefined' &&
        ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    // Only enable swipe on touch devices (unless forceEnableSwipe is true for Storybook)
    const swipeEnabled = forceEnableSwipe || (enableSwipe && isTouchDevice);

    // Swipe gesture values
    const x = useMotionValue(0);
    const opacity = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5]);

    // Determine task state
    const isOverdue = task.due === 'Overdue';
    const isDueToday = task.due === 'Today';
    const hasDueBadge = showDueBadge && task.due;

    // Handle completion toggle
    const handleComplete = () => {
        if (completed) return;

        setAnimating(true);
        setTimeout(() => {
            setCompleted(true);
            setAnimating(false);
            onComplete?.(task);
        }, 300);
    };

    // Handle swipe end
    const handleDragEnd = (
        _: MouseEvent | TouchEvent | PointerEvent,
        info: { offset: { x: number } },
    ) => {
        const threshold = 100;

        if (info.offset.x > threshold && !completed) {
            // Swipe right: Complete
            handleComplete();
            x.set(0);
        } else if (info.offset.x < -threshold) {
            // Swipe left: Delete
            onDelete?.(task);
        } else {
            // Return to original position
            x.set(0);
        }
    };

    return (
        <motion.div
            className={cn(
                'group relative mb-3 rounded-xl p-4 transition-all duration-200',
                'border border-stone-200 shadow-sm dark:border-transparent dark:shadow-none',
                completed && 'opacity-60',
                !completed && 'opacity-100',
                isOverdue &&
                    !completed &&
                    'bg-gradient-to-r from-stone-100 to-stone-50 dark:from-stone-800 dark:to-stone-800/80',
                !isOverdue && 'bg-white dark:bg-stone-800',
                className,
            )}
            style={{
                borderLeft:
                    isOverdue && !completed
                        ? '3px solid rgb(220 112 70)' // terracotta-500
                        : isDueToday && !completed
                          ? '3px solid rgb(232 146 111)' // terracotta-400
                          : '3px solid transparent',
                ...(swipeEnabled && { x, opacity }),
            }}
            drag={swipeEnabled ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
        >
            {/* Overdue pulsing indicator */}
            {isOverdue && !completed && (
                <div className="absolute top-4 left-0 h-2 w-2 animate-pulse rounded-full bg-terracotta-500" />
            )}

            {/* Card content */}
            <div className="flex items-start gap-3">
                {/* Checkbox */}
                <div className="mt-0.5">
                    <TaskCheckbox
                        checked={completed}
                        onChange={handleComplete}
                        variant={
                            isOverdue
                                ? 'overdue'
                                : isDueToday
                                  ? 'due-today'
                                  : 'default'
                        }
                        className={animating ? 'scale-125' : 'scale-100'}
                    />
                </div>

                {/* Task content */}
                <div className="min-w-0 flex-1">
                    {/* Title and due badge */}
                    <div className="flex items-start justify-between gap-2">
                        <TaskContent
                            title={task.title}
                            description={task.description}
                            completed={completed}
                            truncate
                            className="flex-1"
                        />

                        {/* Due date badge */}
                        {hasDueBadge && (
                            <Text
                                as="span"
                                size="sm"
                                className={cn(
                                    'whitespace-nowrap',
                                    isOverdue && 'text-terracotta-400',
                                    isDueToday && 'text-terracotta-400',
                                    !isOverdue &&
                                        !isDueToday &&
                                        'text-stone-600 dark:text-stone-400',
                                )}
                            >
                                {task.due}
                            </Text>
                        )}
                    </div>

                    {/* Task metadata */}
                    {(task.room || task.duration) && (
                        <div className="mt-2">
                            <TaskMeta
                                room={task.room}
                                duration={task.duration}
                                size="sm"
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Swipe hint (visible on touch devices only) */}
            {swipeEnabled && !completed && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-4 opacity-0 transition-opacity group-active:opacity-30">
                    <Text
                        size="xs"
                        className="text-terracotta-500 dark:text-terracotta-400"
                    >
                        ← Delete
                    </Text>
                    <Text
                        size="xs"
                        className="text-sage-600 dark:text-sage-400"
                    >
                        Complete →
                    </Text>
                </div>
            )}
        </motion.div>
    );
};

export default TaskCard;
