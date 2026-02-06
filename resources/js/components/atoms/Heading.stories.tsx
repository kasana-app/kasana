import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';

const meta = {
    title: 'Atoms/Typography/Heading',
    component: Heading,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Kasana Heading component using Outfit font (--font-display). Supports semantic HTML levels with independent visual styling.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        level: {
            control: 'select',
            options: [1, 2, 3, 4, 5, 6],
            description: 'Visual level - controls size and weight',
        },
        as: {
            control: 'select',
            options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
            description:
                'Semantic HTML element (defaults to match level for accessibility)',
        },
        children: {
            control: 'text',
            description: 'Content to display',
        },
    },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * All heading levels from 1 (largest) to 6 (smallest)
 * Uses Outfit font family for warm, modern feel
 */
export const AllLevels: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-6">
            <div>
                <Heading level={1}>Level 1 — Hero & Celebrations</Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    48px / 60px — For streak numbers, big achievements, hero
                    stats
                </p>
            </div>

            <div>
                <Heading level={2}>Level 2 — Page Titles</Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    36px / 48px — Main page headings like "My Tasks" or "Weekly
                    Overview"
                </p>
            </div>

            <div>
                <Heading level={3}>Level 3 — Section Headers</Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    30px / 36px — Section dividers like "Today's Tasks" or
                    "Overdue"
                </p>
            </div>

            <div>
                <Heading level={4}>Level 4 — Card Titles</Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    24px / 30px — TaskCard headings, RoomCard names
                </p>
            </div>

            <div>
                <Heading level={5}>Level 5 — Subsections</Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    20px / 24px — Smaller groupings within sections
                </p>
            </div>

            <div>
                <Heading level={6}>Level 6 — Small Headers</Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    18px / 20px — Compact headers for dense interfaces
                </p>
            </div>
        </div>
    ),
};

/**
 * Default heading (level 1) - Hero size for celebrations and big numbers
 */
export const Default: Story = {
    args: {
        level: 1,
        children: '🔥 30 Day Streak!',
    },
};

/**
 * Page title (level 2) - Most common use case
 */
export const PageTitle: Story = {
    args: {
        level: 2,
        children: 'My Tasks',
    },
};

/**
 * Section header (level 3) - For grouping tasks
 */
export const SectionHeader: Story = {
    args: {
        level: 3,
        children: "Today's Tasks",
    },
};

/**
 * Card title (level 4) - For TaskCard and RoomCard
 */
export const CardTitle: Story = {
    args: {
        level: 4,
        children: 'Clean kitchen counters',
    },
};

/**
 * Colored headings using Kasana palette
 */
export const ColoredHeadings: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-4">
            <Heading level={2} className="text-terracotta-500">
                Terracotta Heading (Primary)
            </Heading>
            <Heading level={2} className="text-sage-400">
                Sage Heading (Secondary)
            </Heading>
            <Heading level={2} className="text-stone-400">
                Stone Heading (Neutral)
            </Heading>
            <Heading level={2} className="text-[#f59e0b]">
                Streak Gold Heading
            </Heading>
            <Heading level={2} className="text-[#a855f7]">
                Achievement Purple Heading
            </Heading>
        </div>
    ),
};

/**
 * Semantic vs Visual Level
 * Visual level can differ from semantic HTML level for accessibility
 */
export const SemanticVsVisual: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: { children: '' } as any,
    render: () => (
        <div className="space-y-4">
            <div>
                <Heading level={3} as="h1">
                    Visually Level 3, Semantically H1
                </Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    Use this when you need smaller visual size but it's the main
                    page heading
                </p>
            </div>

            <div>
                <Heading level={2} as="h3">
                    Visually Level 2, Semantically H3
                </Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                    Keeps proper heading hierarchy while controlling visual size
                </p>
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
            {/* Celebration */}
            <div className="rounded-lg bg-terracotta-500 p-8 text-center text-white">
                <Heading level={1}>🔥 14</Heading>
                <p className="mt-2 text-lg">Day Streak!</p>
            </div>

            {/* Page Header */}
            <div>
                <Heading level={2}>My Tasks</Heading>
                <p className="mt-2 text-muted-foreground">4 tasks due today</p>
            </div>

            {/* Section with Tasks */}
            <div>
                <Heading level={3} className="mb-4">
                    Today's Tasks
                </Heading>
                <div className="space-y-2">
                    <div className="rounded-lg border border-border bg-card p-4">
                        <Heading level={4} className="text-base">
                            Clean kitchen counters
                        </Heading>
                        <p className="mt-1 text-sm text-muted-foreground">
                            🍳 Kitchen · 10 min
                        </p>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-4">
                        <Heading level={4} className="text-base">
                            Take out trash
                        </Heading>
                        <p className="mt-1 text-sm text-muted-foreground">
                            🏠 General · 5 min
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
};
