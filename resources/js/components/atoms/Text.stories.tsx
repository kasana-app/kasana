import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta = {
    title: 'Atoms/Typography/Text',
    component: Text,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Kasana Text component using Plus Jakarta Sans font (--font-body). Provides consistent sizing, colors, and weights for all body text.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
            description: 'Text size',
        },
        weight: {
            control: 'select',
            options: ['normal', 'medium', 'semibold', 'bold'],
            description: 'Font weight',
        },
        variant: {
            control: 'select',
            options: [
                'default',
                'muted',
                'primary',
                'secondary',
                'success',
                'warning',
                'error',
                'overdue',
                'due-today',
                'upcoming',
            ],
            description: 'Color variant',
        },
        as: {
            control: 'select',
            options: ['p', 'span', 'div', 'label'],
            description: 'HTML element to render',
        },
    },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default text - base size, normal weight, default color
 */
export const Default: Story = {
    args: {
        children: 'Clean kitchen counters and wipe down all surfaces.',
    },
};

/**
 * All text sizes from xs (12px) to 2xl (24px)
 */
export const AllSizes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-4">
            <div>
                <Text size="xs">
                    Extra Small (xs) — 12px — Captions, timestamps
                </Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    size="xs"
                </code>
            </div>

            <div>
                <Text size="sm">
                    Small (sm) — 14px — Secondary text, metadata
                </Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    size="sm"
                </code>
            </div>

            <div>
                <Text size="base">
                    Base (default) — 16px — Default body text
                </Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    size="base"
                </code>
            </div>

            <div>
                <Text size="lg">Large (lg) — 18px — Emphasized body text</Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    size="lg"
                </code>
            </div>

            <div>
                <Text size="xl">Extra Large (xl) — 20px — Large body text</Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    size="xl"
                </code>
            </div>

            <div>
                <Text size="2xl">
                    2X Large (2xl) — 24px — Very large body text
                </Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    size="2xl"
                </code>
            </div>
        </div>
    ),
};

/**
 * Font weights: normal (400), medium (500), semibold (600), bold (700)
 */
export const AllWeights: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-2">
            <Text weight="normal">Normal Weight (400) — Default body text</Text>
            <Text weight="medium">
                Medium Weight (500) — Slightly emphasized
            </Text>
            <Text weight="semibold">
                Semibold Weight (600) — Emphasized text
            </Text>
            <Text weight="bold">Bold Weight (700) — Strong emphasis</Text>
        </div>
    ),
};

/**
 * Color variants for different use cases
 */
export const AllVariants: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-3">
            <Text variant="default">Default — Standard foreground color</Text>
            <Text variant="muted">Muted — Secondary information</Text>
            <Text variant="primary">Primary — Terracotta (warmth)</Text>
            <Text variant="secondary">Secondary — Sage (balance)</Text>
            <Text variant="success">Success — Task completed</Text>
            <Text variant="warning">Warning — Needs attention</Text>
            <Text variant="error">Error — Something went wrong</Text>
            <Text variant="overdue">Overdue — Task past due</Text>
            <Text variant="due-today">Due Today — Task due today</Text>
            <Text variant="upcoming">Upcoming — Task in future</Text>
        </div>
    ),
};

/**
 * Render as different HTML elements
 */
export const AsElement: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-4">
            <div>
                <Text as="p">Paragraph element (default)</Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    as="p"
                </code>
            </div>

            <div>
                <Text as="span">Inline span element</Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    as="span"
                </code>
            </div>

            <div>
                <Text as="div">Block div element</Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    as="div"
                </code>
            </div>

            <div>
                <Text as="label">Label element (for forms)</Text>
                <code className="mt-1 block text-xs text-muted-foreground">
                    as="label"
                </code>
            </div>
        </div>
    ),
};

/**
 * Real-world Kasana examples
 */
export const KasanaExamples: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-8">
            {/* Task Card Example */}
            <div className="rounded-lg border border-border bg-card p-4">
                <Text size="lg" weight="semibold">
                    Clean kitchen counters
                </Text>
                <Text size="sm" variant="muted" className="mt-1">
                    🍳 Kitchen · 10 min
                </Text>
                <Text size="sm" variant="due-today" className="mt-2">
                    Due today
                </Text>
            </div>

            {/* Streak Counter Example */}
            <div className="rounded-lg bg-terracotta-500 p-6 text-center text-white">
                <Text size="2xl" weight="bold">
                    🔥 14 Day Streak
                </Text>
                <Text size="sm" className="mt-2">
                    Keep it up!
                </Text>
            </div>

            {/* Task List Example */}
            <div>
                <Text size="xl" weight="semibold" className="mb-4">
                    Today's Tasks (4)
                </Text>
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <Text>Clean bathroom sink</Text>
                        <Text size="sm" variant="muted">
                            5 min
                        </Text>
                    </div>
                    <div className="flex items-center justify-between">
                        <Text>Vacuum living room</Text>
                        <Text size="sm" variant="muted">
                            15 min
                        </Text>
                    </div>
                    <div className="flex items-center justify-between">
                        <Text variant="overdue">Take out trash (Overdue)</Text>
                        <Text size="sm" variant="muted">
                            5 min
                        </Text>
                    </div>
                </div>
            </div>

            {/* Meta Information Example */}
            <div className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <Text weight="medium">Weekly Progress</Text>
                        <Text size="sm" variant="muted">
                            73% complete
                        </Text>
                    </div>
                    <Text size="xs" variant="muted">
                        Updated 2 min ago
                    </Text>
                </div>
            </div>

            {/* Error State Example */}
            <div className="rounded-lg border border-[#dc4a4a] bg-[#dc4a4a]/10 p-4">
                <Text variant="error" weight="semibold">
                    Failed to sync
                </Text>
                <Text size="sm" className="mt-1">
                    Please check your internet connection and try again.
                </Text>
            </div>
        </div>
    ),
};
