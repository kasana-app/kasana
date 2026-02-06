import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { MonoText } from './MonoText';

/**
 * LevelBadge Component
 *
 * Displays the user's current level as a badge with optional rocket emoji.
 * Used in gamification systems to show progression and achievement.
 *
 * Features:
 * - Monospace level number for consistency
 * - Optional "Level" or "Lvl" prefix
 * - Optional rocket emoji for emphasis
 * - Theme-aware styling
 * - Size variants
 * - Spring animation on mount/level up
 *
 * @component
 * @example
 * ```tsx
 * // Basic level badge
 * <LevelBadge level={5} />
 *
 * // With rocket emoji
 * <LevelBadge level={10} showRocket />
 *
 * // Compact version
 * <LevelBadge level={3} variant="compact" />
 * ```
 */

export interface LevelBadgeProps {
    /** Current level number */
    level: number;
    /** Show "Level" prefix (default: true) */
    showLabel?: boolean;
    /** Label text */
    labelText?: 'Level' | 'Lvl';
    /** Show rocket emoji */
    showRocket?: boolean;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg';
    /** Visual variant */
    variant?: 'default' | 'compact' | 'outlined';
    /** Additional className */
    className?: string;
}

export const LevelBadge: React.FC<LevelBadgeProps> = ({
    level,
    showLabel = true,
    labelText = 'Level',
    showRocket = false,
    size = 'md',
    variant = 'default',
    className,
}) => {
    // Size classes
    const sizeClasses = {
        sm: 'px-2 py-0.5 gap-1 text-xs',
        md: 'px-3 py-1 gap-1.5 text-sm',
        lg: 'px-4 py-1.5 gap-2 text-base',
    };

    const numberSizes = {
        sm: 'sm' as const,
        md: 'base' as const,
        lg: 'lg' as const,
    };

    // Variant classes
    const variantClasses = {
        default:
            'bg-gradient-to-br from-terracotta-500 to-terracotta-600 text-white border-transparent shadow-sm',
        compact:
            'bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 border-stone-200 dark:border-stone-700',
        outlined:
            'bg-transparent border-2 border-terracotta-500 text-terracotta-600 dark:text-terracotta-400',
    };

    return (
        <motion.div
            className={cn(
                'inline-flex items-center rounded-full border font-medium',
                sizeClasses[size],
                variantClasses[variant],
                className,
            )}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
                type: 'spring',
                stiffness: 400,
                damping: 25,
            }}
        >
            {/* Optional rocket emoji */}
            {showRocket && <span className="text-base">🚀</span>}

            {/* Optional "Level" or "Lvl" prefix */}
            {showLabel && (
                <span
                    className={cn(
                        variant === 'default'
                            ? 'text-white/90'
                            : 'text-stone-600 dark:text-stone-400',
                    )}
                >
                    {labelText}
                </span>
            )}

            {/* Level number - monospace */}
            <MonoText
                size={numberSizes[size]}
                weight="semibold"
                className={cn(
                    variant === 'default' && 'text-white',
                    variant === 'compact' &&
                        'text-stone-900 dark:text-stone-100',
                    variant === 'outlined' &&
                        'text-terracotta-600 dark:text-terracotta-400',
                )}
            >
                {level}
            </MonoText>
        </motion.div>
    );
};

export default LevelBadge;
