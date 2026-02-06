import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

/**
 * AchievementCard Component
 *
 * Displays an unlocked achievement with icon, name, description, and unlock date.
 * Used in achievement lists, celebration overlays, and profile pages.
 *
 * Features:
 * - Large achievement icon/emoji
 * - Achievement name and description
 * - Unlock date
 * - Optional "New" badge for recently unlocked achievements
 * - Locked state for achievements not yet unlocked
 * - Spring animation on mount
 * - Theme-aware styling
 *
 * @component
 * @example
 * ```tsx
 * // Unlocked achievement
 * <AchievementCard
 *   icon="🏆"
 *   name="First Week"
 *   description="Complete 7 days in a row"
 *   unlockedAt="2 days ago"
 *   isNew
 * />
 *
 * // Locked achievement
 * <AchievementCard
 *   icon="🎖️"
 *   name="Perfect Month"
 *   description="Complete all tasks for 30 days"
 *   locked
 * />
 * ```
 */

export interface AchievementCardProps {
    /** Achievement icon/emoji */
    icon: string;
    /** Achievement name */
    name: string;
    /** Achievement description */
    description: string;
    /** When unlocked (e.g., "2 days ago") - only for unlocked achievements */
    unlockedAt?: string;
    /** Whether this is a newly unlocked achievement */
    isNew?: boolean;
    /** Whether achievement is locked */
    locked?: boolean;
    /** Additional className */
    className?: string;
}

export const AchievementCard: React.FC<AchievementCardProps> = ({
    icon,
    name,
    description,
    unlockedAt,
    isNew = false,
    locked = false,
    className,
}) => {
    return (
        <motion.div
            className={cn(
                'relative flex items-start gap-4 rounded-xl p-4',
                'border border-stone-200/60 bg-white shadow-sm',
                'dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none',
                'transition-all duration-200',
                locked && 'opacity-50',
                className,
            )}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: locked ? 0.5 : 1 }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
            }}
        >
            {/* Achievement Icon */}
            <div
                className={cn(
                    'flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl',
                    'bg-gradient-to-br from-stone-100 to-stone-200',
                    'dark:from-stone-700 dark:to-stone-800',
                    locked && 'grayscale',
                )}
            >
                <span className="text-3xl">{locked ? '🔒' : icon}</span>
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
                {/* Name */}
                <div className="mb-1 flex items-center gap-2">
                    <Heading
                        level={4}
                        className={cn(
                            'text-stone-900 dark:text-stone-100',
                            locked && 'text-stone-600 dark:text-stone-400',
                        )}
                    >
                        {name}
                    </Heading>

                    {/* "New" Badge */}
                    {isNew && !locked && (
                        <motion.span
                            className="rounded-full bg-terracotta-500 px-2 py-0.5 text-xs font-medium text-white"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: 'spring',
                                stiffness: 400,
                                damping: 15,
                                delay: 0.2,
                            }}
                        >
                            New
                        </motion.span>
                    )}
                </div>

                {/* Description */}
                <Text
                    size="sm"
                    variant="muted"
                    className={cn(
                        'mb-2 text-stone-600 dark:text-stone-400',
                        locked && 'text-stone-500 dark:text-stone-500',
                    )}
                >
                    {description}
                </Text>

                {/* Unlock Date */}
                {unlockedAt && !locked && (
                    <Text
                        size="xs"
                        className="text-sage-600 dark:text-sage-400"
                    >
                        Unlocked {unlockedAt}
                    </Text>
                )}

                {/* Locked Text */}
                {locked && (
                    <Text
                        size="xs"
                        className="text-stone-500 dark:text-stone-500"
                    >
                        Complete to unlock
                    </Text>
                )}
            </div>
        </motion.div>
    );
};

export default AchievementCard;
