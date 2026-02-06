import type { Meta, StoryObj } from '@storybook/react-vite';
import { MonoText } from './MonoText';

const meta = {
    title: 'Atoms/Typography/MonoText',
    component: MonoText,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Kasana MonoText component using JetBrains Mono font (--font-mono). Designed for numbers, stats, streaks, and timers with tabular-nums for perfect alignment.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: 'select',
            options: [
                'xs',
                'sm',
                'base',
                'lg',
                'xl',
                '2xl',
                '3xl',
                '4xl',
                '5xl',
            ],
            description: 'Text size',
        },
        weight: {
            control: 'select',
            options: ['normal', 'medium', 'semibold'],
            description: 'Font weight',
        },
        variant: {
            control: 'select',
            options: [
                'default',
                'muted',
                'primary',
                'secondary',
                'streak',
                'xp',
                'level-up',
            ],
            description: 'Color variant',
        },
        as: {
            control: 'select',
            options: ['span', 'div', 'p'],
            description: 'HTML element to render',
        },
    },
} satisfies Meta<typeof MonoText>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default mono text - perfect for numbers and stats
 */
export const Default: Story = {
    args: {
        children: '14',
    },
};

/**
 * All sizes from xs (12px) to 5xl (48px)
 */
export const AllSizes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-6">
            <div>
                <MonoText size="xs">12</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    Extra Small (xs) — 12px — Small counters
                </p>
            </div>

            <div>
                <MonoText size="sm">14</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    Small (sm) — 14px — Timestamps, small stats
                </p>
            </div>

            <div>
                <MonoText size="base">16</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    Base (default) — 16px — Default mono text
                </p>
            </div>

            <div>
                <MonoText size="lg">24</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    Large (lg) — 18px — Emphasized numbers
                </p>
            </div>

            <div>
                <MonoText size="xl">73</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    Extra Large (xl) — 20px — Large stats
                </p>
            </div>

            <div>
                <MonoText size="2xl">100</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    2X Large (2xl) — 24px — Big numbers
                </p>
            </div>

            <div>
                <MonoText size="3xl">1,250</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    3X Large (3xl) — 30px — Feature stats
                </p>
            </div>

            <div>
                <MonoText size="4xl">30</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    4X Large (4xl) — 36px — Hero numbers
                </p>
            </div>

            <div>
                <MonoText size="5xl">🔥 90</MonoText>
                <p className="mt-1 text-xs text-muted-foreground">
                    5X Large (5xl) — 48px — Celebration numbers (streak)
                </p>
            </div>
        </div>
    ),
};

/**
 * Font weights for different emphasis
 */
export const AllWeights: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-3">
            <div>
                <MonoText size="2xl" weight="normal">
                    142
                </MonoText>
                <p className="text-sm text-muted-foreground">
                    Normal (400) — Default
                </p>
            </div>
            <div>
                <MonoText size="2xl" weight="medium">
                    142
                </MonoText>
                <p className="text-sm text-muted-foreground">
                    Medium (500) — Slightly emphasized
                </p>
            </div>
            <div>
                <MonoText size="2xl" weight="semibold">
                    142
                </MonoText>
                <p className="text-sm text-muted-foreground">
                    Semibold (600) — Strong emphasis
                </p>
            </div>
        </div>
    ),
};

/**
 * Color variants for different contexts
 */
