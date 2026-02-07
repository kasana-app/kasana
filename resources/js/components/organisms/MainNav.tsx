import { cn } from '@/lib/utils';
import {
    Home,
    LayoutDashboard,
    ListTodo,
    Settings,
    Trophy,
} from 'lucide-react';
import { Icon } from '../atoms/Icon';
import { Text } from '../atoms/Text';
import { HouseholdSwitcher, type Household } from './HouseholdSwitcher';
import { UserMenu, type User } from './UserMenu';

/**
 * MainNav Component
 *
 * Primary navigation bar for the application.
 * Contains logo, nav links, household switcher, and user menu.
 *
 * Features:
 * - Application logo/branding
 * - Main navigation links with icons
 * - Active state highlighting
 * - Household switcher integration
 * - User menu integration
 * - Responsive layout (mobile stacks, desktop horizontal)
 * - Theme-aware styling
 *
 * @component
 * @example
 * ```tsx
 * <MainNav
 *   currentPath="/dashboard"
 *   households={[...]}
 *   currentUser={{...}}
 *   onNavigate={(path) => router.push(path)}
 *   onSwitchHousehold={(id) => switchHousehold(id)}
 *   onCreateHousehold={() => createNew()}
 *   onUserAction={(action) => handleAction(action)}
 * />
 * ```
 */

export interface NavLink {
    path: string;
    label: string;
    icon: 'home' | 'dashboard' | 'tasks' | 'achievements' | 'settings';
}

export interface MainNavProps {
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
            return Home;
    }
};

export const MainNav: React.FC<MainNavProps> = ({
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
                'flex flex-col gap-4 border-b border-stone-200/60 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between',
                'dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none',
                className,
            )}
        >
            {/* Mobile: Logo + User Menu Row */}
            <div className="flex items-center justify-between lg:hidden">
                {/* Logo */}
                <button
                    onClick={() => onNavigate('/dashboard')}
                    className="flex items-center gap-2"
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

                {/* User Menu (Mobile) */}
                <UserMenu user={currentUser} onAction={onUserAction} />
            </div>

            {/* Desktop: Logo + Nav Links */}
            <div className="hidden flex-col gap-4 lg:flex lg:flex-row lg:items-center">
                {/* Logo (Desktop) */}
                <button
                    onClick={() => onNavigate('/dashboard')}
                    className="flex items-center gap-2"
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

                {/* Nav Links */}
                <div className="flex gap-1">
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
                                        ? 'bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-900/20 dark:text-terracotta-300'
                                        : 'text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-700/50',
                                )}
                            >
                                <Icon
                                    icon={IconComponent}
                                    size="sm"
                                    className={cn(
                                        isActive
                                            ? 'text-terracotta-700 dark:text-terracotta-300'
                                            : 'text-stone-500 dark:text-stone-400',
                                    )}
                                />
                                <Text
                                    size="sm"
                                    weight={isActive ? 'medium' : 'normal'}
                                    className="hidden sm:inline"
                                >
                                    {link.label}
                                </Text>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Mobile: Nav Links (below logo) */}
            <div className="flex gap-1 lg:hidden">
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
                                    ? 'bg-terracotta-50 text-terracotta-700 dark:bg-terracotta-900/20 dark:text-terracotta-300'
                                    : 'text-stone-600 hover:bg-stone-100 dark:text-stone-400 dark:hover:bg-stone-700/50',
                            )}
                        >
                            <Icon
                                icon={IconComponent}
                                size="sm"
                                className={cn(
                                    isActive
                                        ? 'text-terracotta-700 dark:text-terracotta-300'
                                        : 'text-stone-500 dark:text-stone-400',
                                )}
                            />
                            <Text
                                size="sm"
                                weight={isActive ? 'medium' : 'normal'}
                                className="hidden sm:inline"
                            >
                                {link.label}
                            </Text>
                        </button>
                    );
                })}
            </div>

            {/* Right Section: Household Switcher + User Menu (Desktop) */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:gap-4">
                {/* Household Switcher */}
                <div className="w-full sm:w-64">
                    <HouseholdSwitcher
                        households={households}
                        onSwitch={onSwitchHousehold}
                        onCreateNew={onCreateHousehold}
                    />
                </div>

                {/* User Menu (Desktop) */}
                <div className="hidden lg:block">
                    <UserMenu user={currentUser} onAction={onUserAction} />
                </div>
            </div>
        </nav>
    );
};

export default MainNav;
