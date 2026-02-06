import type { Meta, StoryObj } from '@storybook/react-vite';
import { LevelBadge } from './LevelBadge';

/**
 * LevelBadge - User Level Display
 *
 * Shows the user's current level in a compact, visually appealing badge.
 * Part of the gamification system.
 *
 * ## Key Features
 * - 🚀 Optional rocket emoji for emphasis
 * - 🔢 Monospace level number for stability
 * - 🎨 3 visual variants (default gradient, compact, outlined)
 * - 📏 3 size variants (sm, md, lg)
 * - ⚡ Spring animation on mount
 * - 🌙 Dark mode friendly
 *
 * ## Variants
 * - **Default**: Terracotta gradient background with white text (prominent)
 * - **Compact**: Neutral background, subtle (for tight spaces)
 * - **Outlined**: Transparent with terracotta border (modern)
 */
const meta: Meta<typeof LevelBadge> = {
    title: 'Atoms/Gamification/LevelBadge',
    component: LevelBadge,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Displays user level in a badge format. Used standalone or integrated with XPBar.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        level: {
            description: 'Current level number',
            control: { type: 'number', min: 1, max: 100 },
        },
        showLabel: {
            description: 'Show "Level" or "Lvl" prefix',
            control: 'boolean',
        },
        labelText: {
            description: 'Label text',
            control: 'select',
            options: ['Level', 'Lvl'],
        },
        showRocket: {
            description: 'Show rocket emoji',
            control: 'boolean',
        },
        size: {
            description: 'Size variant',
            control: 'select',
            options: ['sm', 'md', 'lg'],
        },
        variant: {
            description: 'Visual variant',
            control: 'select',
            options: ['default', 'compact', 'outlined'],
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
        level: 5,
    },
};

export const WithRocket: Story = {
    args: {
        level: 10,
        showRocket: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Rocket emoji adds emphasis - great for level-up celebrations',
            },
        },
    },
};

export const WithoutLabel: Story = {
    args: {
        level: 8,
        showLabel: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Compact version without "Level" prefix - just the number',
            },
        },
    },
};

export const ShortLabel: Story = {
    args: {
        level: 12,
        labelText: 'Lvl',
    },
    parameters: {
        docs: {
            description: {
                story: 'Use "Lvl" instead of "Level" for tighter spaces',
            },
        },
    },
};

// ============================================================================
// VARIANTS
// ============================================================================

export const DefaultVariant: Story = {
    args: {
        level: 7,
        variant: 'default',
    },
    parameters: {
        docs: {
            description: {
                story: 'Default variant - terracotta gradient background, white text, prominent',
            },
        },
    },
};

export const CompactVariant: Story = {
    args: {
        level: 7,
        variant: 'compact',
    },
    parameters: {
        docs: {
            description: {
                story: 'Compact variant - neutral background, subtle, works well in XPBar',
            },
        },
    },
};

export const OutlinedVariant: Story = {
    args: {
        level: 7,
        variant: 'outlined',
    },
    parameters: {
        docs: {
            description: {
                story: 'Outlined variant - transparent background, terracotta border, modern look',
            },
        },
    },
};

// ============================================================================
// SIZE VARIANTS
// ============================================================================

export const SmallSize: Story = {
    args: {
        level: 5,
        size: 'sm',
    },
    parameters: {
        docs: {
            description: {
                story: 'Small size - compact for tight spaces',
            },
        },
    },
};

export const MediumSize: Story = {
    args: {
        level: 5,
        size: 'md',
    },
    parameters: {
        docs: {
            description: {
                story: 'Medium size (default) - balanced for most uses',
            },
        },
    },
};

export const LargeSize: Story = {
    args: {
        level: 5,
        size: 'lg',
    },
    parameters: {
        docs: {
            description: {
                story: 'Large size - prominent for emphasis',
            },
        },
    },
};

// ============================================================================
// LEVEL RANGES
// ============================================================================

export const LowLevel: Story = {
    args: {
        level: 1,
    },
    parameters: {
        docs: {
            description: {
                story: 'Level 1 - beginner',
            },
        },
    },
};

