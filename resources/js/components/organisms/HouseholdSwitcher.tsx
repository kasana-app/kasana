import { Icon, Text } from '@/components';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Plus } from 'lucide-react';
import React, { useState } from 'react';

/**
 * HouseholdSwitcher Component
 *
 * Dropdown menu for switching between user's households.
 * Shows the current household, lists all households, and allows creating new ones.
 *
 * Features:
 * - Current household display with member count
 * - Dropdown list of all households
 * - Visual indicator for current household
 * - "Create New Household" option
 * - Click outside to close
 * - Animated dropdown
 * - Theme-aware styling
 * - Mobile-friendly
 *
 * @component
 * @example
 * ```tsx
 * // Basic usage
 * <HouseholdSwitcher
 *   households={[
 *     { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
 *     { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
 *   ]}
 *   onSwitch={(id) => console.log('Switch to', id)}
 *   onCreateNew={() => console.log('Create new')}
 * />
 * ```
 */

export interface Household {
    id: string;
    name: string;
    memberCount: number;
    isCurrent: boolean;
}

export interface HouseholdSwitcherProps {
    /** List of user's households */
    households: Household[];
    /** Switch household handler */
    onSwitch: (householdId: string) => void;
    /** Create a new household handler */
    onCreateNew: () => void;
    /** Dropdown direction */
    dropdownDirection?: 'up' | 'down';
    /** Dropdown alignment */
    dropdownAlign?: 'left' | 'right';
    /** Additional className */
    className?: string;
}

export const HouseholdSwitcher: React.FC<HouseholdSwitcherProps> = ({
    households,
    onSwitch,
    onCreateNew,
    dropdownDirection = 'down',
    dropdownAlign = 'left',
    className,
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const currentHousehold = households.find((h) => h.isCurrent);

    const handleSwitch = (id: string) => {
        onSwitch(id);
        setIsOpen(false);
    };

    const handleCreateNew = () => {
        onCreateNew();
        setIsOpen(false);
    };

    return (
        <div className={cn('relative', className)}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3',
                    'border border-stone-200/60 bg-white shadow-sm',
                    'dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none',
                    'transition-all duration-200',
                    'hover:border-stone-300/80 hover:shadow-md',
                    'dark:hover:border-stone-600/60 dark:hover:shadow-none',
                    'focus:ring-2 focus:ring-terracotta-400 focus:ring-offset-2 focus:outline-none',
                    'dark:focus:ring-offset-stone-900',
                )}
            >
                {/* Current Household Info */}
                <div className="flex flex-1 items-center gap-3">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-stone-100 to-stone-200 text-xl dark:from-stone-700 dark:to-stone-800">
                        🏠
                    </div>
                    <div className="flex-1 text-left">
                        <Text
                            size="sm"
                            weight="medium"
                            className="text-stone-900 dark:text-stone-100"
                        >
                            {currentHousehold?.name || 'Select Household'}
                        </Text>
                        {currentHousehold && (
                            <Text
                                size="xs"
                                variant="muted"
                                className="text-stone-500 dark:text-stone-400"
                            >
                                {currentHousehold.memberCount}{' '}
                                {currentHousehold.memberCount === 1
                                    ? 'member'
                                    : 'members'}
                            </Text>
                        )}
                    </div>
                </div>

                {/* Chevron Icon */}
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <Icon
                        icon={ChevronDown}
                        size="sm"
                        className="text-stone-500 dark:text-stone-400"
                    />
                </motion.div>
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 z-10"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Menu */}
                        <motion.div
                            className={cn(
                                'absolute z-20',
                                dropdownDirection === 'down'
                                    ? 'top-full mt-2'
                                    : 'bottom-full mb-2',
                                dropdownAlign === 'left'
                                    ? 'right-0 left-0'
                                    : 'right-0 left-0',
                                'rounded-xl border border-stone-200/60 bg-white shadow-lg',
                                'dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none',
                                'overflow-hidden',
                            )}
                            initial={{
                                opacity: 0,
                                y: dropdownDirection === 'down' ? -10 : 10,
                            }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{
                                opacity: 0,
                                y: dropdownDirection === 'down' ? -10 : 10,
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Household List */}
                            <div className="max-h-64 overflow-hidden overflow-y-auto">
                                {households.map((household, index) => (
                                    <button
                                        key={household.id}
                                        onClick={() =>
                                            handleSwitch(household.id)
                                        }
                                        className={cn(
                                            'flex w-full items-center gap-3 px-4 py-3',
                                            'transition-colors duration-150',
                                            index === 0 && 'rounded-t-[0.7rem]',
                                            household.isCurrent
                                                ? 'bg-terracotta-50 dark:bg-terracotta-900/30'
                                                : 'hover:bg-stone-50 dark:hover:bg-stone-700/50',
                                        )}
                                    >
                                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-stone-100 to-stone-200 text-xl dark:from-stone-700 dark:to-stone-800">
                                            🏠
                                        </div>
                                        <div className="flex-1 text-left">
                                            <div className="flex items-center gap-2">
                                                <Text
                                                    size="sm"
                                                    weight="medium"
                                                    className={cn(
                                                        household.isCurrent
                                                            ? 'text-terracotta-700 dark:text-terracotta-300'
                                                            : 'text-stone-900 dark:text-stone-100',
                                                    )}
                                                >
                                                    {household.name}
                                                </Text>
                                                {household.isCurrent && (
                                                    <Icon
                                                        icon={Check}
                                                        size="sm"
                                                        className="text-terracotta-600 dark:text-terracotta-400"
                                                    />
                                                )}
                                            </div>
                                            <Text
                                                size="xs"
                                                variant="muted"
                                                className="text-stone-500 dark:text-stone-400"
                                            >
                                                {household.memberCount}{' '}
                                                {household.memberCount === 1
                                                    ? 'member'
                                                    : 'members'}
                                            </Text>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Divider */}
                            <div className="border-t border-stone-200/60 dark:border-stone-700/50" />

                            {/* Create New Button */}
                            <button
                                onClick={handleCreateNew}
                                className="flex w-full items-center gap-3 rounded-b-xl px-4 py-3 transition-colors duration-150 hover:bg-stone-50 dark:hover:bg-stone-700/50"
                            >
                                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-terracotta-100 to-terracotta-200 dark:from-terracotta-700/50 dark:to-terracotta-600/50">
                                    <Icon
                                        icon={Plus}
                                        size="sm"
                                        className="text-terracotta-700 dark:text-terracotta-200"
                                    />
                                </div>
                                <Text
                                    size="sm"
                                    weight="medium"
                                    className="text-terracotta-600 dark:text-terracotta-400"
                                >
                                    Create New Household
                                </Text>
                            </button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HouseholdSwitcher;
