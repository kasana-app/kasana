import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

/**
 * ProgressRing Component
 *
 * Circular progress indicator showing percentage completion with smooth mount animation.
 *
 * @component
 * @example
 * ```tsx
 * <ProgressRing progress={67} size="md">
 *   <div className="text-center">
 *     <div className="text-2xl font-bold text-stone-950 dark:text-stone-100">8/10</div>
 *     <div className="text-xs text-stone-600 dark:text-stone-400">67%</div>
 *   </div>
 * </ProgressRing>
 * ```
 *
 * Features:
 * - Animates from 0 to target progress on mount
 * - Smooth transition with configurable duration
 * - Auto-colors: sage-400 at 100%, terracotta-500 otherwise
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 32-66
 */

export interface ProgressRingProps {
    /** Progress value from 0-100 */
    progress: number;
    /** Size variant */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Stroke width in pixels (overrides size defaults) */
    strokeWidth?: number;
    /** Children to render in center of ring */
    children?: React.ReactNode;
    /** Color for completed progress (default: terracotta-500, sage-400 at 100%) */
    color?: string;
    /** Background track color (default: stone-700) */
    trackColor?: string;
    /** Additional className */
    className?: string;
    /** Disable mount animation (default: false) */
    disableAnimation?: boolean;
    /** Animation duration in milliseconds (default: 1000) */
    animationDuration?: number;
}

const sizeConfig = {
    sm: { size: 80, strokeWidth: 6 },
    md: { size: 120, strokeWidth: 8 },
    lg: { size: 160, strokeWidth: 10 },
    xl: { size: 200, strokeWidth: 12 },
};

export const ProgressRing: React.FC<ProgressRingProps> = ({
    progress,
    size = 'md',
    strokeWidth: customStrokeWidth,
    children,
    color,
    trackColor = 'rgb(68 64 60)', // stone-700
    className,
    disableAnimation = false,
    animationDuration = 1000,
}) => {
    // Clamp progress between 0 and 100
    const clampedProgress = Math.max(0, Math.min(100, progress));

    // State for animated progress
    const [animatedProgress, setAnimatedProgress] = useState(
        disableAnimation ? clampedProgress : 0,
    );

    // Get size configuration
    const config = sizeConfig[size];
    const ringSize = config.size;
    const strokeWidth = customStrokeWidth ?? config.strokeWidth;

    // Calculate SVG circle properties
    const radius = (ringSize - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (animatedProgress / 100) * circumference;

    // Determine progress color (sage-400 at 100%, terracotta-500 otherwise)
    const progressColor =
        color ??
        (clampedProgress >= 100
            ? 'rgb(122 154 125)' // sage-400
            : 'rgb(220 112 70)'); // terracotta-500

    // Animate progress on mount or when progress changes
    useEffect(() => {
        if (disableAnimation) {
            setAnimatedProgress(clampedProgress);
            return;
        }

        // Small delay for smooth mount
        const timer = setTimeout(() => {
            setAnimatedProgress(clampedProgress);
        }, 50);

        return () => clearTimeout(timer);
    }, [clampedProgress, disableAnimation]);

    return (
        <div
            className={cn('relative inline-block', className)}
            style={{ width: ringSize, height: ringSize }}
        >
            {/* SVG Ring */}
            <svg
                width={ringSize}
                height={ringSize}
                className="-rotate-90 transform"
            >
                {/* Background track */}
                <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={radius}
                    fill="none"
                    stroke={trackColor}
                    strokeWidth={strokeWidth}
                />

                {/* Progress arc */}
                <circle
                    cx={ringSize / 2}
                    cy={ringSize / 2}
                    r={radius}
                    fill="none"
                    stroke={progressColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{
                        transition: `stroke-dashoffset ${animationDuration}ms cubic-bezier(0.4, 0, 0.2, 1), stroke ${animationDuration}ms ease-out`,
                    }}
                />
            </svg>

            {/* Center content */}
            {children && (
                <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                        opacity: disableAnimation ? 1 : 0,
                        transform: disableAnimation ? 'scale(1)' : 'scale(0.9)',
                        transition:
                            'opacity 0.5s ease-out 0.2s, transform 0.5s ease-out 0.2s',
                        ...(animatedProgress > 0 && !disableAnimation
                            ? {
                                  opacity: 1,
                                  transform: 'scale(1)',
                              }
                            : {}),
                    }}
                >
                    {children}
                </div>
            )}
        </div>
    );
};

export default ProgressRing;
