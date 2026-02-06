import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { EmojiIcon } from '../atoms/EmojiIcon';
import { Heading } from '../atoms/Heading';
import { ProgressRing } from './ProgressRing';

/**
 * ProgressRing displays circular progress indicators with customizable size, colors, and center content.
 *
 * ## Usage
 *
 * Use ProgressRing to show percentage-based progress (0-100%):
 * - Daily task completion (8 of 10 tasks)
 * - Weekly progress overview
 * - Room completion tracking
 * - Streak milestones
 *
 * ### Design Principles
 * - **Auto-coloring**: Green (sage-400) at 100%, terracotta-500 otherwise
 * - **Smooth animation**: 700ms ease-out transition
 * - **Center content**: Flexible children slot for text, icons, etc.
 * - **Size variants**: sm (80px), md (120px), lg (160px), xl (200px)
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 32-66
 */
const meta: Meta<typeof ProgressRing> = {
    title: 'Molecules/Progress/ProgressRing',
    component: ProgressRing,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Circular progress indicator showing percentage completion with customizable size and colors.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        progress: {
            control: { type: 'range', min: 0, max: 100, step: 1 },
            description: 'Progress value from 0-100',
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg', 'xl'],
            description: 'Size variant',
        },
        strokeWidth: {
            control: { type: 'range', min: 4, max: 16, step: 1 },
            description: 'Stroke width in pixels (overrides size defaults)',
        },
        color: {
            control: 'color',
            description:
                'Color for completed progress (default: terracotta-500, sage-400 at 100%)',
        },
        trackColor: {
            control: 'color',
            description: 'Background track color (default: stone-700)',
        },
    },
};

export default meta;
type Story = StoryObj<typeof ProgressRing>;

// ============================================================================
// Basic Examples
// ============================================================================

export const Default: Story = {
    args: {
        progress: 67,
        size: 'md',
        children: (
            <div className="text-center">
                <div className="font-heading text-2xl font-bold text-stone-950 dark:text-stone-100">
                    67%
                </div>
            </div>
        ),
    },
};

export const TaskCompletion: Story = {
    args: {
        progress: 80,
        size: 'md',
        children: (
            <div className="text-center">
                <div className="font-heading text-2xl font-bold text-stone-950 dark:text-stone-100">
                    8/10
                </div>
                <div className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    80%
                </div>
            </div>
        ),
    },
};

export const Complete: Story = {
    args: {
        progress: 100,
        size: 'md',
        children: (
            <div className="text-center">
                <div className="font-heading text-2xl font-bold text-sage-400">
                    ✓
                </div>
                <div className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Done!
                </div>
            </div>
        ),
    },
};

export const Empty: Story = {
    args: {
        progress: 0,
        size: 'md',
        children: (
            <div className="text-center">
                <div className="font-heading text-2xl font-bold text-stone-600 dark:text-stone-400">
                    0/10
                </div>
                <div className="font-mono text-xs text-stone-700 dark:text-stone-500">
                    Start
                </div>
            </div>
        ),
    },
};

// ============================================================================
// Size Variants
// ============================================================================

export const AllSizes: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-8">
            <div className="flex flex-col items-center gap-2">
                <ProgressRing progress={75} size="sm">
                    <div className="text-center">
                        <div className="font-heading text-sm font-bold text-stone-950 dark:text-stone-100">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Small (80px)
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing progress={75} size="md">
                    <div className="text-center">
                        <div className="font-heading text-2xl font-bold text-stone-950 dark:text-stone-100">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Medium (120px)
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing progress={75} size="lg">
                    <div className="text-center">
                        <div className="font-heading text-3xl font-bold text-stone-950 dark:text-stone-100">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Large (160px)
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing progress={75} size="xl">
                    <div className="text-center">
                        <div className="font-heading text-4xl font-bold text-stone-950 dark:text-stone-100">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    X-Large (200px)
                </p>
            </div>
        </div>
    ),
};

// ============================================================================
// Progress States
// ============================================================================

