import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobileHeader } from './MobileHeader';

/**
 * MobileHeader - Mobile Top Navigation
 *
 * Compact header for mobile devices showing page title and user menu.
 * Replaces MainNav on mobile screens.
 *
 * ## Key Features
 * - 📱 Mobile-only (hidden on desktop ≥1024px)
 * - 📝 Page title display
 * - 👤 User menu integration
 * - 🎨 Clean, minimal design
 * - 🌙 Dark mode optimized
 *
 * ## Design Philosophy
 * - **Minimal** - Shows only essential information
 * - **Focused** - Page title clearly visible
 * - **Accessible** - User menu always available
 * - **Compact** - 64px height to maximize content area
 */
const meta: Meta<typeof MobileHeader> = {
    title: 'Organisms/Navigation/MobileHeader',
    component: MobileHeader,
    parameters: {
        layout: 'fullscreen',
        viewport: {
            defaultViewport: 'mobile1',
        },
        docs: {
            description: {
                component:
                    'Mobile header with page title and user menu. Hidden on desktop, shows on mobile.',
            },
        },
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div className="min-h-screen bg-stone-950">
                <Story />
                <div className="p-6">
                    <div className="space-y-4">
                        {[...Array(8)].map((_, i) => (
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
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Dashboard: Story = {
    args: {
        title: 'Dashboard',
        currentUser: {
            name: 'John Doe',
            email: 'john@example.com',
            initials: 'JD',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Dashboard page header',
            },
        },
    },
};

export const Tasks: Story = {
    args: {
        title: 'Tasks',
        currentUser: {
            name: 'Jane Smith',
            email: 'jane@example.com',
            initials: 'JS',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Tasks page header',
            },
        },
    },
};

export const Achievements: Story = {
    args: {
        title: 'Achievements',
        currentUser: {
            name: 'Mike Chen',
            email: 'mike@example.com',
            initials: 'MC',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Achievements page header',
            },
        },
    },
};

export const Household: Story = {
    args: {
        title: 'Household',
        currentUser: {
            name: 'Sarah Johnson',
            email: 'sarah@example.com',
            initials: 'SJ',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Household page header',
            },
        },
    },
};

// ============================================================================
// WITH USER AVATAR
// ============================================================================

export const WithAvatar: Story = {
    args: {
        title: 'Dashboard',
        currentUser: {
            name: 'Emma Wilson',
            email: 'emma@example.com',
            initials: 'EW',
            avatarUrl: 'https://i.pravatar.cc/150?img=5',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Header with user avatar image',
            },
        },
    },
};

// ============================================================================
// LONG TITLES
// ============================================================================

export const LongTitle: Story = {
    args: {
        title: 'Household Settings',
        currentUser: {
            name: 'Alex Rivera',
            email: 'alex@example.com',
            initials: 'AR',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Header with longer page title',
            },
        },
    },
};

// ============================================================================
// SMALL SCREEN
// ============================================================================

export const SmallScreen: Story = {
    render: (args) => (
        <div className="h-screen w-[360px] bg-stone-950">
            <MobileHeader {...args} />
            <div className="p-4">
                <h2 className="mb-4 text-lg font-medium text-white">
                    Small Screen (360px)
                </h2>
                <p className="text-sm text-stone-400">
                    Header adapts gracefully to very small screens.
                </p>
                <div className="mt-4 space-y-3">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="rounded-lg bg-stone-800 p-3">
                            <div className="mb-2 h-3 w-2/3 rounded bg-stone-700"></div>
                            <div className="h-2 w-full rounded bg-stone-700"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    ),
    args: {
        title: 'Dashboard',
        currentUser: {
            name: 'Chris Brown',
            email: 'chris@example.com',
            initials: 'CB',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Header on very small screens (360px width)',
            },
        },
    },
};
