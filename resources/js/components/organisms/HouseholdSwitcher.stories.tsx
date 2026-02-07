import type { Meta, StoryObj } from '@storybook/react-vite';
import { HouseholdSwitcher } from './HouseholdSwitcher';

/**
 * HouseholdSwitcher - Switch Between Households
 *
 * Dropdown menu for switching between user's households.
 * Shows current household, lists all options, and allows creating new ones.
 *
 * ## Key Features
 * - 🏠 Current household display with member count
 * - 📋 Dropdown list of all households
 * - ✓ Visual indicator for current household
 * - ➕ "Create New Household" option
 * - 🖱️ Click outside to close
 * - ⚡ Animated dropdown with chevron rotation
 * - 🌙 Dark mode support
 * - 📱 Mobile-friendly
 *
 * ## Design Philosophy
 * - **Quick switching** - Minimal clicks to change households
 * - **Clear current state** - Always know which household is active
 * - **Discoverable** - Easy to find "create new" option
 * - **Responsive** - Works on mobile and desktop
 *
 * ## Usage Patterns
 * - Main navigation bar (top-level)
 * - Settings page
 * - Household management screens
 */
const meta: Meta<typeof HouseholdSwitcher> = {
    title: 'Organisms/Navigation/HouseholdSwitcher',
    component: HouseholdSwitcher,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Dropdown for switching between households with create new option.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        households: {
            description: "List of user's households",
            control: 'object',
        },
        onSwitch: {
            description: 'Switch household handler',
            action: 'switched',
        },
        onCreateNew: {
            description: 'Create new household handler',
            action: 'create-new',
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
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
};

export const Single: Story = {
    args: {
        households: [
            { id: '1', name: 'My Home', memberCount: 1, isCurrent: true },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Single household - can still create new',
            },
        },
    },
};

export const Many: Story = {
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
            {
                id: '3',
                name: 'Vacation House',
                memberCount: 3,
                isCurrent: false,
            },
            {
                id: '4',
                name: 'Parents House',
                memberCount: 2,
                isCurrent: false,
            },
            { id: '5', name: 'Apartment', memberCount: 1, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Multiple households - dropdown becomes scrollable',
            },
        },
    },
};

// ============================================================================
// MEMBER COUNT VARIATIONS
// ============================================================================

export const SoloHousehold: Story = {
    args: {
        households: [
            { id: '1', name: 'My Apartment', memberCount: 1, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 8, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Solo household (1 member) shows singular "member"',
            },
        },
    },
};

export const LargeHousehold: Story = {
    args: {
        households: [
            { id: '1', name: 'Shared House', memberCount: 12, isCurrent: true },
            { id: '2', name: 'My Room', memberCount: 1, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Large household with many members',
            },
        },
    },
};

// ============================================================================
// REALISTIC SCENARIOS
// ============================================================================

export const HomeAndWork: Story = {
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 4, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 12, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Common scenario - home and work households',
            },
        },
    },
};

export const Family: Story = {
    args: {
        households: [
            { id: '1', name: 'Our House', memberCount: 2, isCurrent: false },
            { id: '2', name: 'Mom & Dad', memberCount: 2, isCurrent: true },
            {
                id: '3',
                name: 'Vacation Cabin',
                memberCount: 6,
                isCurrent: false,
            },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Family with multiple properties',
            },
        },
    },
};

export const Roommates: Story = {
    args: {
        households: [
            { id: '1', name: 'Our Apartment', memberCount: 3, isCurrent: true },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Roommate scenario with shared household',
            },
        },
    },
};

// ============================================================================
// LONG NAMES
// ============================================================================

export const LongNames: Story = {
    args: {
        households: [
            {
                id: '1',
                name: 'The Big Family House on Elm Street',
                memberCount: 5,
                isCurrent: true,
            },
            {
                id: '2',
                name: 'Downtown Corporate Office Building',
                memberCount: 20,
                isCurrent: false,
            },
            {
                id: '3',
                name: 'Mountain Vacation Retreat',
                memberCount: 3,
                isCurrent: false,
            },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Long household names wrap gracefully',
            },
        },
    },
};

// ============================================================================
// GRID LAYOUTS
// ============================================================================

export const InNavBar: Story = {
    render: (args) => (
        <div className="flex w-full max-w-4xl items-center justify-between rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none">
            {/* Logo */}
            <div className="flex items-center gap-2">
                <div className="text-2xl">🏡</div>
                <span className="font-semibold text-stone-900 dark:text-stone-100">
                    Kasana
                </span>
            </div>

            {/* Household Switcher */}
            <div className="w-64">
                <HouseholdSwitcher {...args} />
            </div>

            {/* User Menu Placeholder */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-terracotta-400 to-terracotta-500 text-white">
                JD
            </div>
        </div>
    ),
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'HouseholdSwitcher in a navigation bar context',
            },
        },
    },
};

export const MobileView: Story = {
    render: (args) => (
        <div className="w-full max-w-sm">
            <HouseholdSwitcher {...args} />
        </div>
    ),
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
            {
                id: '3',
                name: 'Vacation House',
                memberCount: 3,
                isCurrent: false,
            },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'Mobile-optimized view (constrained width)',
            },
        },
    },
};

// ============================================================================
// INTERACTIVE STATE
// ============================================================================

export const NoHouseholds: Story = {
    args: {
        households: [],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
    },
    parameters: {
        docs: {
            description: {
                story: 'No households - shows "Select Household" placeholder',
            },
        },
    },
};

export const CustomWidth: Story = {
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
        className: 'w-80',
    },
    parameters: {
        docs: {
            description: {
                story: 'Custom width via className',
            },
        },
    },
};

// ============================================================================
// DROPDOWN DIRECTION & ALIGNMENT
// ============================================================================

export const DropdownUp: Story = {
    render: (args) => (
        <div className="flex h-96 items-end">
            <div className="w-64">
                <HouseholdSwitcher {...args} />
            </div>
        </div>
    ),
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
        dropdownDirection: 'up',
    },
    parameters: {
        docs: {
            description: {
                story: 'Dropdown opens upward (for sidebar footer positioning)',
            },
        },
    },
};

export const SidebarFooter: Story = {
    render: (args) => (
        <div className="flex h-screen w-64 flex-col rounded-lg bg-stone-900 p-4">
            <div className="mb-4 text-white">
                <h2 className="text-lg font-bold">Sidebar</h2>
                <p className="text-sm text-stone-400">Scroll to bottom</p>
            </div>
            <div className="flex-1"></div>
            <HouseholdSwitcher {...args} />
            <div className="mt-3 flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-stone-800">
                <div className="h-10 w-10 rounded-full bg-terracotta-500"></div>
                <div className="flex-1 text-white">
                    <div className="text-sm font-medium">John Doe</div>
                    <div className="text-xs text-stone-400">
                        john@example.com
                    </div>
                </div>
            </div>
        </div>
    ),
    args: {
        households: [
            { id: '1', name: 'Home', memberCount: 2, isCurrent: true },
            { id: '2', name: 'Office', memberCount: 5, isCurrent: false },
        ],
        onSwitch: (id) => console.log('Switch to', id),
        onCreateNew: () => console.log('Create new household'),
        dropdownDirection: 'up',
        dropdownAlign: 'left',
    },
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                story: 'Sidebar footer use case: opens up, aligns left',
            },
        },
    },
};
