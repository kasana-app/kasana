import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { EmojiIcon } from '../atoms/EmojiIcon';
import { MonoText } from '../atoms/MonoText';
import { Text } from '../atoms/Text';

/**
 * StreakCounter Component
 *
 * Displays the user's daily completion streak with a fire emoji and day count.
 * Features a special glow animation when milestones are reached (7, 14, 30+ days).
 *
 * Features:
 * - Fire emoji with flicker animation
 * - Monospace day counter for consistency
 * - Optional glow effect for milestones
 * - Compact and pill-shaped design
 * - Theme-aware styling
 * - Auto-activates glow at 7+ days
 *
 * @component
 * @example
 * ```tsx
 * // Basic streak
 * <StreakCounter days={5} />
 *
 * // Milestone with auto-glow
 * <StreakCounter days={14} />
 *
 * // Force glow on/off
 * <StreakCounter days={10} showGlow={true} />
 * ```
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 179-197
 */

export interface StreakCounterProps {
    /** Number of consecutive days */
    days: number;
    /** Show glow effect (default: auto-enabled at 7+ days) */
    showGlow?: boolean;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Show label "days" */
    showLabel?: boolean;
    /** Additional className */
    className?: string;
}

export const StreakCounter: React.FC<StreakCounterProps> = ({
    days,
    showGlow,
    size = 'md',
    showLabel = true,
    className,
}) => {
    // Auto-enable glow for milestones (7, 14, 30+ days)
    const autoGlow = days >= 7;
    const glowEnabled = showGlow ?? autoGlow;

    // Milestone detection
    const isMilestone = days === 7 || days === 14 || days === 30 || days >= 100;

    // Size variants
    const sizeClasses = {
        sm: 'px-2 py-1 gap-1.5',
        md: 'px-3 py-1.5 gap-2',
        lg: 'px-4 py-2 gap-2.5',
    };

    const iconSizes = {
        sm: 'sm' as const,
        md: 'md' as const,
        lg: 'lg' as const,
    };

    const numberSizes = {
        sm: 'sm' as const,
        md: 'base' as const,
        lg: 'lg' as const,
    };

    const labelSizes = {
        sm: 'xs' as const,
        md: 'sm' as const,
        lg: 'base' as const,
    };

    return (
        <motion.div
            className={cn(
                'inline-flex items-center rounded-full',
                'bg-stone-100 dark:bg-stone-800',
                'border border-stone-200 shadow-sm dark:border-transparent',
                glowEnabled && 'animate-pulse',
                sizeClasses[size],
                className,
            )}
            style={{
                boxShadow: glowEnabled
                    ? '0 0 20px rgba(245, 158, 11, 0.3)'
                    : 'none',
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
            }}
        >
            {/* Fire emoji with flicker animation */}
            <EmojiIcon
                emoji="fire"
                size={iconSizes[size]}
                className="animate-fire-flicker"
            />

            {/* Day count - monospace for consistency */}
            <MonoText
                size={numberSizes[size]}
                weight="semibold"
                className={cn(
                    'text-stone-900 dark:text-stone-100',
                    isMilestone &&
                        glowEnabled &&
                        'text-amber-600 dark:text-amber-400',
                )}
            >
                {days}
            </MonoText>

            {/* Optional "days" label */}
            {showLabel && (
                <Text
                    size={labelSizes[size]}
                    variant="muted"
                    className="text-stone-600 dark:text-stone-400"
                >
                    {days === 1 ? 'day' : 'days'}
                </Text>
            )}
        </motion.div>
    );
};

export default StreakCounter;
