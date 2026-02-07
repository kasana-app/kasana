import type { Meta, StoryObj } from '@storybook/react-vite';
import { MainNav } from './MainNav';

/**
 * MainNav - Primary Navigation Bar
 *
 * Main navigation bar that combines logo, nav links, household switcher, and user menu.
 * The complete navigation experience for the app.
 *
 * ## Key Features
 * - 🏡 Application branding/logo
 * - 🔗 Main navigation links with icons and active states
 * - 🏠 Integrated household switcher
 * - 👤 Integrated user menu
 * - 📱 Responsive layout (stacks on mobile, horizontal on desktop)
 * - 🌙 Dark mode support
 *
 * ## Design Philosophy
 * - **All-in-one** - Complete navigation in one component
 * - **Context-aware** - Highlights current page
 * - **Accessible** - Clear labels and keyboard navigation
 * - **Responsive** - Works on all screen sizes
 */
const meta: Meta<typeof MainNav> = {
    title: 'Organisms/Navigation/MainNav',
    component: MainNav,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Complete navigation bar with logo, nav links, household switcher, and user menu.',
            },
        },
    },
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
        currentUser: {
            name: 'John Doe',
            email: 'john@example.com',
            initials: 'JD',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
};

export const RoomsActive: Story = {
    args: {
        currentPath: '/rooms',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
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
                story: 'Rooms nav link is active',
            },
        },
    },
};

export const TasksActive: Story = {
    args: {
        currentPath: '/tasks',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 4, isCurrent: true },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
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
                story: 'Tasks nav link is active',
            },
        },
    },
};

export const AchievementsActive: Story = {
    args: {
        currentPath: '/achievements',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 3, isCurrent: true },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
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
                story: 'Achievements nav link is active',
            },
        },
    },
};

export const SettingsActive: Story = {
    args: {
        currentPath: '/settings',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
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
                story: 'Settings nav link is active',
            },
        },
    },
};

// ============================================================================
// MULTIPLE HOUSEHOLDS
// ============================================================================

export const MultipleHouseholds: Story = {
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 12, isCurrent: false },
            {
                id: '3',
                name: 'Vacation House',
                memberCount: 4,
                isCurrent: false,
            },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
        currentUser: {
            name: 'Robert Anderson',
            email: 'robert@example.com',
            initials: 'RA',
        },
        onUserAction: (action) => console.log('User action:', action),
    },
    parameters: {
        docs: {
            description: {
                story: 'User with multiple households can switch between them',
            },
        },
    },
};

// ============================================================================
// WITH AVATAR
// ============================================================================

export const WithUserAvatar: Story = {
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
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
                story: 'User with profile avatar image',
            },
        },
    },
};

// ============================================================================
// MOBILE VIEW
// ============================================================================

export const MobileView: Story = {
    render: (args) => (
        <div className="max-w-sm">
            <MainNav {...args} />
        </div>
    ),
    args: {
        currentPath: '/dashboard',
        onNavigate: (path) => console.log('Navigate to:', path),
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
        ],
        onSwitchHousehold: (id) => console.log('Switch to household:', id),
        onCreateHousehold: () => console.log('Create new household'),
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
                story: 'Mobile layout - elements stack vertically',
            },
        },
    },
};
