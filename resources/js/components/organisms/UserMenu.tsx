import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, Settings, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import { Icon } from '../atoms/Icon';
import { Text } from '../atoms/Text';

/**
 * UserMenu Component
 *
 * Dropdown menu for user profile actions.
 * Shows user avatar/initials, name, and action options.
 *
 * Features:
 * - User avatar with initials
 * - User name and email
 * - Action menu (Settings, Profile, Logout)
 * - Click outside to close
 * - Animated dropdown
 * - Theme-aware styling
 * - Mobile-friendly
 *
 * @component
 * @example
 * ```tsx
 * <UserMenu
 *   user={{ name: 'John Doe', email: 'john@example.com', initials: 'JD' }}
 *   onAction={(action) => {
 *     if (action === 'logout') handleLogout();
 *     if (action === 'settings') navigate('/settings');
 *   }}
 * />
 * ```
 */

export interface User {
    name: string;
    email: string;
    initials: string;
    avatarUrl?: string;
}

export interface UserMenuProps {
    /** Current user */
    user: User;
    /** Action handler */
    onAction: (action: 'profile' | 'settings' | 'logout') => void;
    /** Display variant */
    variant?: 'compact' | 'full';
    /** Dropdown direction */
    dropdownDirection?: 'up' | 'down';
    /** Dropdown alignment */
    dropdownAlign?: 'left' | 'right';
    /** Additional className */
    className?: string;
}

export const UserMenu: React.FC<UserMenuProps> = ({
    user,
    onAction,
    variant = 'compact',
    dropdownDirection = 'down',
    dropdownAlign = 'right',
    className,
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleAction = (action: 'profile' | 'settings' | 'logout') => {
        onAction(action);
        setIsOpen(false);
    };

    return (
        <div className={cn('relative', className)}>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    'flex items-center gap-3 rounded-lg transition-all duration-200',
                    variant === 'full'
                        ? 'w-full justify-between px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800'
                        : 'h-10 w-10 justify-center',
                    'focus:ring-2 focus:ring-terracotta-400 focus:ring-offset-2 focus:outline-none',
                    'dark:focus:ring-offset-stone-900',
                )}
            >
                {/* Avatar */}
                <div
                    className={cn(
                        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
                        'bg-gradient-to-br from-terracotta-400 to-terracotta-500',
                        'font-medium text-white shadow-sm',
                        variant === 'compact' &&
                            'hover:shadow-md hover:brightness-110',
                        'dark:shadow-none dark:hover:shadow-none',
                    )}
                >
                    {user.avatarUrl ? (
                        <img
                            src={user.avatarUrl}
                            alt={user.name}
                            className="h-full w-full rounded-full object-cover"
                        />
                    ) : (
                        <span className="text-sm">{user.initials}</span>
                    )}
                </div>

                {/* User Info (Full variant only) */}
                {variant === 'full' && (
                    <div className="flex-1 overflow-hidden text-left">
                        <Text
                            size="sm"
                            weight="medium"
                            className="truncate text-stone-900 dark:text-stone-100"
                        >
                            {user.name}
                        </Text>
                        <Text
                            size="xs"
                            variant="muted"
                            className="truncate text-stone-500 dark:text-stone-400"
                        >
                            {user.email}
                        </Text>
                    </div>
                )}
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
                                'absolute z-20 w-64',
                                dropdownAlign === 'right'
                                    ? 'right-0'
                                    : 'left-0',
                                dropdownDirection === 'down'
                                    ? 'top-full mt-2'
                                    : 'bottom-full mb-2',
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
                            {/* User Info */}
                            <div className="border-b border-stone-200/60 p-4 dark:border-stone-700/50">
                                <Text
                                    size="sm"
                                    weight="medium"
                                    className="mb-1 text-stone-900 dark:text-stone-100"
                                >
                                    {user.name}
                                </Text>
                                <Text
                                    size="xs"
                                    variant="muted"
                                    className="text-stone-500 dark:text-stone-400"
                                >
                                    {user.email}
                                </Text>
                            </div>

                            {/* Menu Items */}
                            <div className="py-1">
                                <button
                                    onClick={() => handleAction('profile')}
                                    className="flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-stone-50 dark:hover:bg-stone-700/50"
                                >
                                    <Icon
                                        icon={UserIcon}
                                        size="sm"
                                        className="text-stone-500 dark:text-stone-400"
                                    />
                                    <Text
                                        size="sm"
                                        className="text-stone-700 dark:text-stone-300"
                                    >
                                        Profile
                                    </Text>
                                </button>

                                <button
                                    onClick={() => handleAction('settings')}
                                    className="flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-stone-50 dark:hover:bg-stone-700/50"
                                >
                                    <Icon
                                        icon={Settings}
                                        size="sm"
                                        className="text-stone-500 dark:text-stone-400"
                                    />
                                    <Text
                                        size="sm"
                                        className="text-stone-700 dark:text-stone-300"
                                    >
                                        Settings
                                    </Text>
                                </button>

                                {/* Divider */}
                                <div className="border-t border-stone-200/60 dark:border-stone-700/50" />

                                <button
                                    onClick={() => handleAction('logout')}
                                    className="flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-red-50 dark:hover:bg-red-900/20"
                                >
                                    <Icon
                                        icon={LogOut}
                                        size="sm"
                                        className="text-red-600 dark:text-red-400"
                                    />
                                    <Text
                                        size="sm"
                                        className="text-red-600 dark:text-red-400"
                                    >
                                        Logout
                                    </Text>
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserMenu;
