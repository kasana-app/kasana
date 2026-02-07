import { type User } from '@/types';
import type { Meta, StoryObj } from '@storybook/react-vite';
import KasanaAppLayout from './kasana-app-layout';

const mockUser: User = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    email_verified_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
};

/**
 * KasanaAppLayout - Main Application Layout
 *
 * Complete responsive layout system that automatically adapts:
 * - Desktop: MainNav sidebar + content
 * - Mobile: MobileHeader + content + BottomTabBar + optional FAB
 *
 * ## Key Features
 * - 📱 Fully responsive (lg breakpoint at 1024px)
 * - 🎯 Auto-detects current route
 * - 🏠 Household switching (stub for now)
 * - 👤 User menu integration
 * - ⚡ Optional FAB for quick actions
 *
 * ## Usage
 * Wrap your page content in this layout:
 * ```tsx
 * <KasanaAppLayout title="Dashboard" showFab onFabClick={() => router.visit('/tasks/create')}>
 *   <YourPageContent />
 * </KasanaAppLayout>
 * ```
 */
const meta: Meta<typeof KasanaAppLayout> = {
    title: 'Layouts/KasanaAppLayout',
    component: KasanaAppLayout,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Main application layout with responsive navigation. Desktop shows sidebar, mobile shows header + bottom tabs.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC LAYOUTS
// ============================================================================

export const Dashboard: Story = {
    args: {
        title: 'Dashboard',
        user: mockUser,
        currentPath: '/dashboard',
        children: (
            <div className="space-y-6 p-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-6">
                            <div className="mb-4 h-8 w-32 rounded bg-stone-700"></div>
                            <div className="mb-2 h-12 rounded bg-stone-700"></div>
                            <div className="h-4 w-24 rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Dashboard page with grid layout',
            },
        },
    },
};

export const Tasks: Story = {
    args: {
        title: 'Tasks',
        user: mockUser,
        currentPath: '/tasks',
        showFab: true,
        onFabClick: () => console.log('Create new task'),
        fabLabel: 'Create task',
        children: (
            <div className="space-y-4 p-6">
                <h1 className="text-2xl font-bold text-white">My Tasks</h1>
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="rounded-lg bg-stone-800 p-4">
                        <div className="mb-2 flex items-center gap-3">
                            <div className="h-5 w-5 rounded border-2 border-stone-600"></div>
                            <div className="h-5 flex-1 rounded bg-stone-700"></div>
                        </div>
                        <div className="ml-8 h-3 w-48 rounded bg-stone-700"></div>
                    </div>
                ))}
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Tasks page with FAB for creating new tasks',
            },
        },
    },
};

export const Rooms: Story = {
    args: {
        title: 'Rooms',
        user: mockUser,
        currentPath: '/rooms',
        children: (
            <div className="space-y-6 p-6">
                <h1 className="text-2xl font-bold text-white">Rooms</h1>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {['Kitchen', 'Living Room', 'Bedroom', 'Bathroom'].map(
                        (room) => (
                            <div
                                key={room}
                                className="rounded-lg bg-stone-800 p-6"
                            >
                                <h3 className="mb-4 text-lg font-semibold text-white">
                                    {room}
                                </h3>
                                <div className="space-y-2">
                                    <div className="h-4 rounded bg-stone-700"></div>
                                    <div className="h-4 w-3/4 rounded bg-stone-700"></div>
                                </div>
                            </div>
                        ),
                    )}
                </div>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Rooms page with room cards',
            },
        },
    },
};

