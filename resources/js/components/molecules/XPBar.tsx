import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { LevelBadge } from '../atoms/LevelBadge';
import { MonoText } from '../atoms/MonoText';
import { Text } from '../atoms/Text';

/**
 * XPBar Component (Experience Points Progress Bar)
 *
 * Displays user's XP progress towards the next level with a progress bar,
 * current/max XP display, and level badge.
 *
 * Features:
 * - Animated progress bar with sage color (completed) or terracotta (in-progress)
 * - Current XP / Max XP display with monospace numbers
 * - Optional level badge integration
 * - Optional title/label
 * - Auto-calculates percentage
 * - Theme-aware styling with careful dark mode attention
 * - Spring animation on mount and updates
 *
 * @component
 * @example
 * ```tsx
 * // Basic XP bar
 * <XPBar currentXP={750} maxXP={1000} level={5} />
 *
 * // With title
 * <XPBar
 *   currentXP={1250}
 *   maxXP={2000}
 *   level={8}
 *   title="Progress to Level 9"
 * />
 *
 * // Without level badge
 * <XPBar currentXP={500} maxXP={1000} showLevelBadge={false} />
 * ```
 */

export interface XPBarProps {
    /** Current XP amount */
    currentXP: number;
    /** Maximum XP needed for next level */
    maxXP: number;
    /** Current level (optional, shows badge if provided) */
    level?: number;
    /** Title/label above the bar */
    title?: string;
    /** Show level badge (default: true if level is provided) */
    showLevelBadge?: boolean;
    /** Show XP numbers (default: true) */
    showXPNumbers?: boolean;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Additional className */
    className?: string;
}

export const XPBar: React.FC<XPBarProps> = ({
    currentXP,
    maxXP,
    level,
    title,
    showLevelBadge = true,
    showXPNumbers = true,
    size = 'md',
    className,
}) => {
    // Calculate percentage
    const percentage = Math.min(Math.round((currentXP / maxXP) * 100), 100);
    const isComplete = percentage >= 100;

    // Size variants for bar height
    const barHeights = {
        sm: 'h-2',
        md: 'h-3',
        lg: 'h-4',
    };

    // Size variants for text
    const textSizes = {
        sm: 'xs' as const,
        md: 'sm' as const,
        lg: 'base' as const,
    };

    const monoSizes = {
        sm: 'xs' as const,
        md: 'sm' as const,
        lg: 'base' as const,
    };

    // Format numbers with commas
    const formatNumber = (num: number) => {
        return num.toLocaleString();
    };

    // Determine if we should show the level badge
    const shouldShowLevelBadge = showLevelBadge && level !== undefined;

    return (
        <div className={cn('w-full', className)}>
            {/* Header: Title and Level Badge */}
            {(title || shouldShowLevelBadge) && (
                <div className="mb-2 flex items-center justify-between gap-3">
                    {title && (
                        <Text
                            size={textSizes[size]}
                            weight="medium"
                            className="text-stone-700 dark:text-stone-300"
                        >
                            {title}
                        </Text>
                    )}
                    {shouldShowLevelBadge && level && (
                        <LevelBadge
                            level={level}
                            size={size}
                            variant="compact"
                        />
                    )}
                </div>
            )}

            {/* Progress Bar Container */}
            <div
                className={cn(
                    'relative w-full overflow-hidden rounded-full',
                    'bg-stone-200/80 dark:bg-stone-700/50',
                    barHeights[size],
                )}
            >
                {/* Animated Progress Fill */}
                <motion.div
                    className={cn(
                        'h-full rounded-full',
                        isComplete
                            ? 'bg-gradient-to-r from-sage-500 to-sage-400'
                            : 'bg-gradient-to-r from-terracotta-500 to-terracotta-400',
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{
                        type: 'spring',
                        stiffness: 100,
                        damping: 20,
                        duration: 0.8,
                    }}
                />
            </div>

            {/* XP Numbers */}
            {showXPNumbers && (
                <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1">
                        <MonoText
                            size={monoSizes[size]}
                            weight="semibold"
                            className={cn(
                                isComplete
                                    ? 'text-sage-600 dark:text-sage-400'
                                    : 'text-stone-900 dark:text-stone-100',
                            )}
                        >
                            {formatNumber(currentXP)}
                        </MonoText>
                        <Text
                            size={textSizes[size]}
                            variant="muted"
                            className="text-stone-500 dark:text-stone-400"
                        >
                            /
                        </Text>
                        <MonoText
                            size={monoSizes[size]}
                            variant="muted"
                            className="text-stone-600 dark:text-stone-400"
                        >
                            {formatNumber(maxXP)}
                        </MonoText>
                        <Text
                            size={textSizes[size]}
                            variant="muted"
                            className="ml-1 text-stone-500 dark:text-stone-400"
                        >
                            XP
                        </Text>
                    </div>

                    {/* Percentage */}
                    <MonoText
                        size={monoSizes[size]}
                        weight="medium"
                        className={cn(
                            isComplete
                                ? 'text-sage-600 dark:text-sage-400'
                                : 'text-stone-600 dark:text-stone-400',
                        )}
                    >
                        {percentage}%
                    </MonoText>
                </div>
            )}
        </div>
    );
};

export default XPBar;
