import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserMenu } from './UserMenu';

/**
 * UserMenu - User Profile Dropdown
 *
 * Dropdown menu for user profile actions.
 * Shows user info and action options (Profile, Settings, Logout).
 *
 * ## Key Features
 * - 👤 User avatar with initials or image
 * - 📧 User name and email display
 * - 🔧 Action menu (Profile, Settings, Logout)
 * - 🖱️ Click outside to close
 * - ⚡ Animated dropdown
 * - 🌙 Dark mode support
 * - 📱 Mobile-friendly
 *
 * ## Design Philosophy
 * - **Quick access** - Common user actions in one place
 * - **Clear identity** - Always shows who's logged in
 * - **Safe logout** - Logout is visually distinct (red)
 * - **Compact** - Doesn't take much space in nav
 */
const meta: Meta<typeof UserMenu> = {
    title: 'Organisms/Navigation/UserMenu',
    component: UserMenu,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'User profile dropdown with actions. Shows user info and menu options.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        user: {
            description: 'Current user object',
            control: 'object',
        },
        onAction: {
            description: 'Action handler',
            action: 'action',
        },
        className: {
            description: 'Additional CSS classes',
            control: 'text',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    args: {
        user: {
            name: 'John Doe',
            email: 'john@example.com',
            initials: 'JD',
        },
        onAction: (action) => console.log('Action:', action),
    },
};

export const WithLongName: Story = {
    args: {
        user: {
            name: 'Dr. Samantha Rodriguez-Martinez',
            email: 'samantha.rodriguez@example.com',
            initials: 'SR',
        },
        onAction: (action) => console.log('Action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'Long name and email wrap gracefully',
            },
        },
    },
};

export const WithAvatar: Story = {
    args: {
        user: {
            name: 'Jane Smith',
            email: 'jane@example.com',
            initials: 'JS',
            avatarUrl: 'https://i.pravatar.cc/150?img=1',
        },
        onAction: (action) => console.log('Action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'With avatar image instead of initials',
            },
        },
    },
};

// ============================================================================
// DIFFERENT INITIALS
// ============================================================================

export const SingleLetter: Story = {
    args: {
        user: {
            name: 'Alice',
            email: 'alice@example.com',
            initials: 'A',
        },
        onAction: (action) => console.log('Action:', action),
    },
};

export const ThreeLetters: Story = {
    args: {
        user: {
            name: 'Robert James Anderson',
            email: 'rja@example.com',
            initials: 'RJA',
        },
        onAction: (action) => console.log('Action:', action),
    },
};

// ============================================================================
// REALISTIC SCENARIOS
// ============================================================================

export const CorporateUser: Story = {
    args: {
        user: {
            name: 'Michael Chen',
            email: 'michael.chen@company.com',
            initials: 'MC',
        },
        onAction: (action) => console.log('Action:', action),
    },
};

export const PersonalUser: Story = {
    args: {
        user: {
            name: 'Sarah Johnson',
            email: 'sarah.j@gmail.com',
            initials: 'SJ',
        },
        onAction: (action) => console.log('Action:', action),
    },
};

// ============================================================================
// IN CONTEXT
// ============================================================================

export const InNavBar: Story = {
    render: (args) => (
        <div className="flex w-full max-w-4xl items-center justify-between rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none">
            <div className="flex items-center gap-2">
                <div className="text-2xl">🏡</div>
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                    Kasana
                </span>
            </div>
            <UserMenu {...args} />
        </div>
    ),
    args: {
        user: {
            name: 'John Doe',
            email: 'john@example.com',
            initials: 'JD',
        },
        onAction: (action) => console.log('Action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'UserMenu in a navigation bar context',
            },
        },
    },
};
