import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import * as React from 'react';

/**
 * Kasana TaskCheckbox Component (Atom)
 *
 * The most important atom in the app - appears in every TaskCard.
 * Features smooth animations, variants for task states, and satisfying micro-interactions.
 *
 * @example
 * <TaskCheckbox checked={false} onChange={(checked) => console.log(checked)} />
 * <TaskCheckbox checked={false} variant="overdue" />
 * <TaskCheckbox checked={true} variant="default" />
 */

const checkboxVariants = cva(
    'relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'border-stone-500 dark:border-stone-500',
                overdue:
                    'border-terracotta-500 dark:border-terracotta-500 animate-pulse',
                'due-today': 'border-terracotta-400 dark:border-terracotta-400',
            },
            checked: {
                true: 'border-sage-400 bg-sage-400 dark:border-sage-400 dark:bg-sage-400 scale-110',
                false: 'bg-transparent hover:border-terracotta-400 dark:hover:border-terracotta-400',
            },
        },
        defaultVariants: {
            variant: 'default',
            checked: false,
        },
    },
);

export interface TaskCheckboxProps
    extends
        Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'>,
        Omit<VariantProps<typeof checkboxVariants>, 'checked'> {
    /**
     * Whether the checkbox is checked
     */
    checked?: boolean;

    /**
     * Callback when checkbox state changes
     */
    onCheckedChange?: (checked: boolean) => void;

    /**
     * Visual variant based on task state
     */
    variant?: 'default' | 'overdue' | 'due-today';
}

export const TaskCheckbox = React.forwardRef<
    HTMLInputElement,
    TaskCheckboxProps
>(
    (
        {
            className,
            checked = false,
            onCheckedChange,
            variant = 'default',
            disabled,
            onChange,
            ...props
        },
        ref,
    ) => {
        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newChecked = e.target.checked;
            onCheckedChange?.(newChecked);
            onChange?.(e);
        };

        return (
            <label
                className={cn(
                    'group inline-flex cursor-pointer items-center',
                    disabled && 'cursor-not-allowed opacity-50',
                )}
            >
                <input
                    ref={ref}
                    type="checkbox"
                    checked={checked}
                    onChange={handleChange}
                    disabled={disabled}
                    className="sr-only"
                    {...props}
                />
                <motion.div
                    className={cn(
                        checkboxVariants({ variant, checked }),
                        className,
                    )}
                    whileTap={!disabled ? { scale: 0.95 } : {}}
                    animate={{
                        scale: checked ? [1, 1.1, 1] : 1,
                    }}
                    transition={{
                        duration: 0.3,
                        ease: 'easeOut',
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{
                            opacity: checked ? 1 : 0,
                            scale: checked ? 1 : 0,
                        }}
                        transition={{
                            type: 'spring',
                            stiffness: 500,
                            damping: 15,
                            duration: 0.3,
                        }}
                    >
                        <Check
                            className="h-3.5 w-3.5 text-stone-950 dark:text-stone-950"
                            strokeWidth={3}
                        />
                    </motion.div>
                </motion.div>
            </label>
        );
    },
);

TaskCheckbox.displayName = 'TaskCheckbox';
