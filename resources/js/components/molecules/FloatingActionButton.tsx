import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Icon } from '../atoms/Icon';

/**
 * FloatingActionButton (FAB) Component
 *
 * Circular floating action button for quick actions on mobile.
 * Fixed at bottom-right, above bottom navigation bar.
 *
 * Features:
 * - Circular button (56x56px)
 * - Terracotta background with glow
 * - Default Plus icon (customizable)
 * - Spring animation on mount
 * - Press animation (scale down)
 * - Fixed positioning
 * - Hidden on desktop (≥1024px)
 * - Theme-aware styling
 *
 * @component
 * @example
 * ```tsx
 * <FloatingActionButton
 *   onClick={() => router.visit('/tasks/create')}
 *   label="Create new task"
 * />
 * ```
 */

export interface FloatingActionButtonProps {
    /** Click handler */
    onClick: () => void;
    /** Icon component (defaults to Plus) */
    icon?: React.ReactNode;
    /** Accessibility label */
    label?: string;
    /** Additional className */
    className?: string;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
    onClick,
    icon,
    label = 'Add',
    className,
}) => {
    return (
        <motion.button
            onClick={onClick}
            className={cn(
                'fixed right-5 bottom-24 z-30',
                'flex h-14 w-14 items-center justify-center rounded-full',
                'bg-terracotta-500 shadow-lg',
                'transition-all duration-200',
                'active:scale-95',
                'lg:hidden', // Hidden on desktop
                className,
            )}
            style={{
                boxShadow: '0 4px 20px rgba(220, 112, 70, 0.4)',
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
                duration: 0.2,
                ease: [0.34, 1.56, 0.64, 1],
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={label}
        >
            {icon || <Icon icon={Plus} className="h-6 w-6 text-stone-950" />}
        </motion.button>
    );
};

export default FloatingActionButton;
