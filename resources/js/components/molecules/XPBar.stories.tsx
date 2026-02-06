import type { Meta, StoryObj } from '@storybook/react-vite';
import { XPBar } from './XPBar';

/**
 * XPBar - Experience Points Progress Tracker
 *
 * Gamification component that shows XP progress towards the next level.
 * Combines progress visualization with level information.
 *
 * ## Key Features
 * - 📊 Animated progress bar (spring physics)
 * - 🔢 Formatted XP numbers (1,250 / 2,000 XP)
 * - 🎯 Percentage display
 * - 🏆 Optional level badge integration
 * - 🎨 Color-coded: Terracotta (in-progress), Sage (complete)
 * - 🌙 Careful dark mode attention - subtle backgrounds
 * - 📏 Multiple size variants
 *
 * ## Design Philosophy
 * - **Monospace numbers** for visual stability during updates
 * - **Gradient fills** add depth and polish
 * - **Subtle dark backgrounds** (`stone-700/50`) prevent harsh contrast
 * - **Auto-celebration** at 100% with sage color
 *
 * Based on gamification best practices
 */
const meta: Meta<typeof XPBar> = {
    title: 'Molecules/Gamification/XPBar',
    component: XPBar,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Experience points progress bar with level tracking. Shows current/max XP, percentage, and optional level badge.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        currentXP: {
            description: 'Current XP amount',
            control: { type: 'number', min: 0, max: 10000 },
        },
        maxXP: {
            description: 'Maximum XP needed for next level',
            control: { type: 'number', min: 100, max: 10000 },
        },
        level: {
            description: 'Current level (shows badge if provided)',
            control: { type: 'number', min: 1, max: 100 },
        },
        title: {
            description: 'Title/label above the bar',
            control: 'text',
        },
        showLevelBadge: {
            description: 'Show level badge',
            control: 'boolean',
        },
        showXPNumbers: {
            description: 'Show XP numbers below bar',
            control: 'boolean',
        },
        size: {
            description: 'Size variant',
            control: 'select',
            options: ['sm', 'md', 'lg'],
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
        currentXP: 750,
        maxXP: 1000,
        level: 5,
    },
};

export const WithTitle: Story = {
    args: {
        currentXP: 1250,
        maxXP: 2000,
        level: 8,
        title: 'Progress to Level 9',
    },
};

export const WithoutLevelBadge: Story = {
    args: {
        currentXP: 500,
        maxXP: 1000,
        showLevelBadge: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'XP bar without level badge - just progress',
            },
        },
    },
};

export const WithoutNumbers: Story = {
    args: {
        currentXP: 650,
        maxXP: 1000,
        level: 3,
        showXPNumbers: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Minimal version without XP numbers - just the progress bar',
            },
        },
    },
};

// ============================================================================
// PROGRESS STATES
// ============================================================================

export const AlmostEmpty: Story = {
    args: {
        currentXP: 50,
        maxXP: 1000,
        level: 2,
        title: 'Just started',
    },
    parameters: {
        docs: {
            description: {
                story: '5% progress - early in the level',
            },
        },
    },
};

export const QuarterProgress: Story = {
    args: {
        currentXP: 250,
        maxXP: 1000,
        level: 5,
        title: 'Making progress',
    },
    parameters: {
        docs: {
            description: {
                story: '25% progress',
            },
        },
    },
};

export const HalfwayThere: Story = {
    args: {
        currentXP: 500,
        maxXP: 1000,
        level: 7,
        title: 'Halfway to next level',
    },
    parameters: {
        docs: {
            description: {
                story: '50% progress - halfway milestone',
            },
        },
    },
};

export const AlmostComplete: Story = {
    args: {
        currentXP: 950,
        maxXP: 1000,
        level: 10,
        title: 'Almost there!',
    },
    parameters: {
        docs: {
            description: {
                story: '95% progress - so close to leveling up!',
            },
        },
    },
};

export const Complete: Story = {
    args: {
        currentXP: 1000,
        maxXP: 1000,
        level: 12,
        title: 'Level up! 🎉',
    },
    parameters: {
        docs: {
            description: {
                story: '100% complete - turns sage green to celebrate!',
            },
        },
    },
};

export const OverComplete: Story = {
    args: {
        currentXP: 1200,
        maxXP: 1000,
        level: 15,
        title: 'Ready for next level',
    },
    parameters: {
        docs: {
            description: {
                story: 'Over 100% - XP carries over, bar shows 100%',
            },
        },
    },
};

// ============================================================================
// SIZE VARIANTS
// ============================================================================

export const SmallSize: Story = {
    args: {
        currentXP: 600,
        maxXP: 1000,
        level: 4,
        size: 'sm',
        title: 'Small XP bar',
    },
    parameters: {
        docs: {
            description: {
                story: 'Small size - compact for sidebars or tight spaces',
            },
        },
    },
};

export const MediumSize: Story = {
    args: {
        currentXP: 750,
        maxXP: 1000,
        level: 6,
        size: 'md',
        title: 'Medium XP bar (default)',
    },
    parameters: {
        docs: {
            description: {
                story: 'Medium size (default) - balanced for most UIs',
            },
        },
    },
};

export const LargeSize: Story = {
    args: {
        currentXP: 1800,
        maxXP: 2500,
        level: 9,
        size: 'lg',
        title: 'Large XP bar',
    },
    parameters: {
        docs: {
            description: {
                story: 'Large size - prominent for dashboard features',
            },
        },
    },
};

// ============================================================================
// XP AMOUNTS
// ============================================================================

