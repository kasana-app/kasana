import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Heading } from '../atoms/Heading';
import { Text } from '../atoms/Text';

/**
 * CelebrationOverlay Component
 *
 * Full-screen celebration modal that appears when users complete tasks, rooms,
 * or unlock achievements. Features animated entrance, emoji, message, and CTA.
 *
 * Features:
 * - Full-screen overlay with animated backdrop
 * - Scale + fade entrance animation
 * - Large celebration emoji
 * - Primary message with optional subtitle
 * - Optional confetti effect (external)
 * - Dismiss button (CTA style)
 * - Keyboard accessible (ESC to close)
 * - Theme-aware styling
 *
 * @component
 * @example
 * ```tsx
 * // Task completion
 * <CelebrationOverlay
 *   isOpen={showCelebration}
 *   onClose={() => setShowCelebration(false)}
 *   emoji="🎉"
 *   title="Task Complete!"
 *   subtitle="Kitchen cleaned"
 *   buttonText="Awesome!"
 * />
 *
 * // Room completion
 * <CelebrationOverlay
 *   isOpen={roomComplete}
 *   onClose={handleClose}
 *   emoji="✨"
 *   title="Room Sparkling!"
 *   subtitle="All bathroom tasks done"
 * />
 * ```
 */

export interface CelebrationOverlayProps {
    /** Whether overlay is visible */
    isOpen: boolean;
    /** Close handler */
    onClose: () => void;
    /** Celebration emoji */
    emoji: string;
    /** Main celebration message */
    title: string;
    /** Optional subtitle */
    subtitle?: string;
    /** Button text (default: "Continue") */
    buttonText?: string;
    /** Additional className */
    className?: string;
}

export const CelebrationOverlay: React.FC<CelebrationOverlayProps> = ({
    isOpen,
    onClose,
    emoji,
    title,
    subtitle,
    buttonText = 'Continue',
    className,
}) => {
    // Handle ESC key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    // Prevent body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm dark:bg-black/80"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            className={cn(
                                'relative flex max-w-md flex-col items-center rounded-2xl',
                                'border border-stone-200/60 bg-white p-8 shadow-2xl',
                                'dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none',
                                className,
                            )}
                            initial={{ scale: 0.8, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 20 }}
                            transition={{
                                type: 'spring',
                                stiffness: 300,
                                damping: 25,
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Celebration Emoji */}
                            <motion.div
                                className="mb-6 text-7xl"
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 200,
                                    damping: 15,
                                    delay: 0.1,
                                }}
                            >
                                {emoji}
                            </motion.div>

                            {/* Title */}
                            <Heading
                                level={2}
                                className="mb-2 text-center text-stone-900 dark:text-stone-100"
                            >
                                {title}
                            </Heading>

                            {/* Subtitle */}
                            {subtitle && (
                                <Text
                                    size="lg"
                                    variant="muted"
                                    className="mb-8 text-center text-stone-600 dark:text-stone-400"
                                >
                                    {subtitle}
                                </Text>
                            )}

                            {/* CTA Button */}
                            <motion.button
                                className={cn(
                                    'rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-400 px-8 py-3',
                                    'font-medium text-white shadow-md',
                                    'transition-all duration-200',
                                    'hover:shadow-lg hover:brightness-110',
                                    'dark:shadow-none dark:hover:shadow-none',
                                    'active:scale-[0.98]',
                                    'focus:ring-2 focus:ring-terracotta-400 focus:ring-offset-2 focus:outline-none',
                                    'dark:focus:ring-offset-stone-800',
                                )}
                                onClick={onClose}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {buttonText}
                            </motion.button>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CelebrationOverlay;