export const MidLevel: Story = {
    args: {
        level: 25,
    },
    parameters: {
        docs: {
            description: {
                story: 'Level 25 - experienced player',
            },
        },
    },
};

export const HighLevel: Story = {
    args: {
        level: 50,
        showRocket: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Level 50 - veteran player, rocket emphasizes achievement',
            },
        },
    },
};

export const VeryHighLevel: Story = {
    args: {
        level: 99,
        showRocket: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Level 99 - max level achievement',
            },
        },
    },
};

// ============================================================================
// VARIANT COMPARISON
// ============================================================================

export const AllVariants: Story = {
    render: () => (
        <div className="space-y-6">
            <div>
                <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Variant Comparison
                </h3>
                <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">
                    Three visual styles for different contexts
                </p>
            </div>

            <div className="space-y-4">
                <div className="rounded-lg border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
                    <p className="mb-2 text-xs font-medium text-stone-600 dark:text-stone-400">
                        Default - Prominent gradient
                    </p>
                    <LevelBadge level={8} variant="default" />
                </div>

                <div className="rounded-lg border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
                    <p className="mb-2 text-xs font-medium text-stone-600 dark:text-stone-400">
                        Compact - Subtle neutral
                    </p>
                    <LevelBadge level={8} variant="compact" />
                </div>

                <div className="rounded-lg border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
                    <p className="mb-2 text-xs font-medium text-stone-600 dark:text-stone-400">
                        Outlined - Modern border
                    </p>
                    <LevelBadge level={8} variant="outlined" />
                </div>
            </div>
        </div>
    ),
};

export const SizeComparison: Story = {
    render: () => (
        <div className="space-y-6">
            <div>
                <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Size Comparison
                </h3>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex flex-col items-center gap-2">
                    <LevelBadge level={5} size="sm" />
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                        Small
                    </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <LevelBadge level={5} size="md" />
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                        Medium
                    </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <LevelBadge level={5} size="lg" />
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                        Large
                    </p>
                </div>
            </div>
        </div>
    ),
};

// ============================================================================
// REAL-WORLD USAGE
// ============================================================================

export const InUserCard: Story = {
    render: () => (
        <div className="w-full max-w-sm rounded-xl border border-stone-200/60 bg-white p-6 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                        Francisco
                    </h3>
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                        Household Owner
                    </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-200 text-xl dark:bg-stone-700">
                    👤
                </div>
            </div>

            <div className="flex items-center justify-between border-t border-stone-200/60 pt-4 dark:border-stone-700/50">
                <span className="text-sm text-stone-600 dark:text-stone-400">
                    Current Level
                </span>
                <LevelBadge level={12} />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'LevelBadge in a user profile card',
            },
        },
    },
};

export const InLeaderboard: Story = {
    render: () => (
        <div className="w-full max-w-md space-y-3 rounded-xl border border-stone-200/60 bg-white p-6 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
            <h3 className="mb-4 text-lg font-semibold text-stone-900 dark:text-stone-100">
                Top Players
            </h3>

            {[
                { name: 'Francisco', level: 25, rank: 1 },
                { name: 'Maria', level: 22, rank: 2 },
                { name: 'João', level: 18, rank: 3 },
            ].map((player) => (
                <div
                    key={player.rank}
                    className="flex items-center justify-between rounded-lg border border-stone-200/60 bg-stone-50 p-3 dark:border-stone-700/50 dark:bg-stone-900/50"
                >
                    <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-stone-500 dark:text-stone-400">
                            #{player.rank}
                        </span>
                        <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                            {player.name}
                        </span>
                    </div>
                    <LevelBadge
                        level={player.level}
                        size="sm"
                        variant="compact"
                    />
                </div>
            ))}
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'LevelBadge in a leaderboard - compact variant works well',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const TripleDigit: Story = {
    args: {
        level: 100,
        showRocket: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Triple digit levels - monospace keeps width stable',
            },
        },
    },
};

export const WithCustomClass: Story = {
    args: {
        level: 15,
        className: 'ring-2 ring-terracotta-400',
    },
    parameters: {
        docs: {
            description: {
                story: 'Custom className for additional styling (e.g., ring)',
            },
        },
    },
};