export const AllVariants: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-3">
            <div>
                <MonoText size="2xl" variant="default">
                    73%
                </MonoText>
                <p className="text-sm text-muted-foreground">Default</p>
            </div>
            <div>
                <MonoText size="2xl" variant="muted">
                    10:45
                </MonoText>
                <p className="text-sm text-muted-foreground">Muted</p>
            </div>
            <div>
                <MonoText size="2xl" variant="primary">
                    14
                </MonoText>
                <p className="text-sm text-muted-foreground">
                    Primary (Terracotta)
                </p>
            </div>
            <div>
                <MonoText size="2xl" variant="secondary">
                    8
                </MonoText>
                <p className="text-sm text-muted-foreground">
                    Secondary (Sage)
                </p>
            </div>
            <div>
                <MonoText size="2xl" variant="streak">
                    🔥 30
                </MonoText>
                <p className="text-sm text-muted-foreground">Streak (Amber)</p>
            </div>
            <div>
                <MonoText size="2xl" variant="xp">
                    +250 XP
                </MonoText>
                <p className="text-sm text-muted-foreground">XP (Sage)</p>
            </div>
            <div>
                <MonoText size="2xl" variant="level-up">
                    Level 5
                </MonoText>
                <p className="text-sm text-muted-foreground">
                    Level Up (Terracotta)
                </p>
            </div>
        </div>
    ),
};

/**
 * Tabular nums demonstration - perfect alignment for changing numbers
 */
export const TabularNums: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-4">
            <div>
                <p className="mb-2 text-sm font-semibold">
                    Without Tabular Nums (Not Monospace):
                </p>
                <div className="space-y-1 font-body">
                    <div>Balance: 1,111</div>
                    <div>Balance: 2,222</div>
                    <div>Balance: 3,333</div>
                    <div>Balance: 8,888</div>
                </div>
            </div>

            <div>
                <p className="mb-2 text-sm font-semibold">
                    With Tabular Nums (MonoText):
                </p>
                <div className="space-y-1">
                    <div>
                        Balance: <MonoText>1,111</MonoText>
                    </div>
                    <div>
                        Balance: <MonoText>2,222</MonoText>
                    </div>
                    <div>
                        Balance: <MonoText>3,333</MonoText>
                    </div>
                    <div>
                        Balance: <MonoText>8,888</MonoText>
                    </div>
                </div>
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
            {/* Streak Counter */}
            <div className="rounded-lg bg-terracotta-500 p-8 text-center text-white">
                <MonoText size="5xl" weight="semibold">
                    🔥 14
                </MonoText>
                <p className="mt-2 text-lg">Day Streak!</p>
            </div>

            {/* Progress Ring */}
            <div className="rounded-lg border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Today's Progress
                        </p>
                        <MonoText size="3xl" weight="semibold">
                            73%
                        </MonoText>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">
                            Tasks Done
                        </p>
                        <MonoText size="2xl" variant="muted">
                            8/11
                        </MonoText>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                    <MonoText size="2xl" weight="semibold" variant="streak">
                        30
                    </MonoText>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Day Streak
                    </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                    <MonoText size="2xl" weight="semibold" variant="xp">
                        1,250
                    </MonoText>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Total XP
                    </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 text-center">
                    <MonoText size="2xl" weight="semibold" variant="level-up">
                        Level 5
                    </MonoText>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Current Level
                    </p>
                </div>
            </div>

            {/* Task List with Times */}
            <div className="space-y-3">
                <h3 className="font-semibold">Today's Tasks</h3>
                <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                        <span>Clean kitchen</span>
                        <MonoText size="sm" variant="muted">
                            10 min
                        </MonoText>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                        <span>Vacuum living room</span>
                        <MonoText size="sm" variant="muted">
                            15 min
                        </MonoText>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border border-border bg-card p-3">
                        <span>Take out trash</span>
                        <MonoText size="sm" variant="muted">
                            5 min
                        </MonoText>
                    </div>
                </div>
                <div className="mt-4 text-right">
                    <span className="text-sm text-muted-foreground">
                        Total time:{' '}
                    </span>
                    <MonoText weight="semibold">30 min</MonoText>
                </div>
            </div>

            {/* Timestamp Example */}
            <div className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="font-medium">Task completed</p>
                        <p className="text-sm text-muted-foreground">
                            Great job! Keep up the streak.
                        </p>
                    </div>
                    <MonoText size="xs" variant="muted">
                        10:45 AM
                    </MonoText>
                </div>
            </div>
        </div>
    ),
};
