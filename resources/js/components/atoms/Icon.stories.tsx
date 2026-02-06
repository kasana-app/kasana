import type { Meta, StoryObj } from '@storybook/react-vite';
import {
    Calendar,
    Check,
    CheckCircle,
    ChevronRight,
    Clock,
    Flame,
    Home,
    Lock,
    Mail,
    Phone,
    Plus,
    Search,
    Settings,
    Star,
    Trash,
    User,
    X,
} from 'lucide-react';
import { Icon } from './Icon';
import { Text } from './Text';

const meta = {
    title: 'Atoms/Icons/Icon',
    component: Icon,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Wrapper for Lucide icons with consistent sizing and theming. Provides size variants (xs, sm, md, lg, xl, 2xl) and color variants following the Kasana design system.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default icon (medium size, default color)
 */
export const DefaultIcon: Story = {
    args: {
        icon: Check,
    },
};

/**
 * All available sizes
 */
export const AllSizes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        xs
                    </Text>
                </div>
                <Icon icon={Star} size="xs" />
                <Text size="sm" variant="muted">
                    12px (h-3 w-3)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        sm
                    </Text>
                </div>
                <Icon icon={Star} size="sm" />
                <Text size="sm" variant="muted">
                    16px (h-4 w-4)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        md
                    </Text>
                </div>
                <Icon icon={Star} size="md" />
                <Text size="sm" variant="muted">
                    20px (h-5 w-5) - Default
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        lg
                    </Text>
                </div>
                <Icon icon={Star} size="lg" />
                <Text size="sm" variant="muted">
                    24px (h-6 w-6)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        xl
                    </Text>
                </div>
                <Icon icon={Star} size="xl" />
                <Text size="sm" variant="muted">
                    32px (h-8 w-8)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        2xl
                    </Text>
                </div>
                <Icon icon={Star} size="2xl" />
                <Text size="sm" variant="muted">
                    40px (h-10 w-10)
                </Text>
            </div>
        </div>
    ),
};

/**
 * All color variants
 */
export const ColorVariants: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Default
                    </Text>
                </div>
                <Icon icon={Star} variant="default" size="lg" />
                <Text size="sm" variant="muted">
                    Foreground color
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Muted
                    </Text>
                </div>
                <Icon icon={Star} variant="muted" size="lg" />
                <Text size="sm" variant="muted">
                    Subtle, secondary
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Primary
                    </Text>
                </div>
                <Icon icon={Star} variant="primary" size="lg" />
                <Text size="sm" variant="muted">
                    Terracotta (warmth)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Secondary
                    </Text>
                </div>
                <Icon icon={Star} variant="secondary" size="lg" />
                <Text size="sm" variant="muted">
                    Sage (balance)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Success
                    </Text>
                </div>
                <Icon icon={CheckCircle} variant="success" size="lg" />
                <Text size="sm" variant="muted">
                    Positive actions
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Warning
                    </Text>
                </div>
                <Icon icon={Clock} variant="warning" size="lg" />
                <Text size="sm" variant="muted">
                    Caution, attention
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-32">
                    <Text size="sm" weight="medium">
                        Error
                    </Text>
                </div>
                <Icon icon={X} variant="error" size="lg" />
                <Text size="sm" variant="muted">
                    Errors, destructive
                </Text>
            </div>
        </div>
    ),
};

/**
 * Common Kasana icons
 */
export const CommonIcons: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-4 gap-6">
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Check} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Check
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Home} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Home
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Calendar} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Calendar
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Clock} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Clock
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={User} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    User
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Mail} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Mail
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Lock} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Lock
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Search} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Search
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Settings} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Settings
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Star} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Star
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Plus} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Plus
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={ChevronRight} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Chevron
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Flame} size="xl" variant="warning" />
                <Text size="xs" variant="muted">
                    Flame (Streak)
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2">
                <Icon icon={Phone} size="xl" variant="primary" />
                <Text size="xs" variant="muted">
                    Phone
                </Text>
            </div>
        </div>
    ),
};

/**
 * Icons in context (buttons, inputs, etc.)
 */
export const InContext: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-6">
            <div>
                <Text size="sm" weight="semibold" className="mb-2">
                    Button Icons
                </Text>
                <div className="flex gap-2">
                    <button className="inline-flex items-center gap-2 rounded-lg bg-terracotta-500 px-4 py-2 text-white hover:bg-terracotta-600">
                        <Icon icon={Plus} size="sm" />
                        Add Task
                    </button>
                    <button className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-accent">
                        <Icon icon={Settings} size="sm" variant="muted" />
                        Settings
                    </button>
                    <button className="inline-flex items-center gap-2 rounded-lg border border-red-500 px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950">
                        <Icon icon={Trash} size="sm" variant="error" />
                        Delete
                    </button>
                </div>
            </div>

            <div>
                <Text size="sm" weight="semibold" className="mb-2">
                    List Items
                </Text>
                <div className="space-y-2">
                    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                        <Icon icon={Home} size="md" variant="primary" />
                        <Text>Living Room</Text>
                        <Icon
                            icon={ChevronRight}
                            size="sm"
                            variant="muted"
                            className="ml-auto"
                        />
                    </div>
                    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                        <Icon icon={Mail} size="md" variant="primary" />
                        <Text>Notifications</Text>
                        <Icon
                            icon={ChevronRight}
                            size="sm"
                            variant="muted"
                            className="ml-auto"
                        />
                    </div>
                    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                        <Icon icon={User} size="md" variant="primary" />
                        <Text>Profile Settings</Text>
                        <Icon
                            icon={ChevronRight}
                            size="sm"
                            variant="muted"
                            className="ml-auto"
                        />
                    </div>
                </div>
            </div>

            <div>
                <Text size="sm" weight="semibold" className="mb-2">
                    Status Indicators
                </Text>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <Icon icon={CheckCircle} size="md" variant="success" />
                        <Text size="sm">Completed</Text>
                    </div>
                    <div className="flex items-center gap-2">
                        <Icon icon={Clock} size="md" variant="warning" />
                        <Text size="sm">In Progress</Text>
                    </div>
                    <div className="flex items-center gap-2">
                        <Icon icon={X} size="md" variant="error" />
                        <Text size="sm">Failed</Text>
                    </div>
                </div>
            </div>
        </div>
    ),
};

/**
 * Icon with text alignment
 */
export const WithText: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <Icon icon={Calendar} size="sm" variant="muted" />
                <Text size="sm">Due today</Text>
            </div>
            <div className="flex items-center gap-2">
                <Icon icon={Clock} size="sm" variant="muted" />
                <Text size="sm">10 minutes</Text>
            </div>
            <div className="flex items-center gap-2">
                <Icon icon={Home} size="sm" variant="muted" />
                <Text size="sm">Kitchen</Text>
            </div>
            <div className="flex items-center gap-2">
                <Icon icon={User} size="sm" variant="muted" />
                <Text size="sm">Assigned to John</Text>
            </div>
        </div>
    ),
};
