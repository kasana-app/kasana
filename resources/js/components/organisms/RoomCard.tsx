import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { MonoText } from '../atoms/MonoText';
import { RoomIcon, type RoomType } from '../atoms/RoomIcon';
import { Text } from '../atoms/Text';

/**
 * RoomCard Component
 *
 * Displays a room's progress overview with icon, name, progress bar, and task count.
 * Used in room grids and dashboards to show cleaning status at a glance.
 *
 * Features:
 * - Room emoji icon
 * - Room name display
 * - Animated progress bar (terracotta → sage when complete)
 * - Task completion count (e.g., "3/5 tasks")
 * - Hover effect for interactivity
 * - Theme-aware styling with careful dark mode attention
 * - Click handler for navigation
 * - Spring animation on mount
 *
 * @component
 * @example
 * ```tsx
 * // Basic room card
 * <RoomCard
 *   room="kitchen"
 *   name="Kitchen"
 *   completed={3}
 *   total={5}
 * />
 *
 * // With click handler
 * <RoomCard
 *   room="bathroom"
 *   name="Bathroom"
 *   completed={5}
 *   total={5}
 *   onClick={() => navigate('/rooms/bathroom')}
 * />
 * ```
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 158-177
 */

export interface RoomCardProps {
    /** Room type (determines emoji) */
    room: RoomType;
    /** Display name */
    name: string;
    /** Number of completed tasks */
    completed: number;
    /** Total number of tasks */
    total: number;
    /** Click handler (makes card interactive) */
    onClick?: () => void;
    /** Additional className */
    className?: string;
}

export const RoomCard: React.FC<RoomCardProps> = ({
    room,
    name,
    completed,
    total,
    onClick,
    className,
}) => {
    // Calculate progress percentage
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    const isComplete = progress >= 100;

    // Determine if card is interactive
    const isInteractive = !!onClick;

    return (
        <motion.div
            className={cn(
                'group relative flex flex-1 flex-col rounded-xl p-4',
                'border border-stone-200/60 bg-white shadow-sm',
                'dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none',
                'transition-all duration-200',
                isInteractive && [
                    'cursor-pointer',
                    'hover:border-stone-300/80 hover:shadow-md',
                    'dark:hover:border-stone-600/60 dark:hover:shadow-none',
                    'active:scale-[0.98]',
                ],
                className,
            )}
            onClick={onClick}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
            }}
            whileHover={isInteractive ? { y: -2 } : undefined}
        >
            {/* Room Icon */}
            <div className="mb-3">
                <RoomIcon room={room} size="2xl" />
            </div>

            {/* Room Name */}
            <Text
                size="base"
                weight="medium"
                className="mb-3 text-stone-900 dark:text-stone-100"
            >
                {name}
            </Text>

            {/* Progress Bar */}
            <div className="relative mb-3 h-2 w-full overflow-hidden rounded-full bg-stone-200/80 dark:bg-stone-700/50">
                <motion.div
                    className={cn(
                        'h-full rounded-full',
                        isComplete
                            ? 'bg-gradient-to-r from-sage-500 to-sage-400'
                            : 'bg-gradient-to-r from-terracotta-500 to-terracotta-400',
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{
                        type: 'spring',
                        stiffness: 100,
                        damping: 20,
                        delay: 0.1,
                    }}
                />
            </div>

            {/* Task Count */}
            <div className="flex items-baseline gap-1">
                <MonoText
                    size="sm"
                    weight="medium"
                    className={cn(
                        isComplete
                            ? 'text-sage-600 dark:text-sage-400'
                            : 'text-stone-900 dark:text-stone-100',
                    )}
                >
                    {completed}
                </MonoText>
                <Text
                    size="sm"
                    variant="muted"
                    className="text-stone-500 dark:text-stone-400"
                >
                    /
                </Text>
                <MonoText
                    size="sm"
                    variant="muted"
                    className="text-stone-600 dark:text-stone-400"
                >
                    {total}
                </MonoText>
                <Text
                    size="sm"
                    variant="muted"
                    className="ml-1 text-stone-500 dark:text-stone-400"
                >
                    tasks
                </Text>
            </div>

            {/* Completion Badge (when 100%) */}
            {isComplete && (
                <motion.div
                    className="absolute top-3 right-3"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 15,
                        delay: 0.3,
                    }}
                >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-sage-500 text-xs text-white dark:bg-sage-400">
                        ✓
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

export default RoomCard;
