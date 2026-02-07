import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomTabBar } from './BottomTabBar';

/**
 * BottomTabBar - Mobile Bottom Navigation
 *
 * Fixed bottom navigation bar for mobile devices.
 * Provides quick access to the 4 main app sections.
 *
 * ## Key Features
 * - 📱 Mobile-only (hidden on desktop ≥1024px)
 * - 🎯 4 primary tabs: Dashboard, Tasks, Achievements, Household
 * - 📏 Responsive: On small screens (<400px), Achievements moves to "More" menu
 * - 🎨 Active state with terracotta color
 * - 📍 Fixed bottom positioning
 * - 🌙 Dark mode optimized
 *
 * ## Design Philosophy
 * - **Mobile-first** - Designed for thumb navigation
 * - **Always accessible** - Fixed position, always visible
 * - **Clear hierarchy** - Active state clearly highlighted
 * - **Responsive** - Adapts to very small screens (320px-400px)
 * - **Household-centric** - Quick access to household management
 * - **Consistent** - Matches prototype design
 */
const meta: Meta<typeof BottomTabBar> = {
    title: 'Organisms/Navigation/BottomTabBar',
    component: BottomTabBar,
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'mobile1',
        },
        docs: {
            description: {
                component:
                    'Mobile bottom navigation bar with 4 tabs. Fixed at bottom of screen, hidden on desktop.',
            },
        },
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div className="min-h-screen bg-stone-950 pb-20">
                <div className="p-6 text-white">
                    <h1 className="mb-2 text-2xl font-bold">Page Content</h1>
                    <p className="text-stone-400">
                        Scroll down to see the fixed bottom navigation.
                    </p>
                    <div className="mt-8 space-y-4">
                        {[...Array(10)].map((_, i) => (
                            <div
                                key={i}
                                className="rounded-lg bg-stone-800 p-4"
                            >
                                <div className="mb-2 h-4 w-3/4 rounded bg-stone-700"></div>
                                <div className="h-3 w-full rounded bg-stone-700"></div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="fixed right-0 bottom-0 left-0">
                    <Story />
                </div>
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const DashboardActive: Story = {
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        docs: {
            description: {
                story: 'Dashboard tab is active (default state)',
            },
        },
    },
};

export const TasksActive: Story = {
    args: {
        currentPath: '/tasks',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        docs: {
            description: {
                story: 'Tasks tab is active',
            },
        },
    },
};

export const AchievementsActive: Story = {
    args: {
        currentPath: '/achievements',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        docs: {
            description: {
                story: 'Achievements tab is active',
            },
        },
    },
};

export const HouseholdActive: Story = {
    args: {
        currentPath: '/household',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        docs: {
            description: {
                story: 'Household tab is active - provides access to household settings, member management, etc.',
            },
        },
    },
};

// ============================================================================
// NESTED ROUTES
// ============================================================================

export const NestedRoute: Story = {
    args: {
        currentPath: '/tasks/create',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        docs: {
            description: {
                story: 'Tasks tab remains active on nested routes like /tasks/create',
            },
        },
    },
};

// ============================================================================
// SMALL SCREEN (320px-400px) - HAMBURGER MENU
// ============================================================================

export const SmallScreen: Story = {
    render: (args) => (
        <div className="h-screen w-[360px] bg-stone-950">
            <div className="flex h-full flex-col">
                <div className="flex-1 overflow-auto p-6">
                    <h1 className="mb-4 text-xl font-bold text-white">
                        Small Screen (360px)
                    </h1>
                    <p className="mb-4 text-sm text-stone-400">
                        On screens smaller than 400px, the Achievements tab
                        moves to a "More" hamburger menu to prevent overflow.
                    </p>
                    <div className="space-y-3">
                        {[...Array(10)].map((_, i) => (
                            <div
                                key={i}
                                className="rounded-lg bg-stone-800 p-3"
                            >
                                <div className="mb-2 h-3 w-2/3 rounded bg-stone-700"></div>
                                <div className="h-2 w-full rounded bg-stone-700"></div>
                            </div>
                        ))}
                    </div>
                </div>
                <BottomTabBar {...args} />
            </div>
        </div>
    ),
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
        docs: {
            description: {
                story: 'On screens <400px, Achievements moves to "More" menu to prevent text overflow',
            },
        },
    },
};

// ============================================================================
// MOBILE VIEWPORT DEMO
// ============================================================================

export const MobileViewport: Story = {
    render: (args) => (
        <div className="h-screen w-full bg-stone-950">
            <div className="flex h-full flex-col">
                <div className="flex-1 overflow-auto p-6">
                    <h1 className="mb-4 text-2xl font-bold text-white">
                        Mobile View
                    </h1>
                    <p className="mb-4 text-stone-400">
                        This is how the bottom tab bar appears on mobile
                        devices. It's fixed at the bottom and always visible.
                    </p>
                    <div className="space-y-3">
                        {[...Array(15)].map((_, i) => (
                            <div
                                key={i}
                                className="rounded-lg bg-stone-800 p-4"
                            >
                                <div className="mb-2 h-4 w-2/3 rounded bg-stone-700"></div>
                                <div className="h-3 w-full rounded bg-stone-700"></div>
                            </div>
                        ))}
                    </div>
                </div>
                <BottomTabBar {...args} />
            </div>
        </div>
    ),
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
    },
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
        docs: {
            description: {
                story: 'Full mobile viewport demonstration with scrollable content',
            },
        },
    },
};