export const LowXP: Story = {
    args: {
        currentXP: 125,
        maxXP: 500,
        level: 1,
        title: 'Early game',
    },
    parameters: {
        docs: {
            description: {
                story: 'Low XP numbers for early levels',
            },
        },
    },
};

export const MediumXP: Story = {
    args: {
        currentXP: 2400,
        maxXP: 5000,
        level: 15,
        title: 'Mid game',
    },
    parameters: {
        docs: {
            description: {
                story: 'Medium XP numbers - comma formatting shows clearly',
            },
        },
    },
};

export const HighXP: Story = {
    args: {
        currentXP: 8750,
        maxXP: 15000,
        level: 42,
        title: 'High level player',
    },
    parameters: {
        docs: {
            description: {
                story: 'High XP numbers with thousands - monospace keeps it stable',
            },
        },
    },
};

// ============================================================================
// REAL-WORLD USAGE
// ============================================================================

export const InProfileCard: Story = {
    render: () => (
        <div className="w-full max-w-md rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-700/50 dark:bg-stone-800">
            <h3 className="mb-4 text-lg font-semibold text-stone-900 dark:text-stone-100">
                Your Progress
            </h3>

            <XPBar
                currentXP={1250}
                maxXP={2000}
                level={8}
                title="Level 8 → Level 9"
            />

            <p className="mt-3 text-xs text-stone-500 dark:text-stone-400">
                Complete tasks to earn XP and level up!
            </p>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'XPBar in a profile card with context',
            },
        },
    },
};

export const InDashboard: Story = {
    render: () => (
        <div className="w-full max-w-lg space-y-4 rounded-xl border border-stone-200/60 bg-white p-6 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
            <div>
                <h3 className="mb-1 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Today's Stats
                </h3>
                <p className="text-sm text-stone-600 dark:text-stone-400">
                    You're making great progress!
                </p>
            </div>

            <div className="space-y-4">
                <XPBar
                    currentXP={750}
                    maxXP={1000}
                    level={5}
                    title="Current Level"
                />

                <div className="flex items-center justify-between border-t border-stone-200/60 pt-4 dark:border-stone-700/50">
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                        Tasks completed today
                    </span>
                    <span className="font-mono text-lg font-semibold text-stone-900 dark:text-stone-100">
                        8 / 12
                    </span>
                </div>

                <div className="flex items-center justify-between border-t border-stone-200/60 pt-4 dark:border-stone-700/50">
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                        XP earned today
                    </span>
                    <span className="font-mono text-lg font-semibold text-terracotta-500 dark:text-terracotta-400">
                        +125 XP
                    </span>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'XPBar integrated into a dashboard stats widget',
            },
        },
    },
};

export const MultipleUsers: Story = {
    render: () => (
        <div className="w-full max-w-2xl space-y-3 rounded-xl border border-stone-200/60 bg-white p-6 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
            <h3 className="mb-4 text-lg font-semibold text-stone-900 dark:text-stone-100">
                Household Leaderboard
            </h3>

            <div className="space-y-4">
                <div className="rounded-lg border border-stone-200/60 bg-stone-50 p-3 dark:border-stone-700/50 dark:bg-stone-900/50">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="text-lg">👤</span>
                        <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                            Francisco
                        </span>
                        <span className="ml-auto text-xs text-stone-500 dark:text-stone-400">
                            Rank #1
                        </span>
                    </div>
                    <XPBar currentXP={1800} maxXP={2000} level={12} size="sm" />
                </div>

                <div className="rounded-lg border border-stone-200/60 bg-stone-50 p-3 dark:border-stone-700/50 dark:bg-stone-900/50">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="text-lg">👤</span>
                        <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                            Maria
                        </span>
                        <span className="ml-auto text-xs text-stone-500 dark:text-stone-400">
                            Rank #2
                        </span>
                    </div>
                    <XPBar currentXP={1200} maxXP={1500} level={10} size="sm" />
                </div>

                <div className="rounded-lg border border-stone-200/60 bg-stone-50 p-3 dark:border-stone-700/50 dark:bg-stone-900/50">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="text-lg">👤</span>
                        <span className="text-sm font-medium text-stone-900 dark:text-stone-100">
                            João
                        </span>
                        <span className="ml-auto text-xs text-stone-500 dark:text-stone-400">
                            Rank #3
                        </span>
                    </div>
                    <XPBar currentXP={600} maxXP={1000} level={7} size="sm" />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Multiple XPBars showing household member progress - leaderboard style',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const ZeroXP: Story = {
    args: {
        currentXP: 0,
        maxXP: 1000,
        level: 1,
        title: 'Just started',
    },
    parameters: {
        docs: {
            description: {
                story: 'Zero XP - empty progress bar',
            },
        },
    },
};

export const VeryLongTitle: Story = {
    args: {
        currentXP: 750,
        maxXP: 1000,
        level: 5,
        title: 'This is a very long title that might wrap to multiple lines depending on container width',
    },
    parameters: {
        docs: {
            description: {
                story: 'Long title wraps gracefully',
            },
        },
    },
};

export const NoLevel: Story = {
    args: {
        currentXP: 500,
        maxXP: 1000,
        title: 'XP without levels',
    },
    parameters: {
        docs: {
            description: {
                story: 'XP bar without level - no badge shown',
            },
        },
    },
};

export const CustomWidth: Story = {
    args: {
        currentXP: 3500,
        maxXP: 5000,
        level: 15,
        title: 'Custom container width',
        className: 'max-w-sm',
    },
    parameters: {
        docs: {
            description: {
                story: 'XPBar respects container width via className',
            },
        },
    },
};