export const Achievements: Story = {
    args: {
        title: 'Achievements',
        user: mockUser,
        currentPath: '/achievements',
        children: (
            <div className="space-y-6 p-6">
                <h1 className="text-2xl font-bold text-white">Achievements</h1>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[...Array(9)].map((_, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-4 rounded-lg bg-stone-800 p-4"
                        >
                            <div className="h-16 w-16 rounded-full bg-terracotta-500"></div>
                            <div className="flex-1">
                                <div className="mb-2 h-4 w-32 rounded bg-stone-700"></div>
                                <div className="h-3 w-24 rounded bg-stone-700"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Achievements page with badge grid',
            },
        },
    },
};

export const Settings: Story = {
    args: {
        title: 'Settings',
        user: mockUser,
        currentPath: '/settings',
        children: (
            <div className="space-y-6 p-6">
                <h1 className="text-2xl font-bold text-white">Settings</h1>
                <div className="space-y-4">
                    {[
                        'Account',
                        'Notifications',
                        'Privacy',
                        'Household',
                        'Preferences',
                    ].map((section) => (
                        <div
                            key={section}
                            className="rounded-lg bg-stone-800 p-4"
                        >
                            <h3 className="mb-3 text-lg font-semibold text-white">
                                {section}
                            </h3>
                            <div className="space-y-2">
                                {[...Array(3)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="flex items-center justify-between"
                                    >
                                        <div className="h-4 w-32 rounded bg-stone-700"></div>
                                        <div className="h-6 w-12 rounded-full bg-stone-700"></div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        docs: {
            description: {
                story: 'Settings page with section groups',
            },
        },
    },
};

// ============================================================================
// RESPONSIVE DEMOS
// ============================================================================

export const MobileView: Story = {
    args: {
        title: 'Dashboard',
        user: mockUser,
        currentPath: '/dashboard',
        showFab: true,
        onFabClick: () => console.log('FAB clicked'),
        children: (
            <div className="space-y-4 p-6">
                <h2 className="text-xl font-bold text-white">Mobile Layout</h2>
                <p className="text-stone-400">
                    Shows MobileHeader, BottomTabBar, and FAB
                </p>
                <div className="space-y-3">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-4">
                            <div className="mb-2 h-4 w-3/4 rounded bg-stone-700"></div>
                            <div className="h-3 rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
        docs: {
            description: {
                story: 'Mobile view with header, bottom nav, and FAB',
            },
        },
    },
};

export const TabletView: Story = {
    args: {
        title: 'Dashboard',
        user: mockUser,
        currentPath: '/dashboard',
        children: (
            <div className="space-y-6 p-6">
                <h2 className="text-xl font-bold text-white">Tablet Layout</h2>
                <p className="text-stone-400">Still uses mobile layout</p>
                <div className="grid gap-4 sm:grid-cols-2">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-6">
                            <div className="mb-4 h-6 w-32 rounded bg-stone-700"></div>
                            <div className="h-24 rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        viewport: {
            defaultViewport: 'tablet',
        },
        docs: {
            description: {
                story: 'Tablet view (still mobile layout until lg breakpoint)',
            },
        },
    },
};

export const DesktopSidebar: Story = {
    args: {
        title: 'Dashboard',
        user: mockUser,
        currentPath: '/dashboard',
        variant: 'sidebar',
        children: (
            <div className="space-y-6 p-6">
                <h2 className="text-xl font-bold text-white">
                    Desktop Sidebar Layout
                </h2>
                <p className="text-stone-400">Shows MainNav sidebar on left</p>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[...Array(9)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-6">
                            <div className="mb-4 h-6 w-32 rounded bg-stone-700"></div>
                            <div className="mb-2 h-24 rounded bg-stone-700"></div>
                            <div className="h-4 rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        viewport: {
            defaultViewport: 'desktop',
        },
        docs: {
            description: {
                story: 'Desktop view with vertical sidebar navigation',
            },
        },
    },
};

export const DesktopHorizontal: Story = {
    args: {
        title: 'Dashboard',
        user: mockUser,
        currentPath: '/dashboard',
        variant: 'horizontal',
        children: (
            <div className="space-y-6">
                <h2 className="text-xl font-bold text-white">
                    Desktop Horizontal Layout
                </h2>
                <p className="text-stone-400">
                    Shows horizontal nav with max-width 7xl container
                </p>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {[...Array(9)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-6">
                            <div className="mb-4 h-6 w-32 rounded bg-stone-700"></div>
                            <div className="mb-2 h-24 rounded bg-stone-700"></div>
                            <div className="h-4 rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    parameters: {
        viewport: {
            defaultViewport: 'desktop',
        },
        docs: {
            description: {
                story: 'Desktop view with horizontal navigation and max-width container',
            },
        },
    },
};
