import { cn } from '@/lib/utils';
import {
    Home,
    LayoutDashboard,
    ListTodo,
    Settings,
    Trophy,
} from 'lucide-react';
import React from 'react';
import { Icon } from '../atoms/Icon';
import { Text } from '../atoms/Text';
import { HouseholdSwitcher, type Household } from './HouseholdSwitcher';
import { UserMenu, type User } from './UserMenu';

/**
 * MainNavHorizontal Component
 *
 * Horizontal navigation bar for desktop with max-width container.
 * Fixed at top of page with centered content.
 *
 * Features:
 * - Logo on left
 * - Centered navigation links
 * - User menu on right
 * - Max-width 7xl container
 * - Dark background
 *
 * @component
 */

export interface NavLink {
    path: string;
    label: string;
    icon: 'home' | 'dashboard' | 'tasks' | 'achievements' | 'settings';
}

export interface MainNavHorizontalProps {
    /** Current active path */
    currentPath: string;
    /** Navigation handler */
    onNavigate: (path: string) => void;
    /** User's households */
    households: Household[];
    /** Switch household handler */
    onSwitchHousehold: (householdId: string) => void;
    /** Create household handler */
    onCreateHousehold: () => void;
    /** Current user */
    currentUser: User;
    /** User menu action handler */
    onUserAction: (action: string) => void;
    /** Additional className */
    className?: string;
}

const NAV_LINKS: NavLink[] = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/rooms', label: 'Rooms', icon: 'home' },
    { path: '/tasks', label: 'Tasks', icon: 'tasks' },
    { path: '/achievements', label: 'Achievements', icon: 'achievements' },
    { path: '/settings', label: 'Settings', icon: 'settings' },
];

const getIconComponent = (iconName: string) => {
    switch (iconName) {
        case 'home':
            return Home;
        case 'dashboard':
            return LayoutDashboard;
        case 'tasks':
            return ListTodo;
        case 'achievements':
            return Trophy;
        case 'settings':
            return Settings;
        default:
            return LayoutDashboard;
    }
};

export const MainNavHorizontal: React.FC<MainNavHorizontalProps> = ({
    currentPath,
    onNavigate,
    households,
    onSwitchHousehold,
    onCreateHousehold,
    currentUser,
    onUserAction,
    className,
}) => {
    return (
        <nav
            className={cn(
                'sticky top-0 z-50 w-full border-b bg-white shadow-sm',
                'border-stone-200/60 dark:border-stone-800 dark:bg-stone-900 dark:shadow-none',
                className,
            )}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <button
                    onClick={() => onNavigate('/dashboard')}
                    className="flex shrink-0 items-center gap-2"
                >
                    <div className="text-2xl">🏡</div>
                    <Text
                        size="lg"
                        weight="bold"
                        className="text-stone-900 dark:text-stone-100"
                    >
                        Kasana
                    </Text>
                </button>

                {/* Nav Links - Centered */}
                <div className="flex flex-1 items-center justify-center gap-1">
                    {NAV_LINKS.map((link) => {
                        const isActive = currentPath === link.path;
                        const IconComponent = getIconComponent(link.icon);

                        return (
                            <button
                                key={link.path}
                                onClick={() => onNavigate(link.path)}
                                className={cn(
                                    'flex items-center gap-2 rounded-lg px-3 py-2',
                                    'transition-colors duration-150',
                                    isActive
                                        ? 'bg-terracotta-500 text-stone-950 dark:bg-terracotta-500 dark:text-stone-950'
                                        : 'text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100',
                                )}
                            >
                                <Icon
                                    icon={IconComponent}
                                    size="sm"
                                    className={cn(
                                        isActive
                                            ? 'text-stone-950 dark:text-stone-950'
                                            : 'text-stone-500 dark:text-stone-500',
                                    )}
                                />
                                <Text
                                    size="sm"
                                    weight={isActive ? 'semibold' : 'normal'}
                                    className={cn(
                                        isActive
                                            ? 'text-stone-950 dark:text-stone-950'
                                            : 'text-stone-600 dark:text-stone-300',
                                    )}
                                >
                                    {link.label}
                                </Text>
                            </button>
                        );
                    })}
                </div>

                {/* Right Section: Household Switcher + User Menu */}
                <div className="flex shrink-0 items-center gap-3">
                    {/* Household Switcher */}
                    <div className="w-64">
                        <HouseholdSwitcher
                            households={households}
                            onSwitch={onSwitchHousehold}
                            onCreateNew={onCreateHousehold}
                        />
                    </div>

                    {/* User Menu */}
                    <UserMenu
                        user={currentUser}
                        onAction={onUserAction}
                        variant="compact"
                        dropdownDirection="down"
                        dropdownAlign="right"
                    />
                </div>
            </div>
        </nav>
    );
};

export default MainNavHorizontal;