export const ProgressStates: Story = {
    render: () => (
        <div className="flex flex-wrap gap-6">
            {[0, 25, 50, 75, 100].map((progress) => (
                <div
                    key={progress}
                    className="flex flex-col items-center gap-2"
                >
                    <ProgressRing progress={progress} size="md">
                        <div className="text-center">
                            <div className="font-heading text-2xl font-bold text-stone-950 dark:text-stone-100">
                                {progress}%
                            </div>
                        </div>
                    </ProgressRing>
                    <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                        {progress === 0 && 'Not started'}
                        {progress === 25 && 'Just started'}
                        {progress === 50 && 'Halfway'}
                        {progress === 75 && 'Almost done'}
                        {progress === 100 && 'Complete ✓'}
                    </p>
                </div>
            ))}
        </div>
    ),
};

// ============================================================================
// Real-World Examples
// ============================================================================

export const DailyProgress: Story = {
    render: () => (
        <div className="rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <Heading
                        level={2}
                        className="mb-1 text-stone-950 dark:text-stone-100"
                    >
                        Today's Progress
                    </Heading>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                        Keep going to maintain your streak!
                    </p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-stone-200 px-3 py-1.5 dark:bg-stone-800">
                    <EmojiIcon emoji="fire" size="md" />
                    <span className="font-heading text-lg font-bold text-stone-950 dark:text-stone-100">
                        14
                    </span>
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                        days
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-8">
                <ProgressRing progress={80} size="lg">
                    <div className="text-center">
                        <div className="font-heading text-3xl font-bold text-stone-950 dark:text-stone-100">
                            8/10
                        </div>
                        <div className="font-mono text-xs text-stone-600 dark:text-stone-400">
                            80%
                        </div>
                    </div>
                </ProgressRing>

                <div className="flex-1">
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm text-stone-600 dark:text-stone-400">
                            Tasks completed
                        </span>
                        <span className="font-mono text-sm font-semibold text-terracotta-500">
                            2 remaining
                        </span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="h-2 flex-1 rounded-full bg-stone-700">
                                <div
                                    className="h-2 rounded-full bg-terracotta-500 transition-all duration-500"
                                    style={{ width: '80%' }}
                                />
                            </div>
                        </div>
                        <p className="text-xs text-stone-700 dark:text-stone-500">
                            Complete 2 more tasks to reach your daily goal
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const RoomProgress: Story = {
    render: () => (
        <div className="flex gap-4">
            <div className="rounded-xl bg-stone-200 p-4 dark:bg-stone-800">
                <div className="mb-3 text-2xl">🍳</div>
                <Heading
                    level={3}
                    className="mb-3 text-stone-950 dark:text-stone-100"
                >
                    Kitchen
                </Heading>
                <ProgressRing progress={60} size="md">
                    <div className="text-center">
                        <div className="font-heading text-xl font-bold text-stone-950 dark:text-stone-100">
                            3/5
                        </div>
                    </div>
                </ProgressRing>
                <p className="mt-3 text-center font-mono text-xs text-stone-600 dark:text-stone-400">
                    60% complete
                </p>
            </div>

            <div className="rounded-xl bg-stone-200 p-4 dark:bg-stone-800">
                <div className="mb-3 text-2xl">🛁</div>
                <Heading
                    level={3}
                    className="mb-3 text-stone-950 dark:text-stone-100"
                >
                    Bathroom
                </Heading>
                <ProgressRing progress={100} size="md">
                    <div className="text-center">
                        <div className="font-heading text-xl font-bold text-sage-400">
                            ✓
                        </div>
                    </div>
                </ProgressRing>
                <p className="mt-3 text-center font-mono text-xs text-sage-400">
                    All done!
                </p>
            </div>

            <div className="rounded-xl bg-stone-200 p-4 dark:bg-stone-800">
                <div className="mb-3 text-2xl">🛏️</div>
                <Heading
                    level={3}
                    className="mb-3 text-stone-950 dark:text-stone-100"
                >
                    Bedroom
                </Heading>
                <ProgressRing progress={25} size="md">
                    <div className="text-center">
                        <div className="font-heading text-xl font-bold text-stone-950 dark:text-stone-100">
                            1/4
                        </div>
                    </div>
                </ProgressRing>
                <p className="mt-3 text-center font-mono text-xs text-stone-600 dark:text-stone-400">
                    25% complete
                </p>
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

export const WeeklyOverview: Story = {
    render: () => (
        <div className="rounded-2xl bg-stone-100 p-6 dark:bg-stone-900">
            <div className="mb-6">
                <Heading
                    level={2}
                    className="mb-2 text-stone-950 dark:text-stone-100"
                >
                    Weekly Progress
                </Heading>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                    December 16 - December 22
                </p>
            </div>

            <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 sm:gap-2">
                {[
                    { day: 'Mon', progress: 100 },
                    { day: 'Tue', progress: 100 },
                    { day: 'Wed', progress: 90 },
                    { day: 'Thu', progress: 80 },
                    { day: 'Fri', progress: 70 },
                    { day: 'Sat', progress: 40 },
                    { day: 'Sun', progress: 0 },
                ].map((item) => (
                    <div key={item.day} className="flex flex-col items-center">
                        <p className="mb-2 font-mono text-xs text-stone-600 dark:text-stone-400">
                            {item.day}
                        </p>
                        <ProgressRing progress={item.progress} size="sm">
                            <div className="text-center">
                                <div className="font-mono text-xs font-bold text-stone-950 dark:text-stone-100">
                                    {item.progress}%
                                </div>
                            </div>
                        </ProgressRing>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-xl bg-stone-200 p-4 dark:bg-stone-800">
                <div className="text-center sm:text-left">
                    <p className="mb-1 font-mono text-xs text-stone-600 dark:text-stone-400">
                        Weekly Average
                    </p>
                    <p className="font-heading text-xl font-bold text-stone-950 sm:text-2xl dark:text-stone-100">
                        82%
                    </p>
                </div>
                <div className="text-center sm:text-left">
                    <p className="mb-1 font-mono text-xs text-stone-600 dark:text-stone-400">
                        Best Day
                    </p>
                    <p className="font-heading text-xl font-bold text-sage-400 sm:text-2xl">
                        Mon
                    </p>
                </div>
                <div className="text-center sm:text-left">
                    <p className="mb-1 font-mono text-xs text-stone-600 dark:text-stone-400">
                        Streak
                    </p>
                    <div className="flex items-center justify-center gap-1 sm:justify-start">
                        <EmojiIcon emoji="fire" size="md" />
                        <p className="font-heading text-xl font-bold text-stone-950 sm:text-2xl dark:text-stone-100">
                            6
                        </p>
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        layout: 'padded',
    },
};

// ============================================================================
// Custom Styles
// ============================================================================

export const CustomColors: Story = {
    render: () => (
        <div className="flex flex-wrap gap-6">
            <div className="flex flex-col items-center gap-2">
                <ProgressRing
                    progress={75}
                    size="md"
                    color="rgb(220 112 70)" // terracotta-500
                >
                    <div className="text-center">
                        <div className="font-heading text-2xl font-bold text-terracotta-500">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Terracotta
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing
                    progress={75}
                    size="md"
                    color="rgb(122 154 125)" // sage-400
                >
                    <div className="text-center">
                        <div className="font-heading text-2xl font-bold text-sage-400">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Sage
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing
                    progress={75}
                    size="md"
                    color="rgb(59 130 246)" // blue
                >
                    <div className="text-center">
                        <div className="font-heading text-2xl font-bold text-blue-500">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Blue
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing
                    progress={75}
                    size="md"
                    color="rgb(168 85 247)" // purple
                    trackColor="rgb(88 28 135)" // purple-900
                >
                    <div className="text-center">
                        <div className="font-heading text-2xl font-bold text-purple-500">
                            75%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Purple
                </p>
            </div>
        </div>
    ),
};

export const CustomStrokeWidth: Story = {
    render: () => (
        <div className="flex flex-wrap gap-6">
            {[4, 8, 12, 16].map((strokeWidth) => (
                <div
                    key={strokeWidth}
                    className="flex flex-col items-center gap-2"
                >
                    <ProgressRing
                        progress={75}
                        size="md"
                        strokeWidth={strokeWidth}
                    >
                        <div className="text-center">
                            <div className="font-heading text-2xl font-bold text-stone-950 dark:text-stone-100">
                                75%
                            </div>
                        </div>
                    </ProgressRing>
                    <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                        {strokeWidth}px stroke
                    </p>
                </div>
            ))}
        </div>
    ),
};

// ============================================================================
// Edge Cases
// ============================================================================

export const WithoutChildren: Story = {
    args: {
        progress: 65,
        size: 'md',
    },
};

export const WithEmoji: Story = {
    args: {
        progress: 100,
        size: 'lg',
        children: (
            <div className="text-center">
                <EmojiIcon emoji="fire" size="xl" />
                <div className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    14 days
                </div>
            </div>
        ),
    },
};

export const AnimationShowcase: Story = {
    render: () => {
        const [key, setKey] = useState(0);

        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <Heading
                            level={3}
                            className="mb-1 text-stone-950 dark:text-stone-100"
                        >
                            Mount Animation
                        </Heading>
                        <p className="text-sm text-stone-600 dark:text-stone-400">
                            Progress grows from 0 to target value on mount
                        </p>
                    </div>
                    <button
                        onClick={() => setKey((k) => k + 1)}
                        className="rounded-lg bg-terracotta-500 px-4 py-2 font-semibold text-stone-950 transition hover:bg-terracotta-400"
                    >
                        Replay Animation
                    </button>
                </div>

                <div className="flex flex-wrap gap-8">
                    <div className="flex flex-col items-center gap-2">
                        <ProgressRing key={`${key}-75`} progress={75} size="lg">
                            <div className="text-center">
                                <div className="font-heading text-3xl font-bold text-stone-950 dark:text-stone-100">
                                    75%
                                </div>
                            </div>
                        </ProgressRing>
                        <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                            1000ms (default)
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <ProgressRing
                            key={`${key}-100`}
                            progress={100}
                            size="lg"
                            animationDuration={1500}
                        >
                            <div className="text-center">
                                <div className="font-heading text-3xl font-bold text-sage-400">
                                    ✓
                                </div>
                                <div className="font-mono text-xs text-stone-600 dark:text-stone-400">
                                    Done!
                                </div>
                            </div>
                        </ProgressRing>
                        <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                            1500ms (slower)
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <ProgressRing
                            key={`${key}-50`}
                            progress={50}
                            size="lg"
                            animationDuration={500}
                        >
                            <div className="text-center">
                                <div className="font-heading text-3xl font-bold text-stone-950 dark:text-stone-100">
                                    50%
                                </div>
                            </div>
                        </ProgressRing>
                        <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                            500ms (faster)
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <ProgressRing
                            key={`${key}-disabled`}
                            progress={80}
                            size="lg"
                            disableAnimation
                        >
                            <div className="text-center">
                                <div className="font-heading text-3xl font-bold text-stone-950 dark:text-stone-100">
                                    80%
                                </div>
                            </div>
                        </ProgressRing>
                        <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                            No animation
                        </p>
                    </div>
                </div>

                <div className="rounded-xl bg-stone-200 p-4 dark:bg-stone-800">
                    <p className="text-sm text-stone-700 dark:text-stone-300">
                        💡 <strong>Tip:</strong> The progress ring animates from
                        0 to the target value when first mounted, creating a
                        satisfying reveal effect. Use the "Replay Animation"
                        button to see it again!
                    </p>
                </div>
            </div>
        );
    },
    parameters: {
        layout: 'padded',
    },
};

export const OverflowProgress: Story = {
    render: () => (
        <div className="flex gap-6">
            <div className="flex flex-col items-center gap-2">
                <ProgressRing progress={-10} size="md">
                    <div className="text-center">
                        <div className="font-heading text-lg font-bold text-stone-950 dark:text-stone-100">
                            -10%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Clamped to 0%
                </p>
            </div>

            <div className="flex flex-col items-center gap-2">
                <ProgressRing progress={150} size="md">
                    <div className="text-center">
                        <div className="font-heading text-lg font-bold text-stone-950 dark:text-stone-100">
                            150%
                        </div>
                    </div>
                </ProgressRing>
                <p className="font-mono text-xs text-stone-600 dark:text-stone-400">
                    Clamped to 100%
                </p>
            </div>
        </div>
    ),
};
