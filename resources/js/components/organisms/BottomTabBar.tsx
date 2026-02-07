import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { BarChart3, Home, LayoutDashboard, ListTodo, Menu } from 'lucide-react';
import { useState } from 'react';
import { Icon } from '../atoms/Icon';
import { Text } from '../atoms/Text';

/**
 * BottomTabBar Component
 *
 * Mobile bottom navigation bar with 4 primary tabs.
 * Fixed at bottom of screen on mobile devices only.
 *
 * Features:
 * - 4 tabs: Dashboard, Tasks, Achievements, Household
 * - Responsive: On small screens (<400px), Achievements moves to "More" menu
 * - Active state with terracotta color
 * - Icon + label for each tab
 * - Fixed bottom positioning
 * - Hidden on desktop (≥1024px)
 * - Theme-aware styling
 *
 * @component
 * @example
 * ```tsx
 * <BottomTabBar
 *   currentPath="/dashboard"
 *   onNavigate={(path) => router.visit(path)}
 * />
 * ```
 */

interface Tab {
    id: string;
    path: string;
    icon: typeof LayoutDashboard;
    label: string;
}

export interface BottomTabBarProps {
    /** Current active path */
    currentPath: string;
    /** Navigation handler */
    onNavigate: (path: string) => void;
    /** Additional className */
    className?: string;
}

const TABS: Tab[] = [
    {
        id: 'dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
        label: 'Dashboard',
    },
    {
        id: 'tasks',
        path: '/tasks',
        icon: ListTodo,
        label: 'Tasks',
    },
    {
        id: 'achievements',
        path: '/achievements',
        icon: BarChart3,
        label: 'Achievements',
    },
    {
        id: 'household',
        path: '/household',
        icon: Home,
        label: 'Household',
    },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
    currentPath,
    onNavigate,
    className,
}) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (path: string) => {
        // Dashboard exact match
        if (path === '/dashboard') {
            return currentPath === path;
        }
        // Other tabs: exact match or starts with path
        return currentPath === path || currentPath.startsWith(path);
    };

    const handleNavigate = (path: string) => {
        setMenuOpen(false);
        onNavigate(path);
    };

    // Main tabs always visible
    const mainTabs = TABS.filter((tab) => tab.id !== 'achievements');
    // Achievement tab (hidden on small screens, in menu)
    const achievementTab = TABS.find((tab) => tab.id === 'achievements')!;

    return (
        <nav
            className={cn(
                'relative flex items-center justify-around border-t border-stone-800 bg-stone-900 py-3',
                'lg:hidden', // Hidden on desktop
                className,
            )}
        >
            {/* Main tabs (Dashboard, Tasks, Settings) */}
            {mainTabs.map((tab) => {
                const active = isActive(tab.path);

                return (
                    <button
                        key={tab.id}
                        onClick={() => handleNavigate(tab.path)}
                        className="flex flex-col items-center gap-1 px-3 py-1 transition-colors duration-150 active:scale-95 min-[400px]:px-4"
                    >
                        <Icon
                            icon={tab.icon}
                            className={cn(
                                'h-[22px] w-[22px]',
                                active
                                    ? 'text-terracotta-500'
                                    : 'text-stone-500',
                            )}
                        />
                        <Text
                            size="xs"
                            className={cn(
                                active
                                    ? 'text-terracotta-500'
                                    : 'text-stone-500',
                            )}
                        >
                            {tab.label}
                        </Text>
                    </button>
                );
            })}

            {/* Achievements tab - visible on larger screens (≥400px) */}
            <button
                onClick={() => handleNavigate(achievementTab.path)}
                className="hidden flex-col items-center gap-1 px-4 py-1 transition-colors duration-150 active:scale-95 min-[400px]:flex"
            >
                <Icon
                    icon={achievementTab.icon}
                    className={cn(
                        'h-[22px] w-[22px]',
                        isActive(achievementTab.path)
                            ? 'text-terracotta-500'
                            : 'text-stone-500',
                    )}
                />
                <Text
                    size="xs"
                    className={cn(
                        isActive(achievementTab.path)
                            ? 'text-terracotta-500'
                            : 'text-stone-500',
                    )}
                >
                    {achievementTab.label}
                </Text>
            </button>

            {/* Hamburger menu - visible on small screens (<400px) */}
            <div className="relative min-[400px]:hidden">
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex flex-col items-center gap-1 px-3 py-1 transition-colors duration-150 active:scale-95"
                >
                    <Icon
                        icon={Menu}
                        className={cn(
                            'h-[22px] w-[22px]',
                            menuOpen || isActive(achievementTab.path)
                                ? 'text-terracotta-500'
                                : 'text-stone-500',
                        )}
                    />
                    <Text
                        size="xs"
                        className={cn(
                            menuOpen || isActive(achievementTab.path)
                                ? 'text-terracotta-500'
                                : 'text-stone-500',
                        )}
                    >
                        More
                    </Text>
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <>
                            {/* Backdrop */}
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setMenuOpen(false)}
                            />

                            {/* Menu */}
                            <motion.div
                                className="absolute right-0 bottom-full z-50 mb-2 w-48 overflow-hidden rounded-lg border border-stone-700/50 bg-stone-800 shadow-lg dark:shadow-none"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.15 }}
                            >
                                <button
                                    onClick={() =>
                                        handleNavigate(achievementTab.path)
                                    }
                                    className={cn(
                                        'flex w-full items-center gap-3 px-4 py-3 transition-colors duration-150',
                                        isActive(achievementTab.path)
                                            ? 'bg-terracotta-900/20 text-terracotta-300'
                                            : 'text-stone-300 hover:bg-stone-700/50',
                                    )}
                                >
                                    <Icon
                                        icon={achievementTab.icon}
                                        size="sm"
                                        className={cn(
                                            isActive(achievementTab.path)
                                                ? 'text-terracotta-300'
                                                : 'text-stone-400',
                                        )}
                                    />
                                    <Text
                                        size="sm"
                                        className={cn(
                                            isActive(achievementTab.path)
                                                ? 'text-terracotta-300'
                                                : 'text-stone-300',
                                        )}
                                    >
                                        {achievementTab.label}
                                    </Text>
                                </button>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default BottomTabBar;
