import type { Meta, StoryObj } from '@storybook/react-vite';
import { StreakCounter } from './StreakCounter';

/**
 * StreakCounter - Daily Streak Tracker
 *
 * Motivational component that displays consecutive days of task completion
 * with a flaming fire emoji and day counter.
 *
 * ## Key Features
 * - 🔥 Animated fire emoji (flicker effect)
 * - 📊 Monospace day counter for visual consistency
 * - ✨ Auto-glow at milestones (7, 14, 30+ days)
 * - 🎨 Theme-aware styling
 * - 📏 Multiple size variants
 * - 💪 Spring animation on mount
 *
 * ## Milestone Behavior
 * - **1-6 days:** No glow, normal appearance
 * - **7+ days:** Auto-glow with amber shadow (7-day streak!)
 * - **14 days:** Special milestone (2-week streak)
 * - **30 days:** Major milestone (1-month streak)
 * - **100+ days:** Epic milestone (celebrate!)
 *
 * ## Design Philosophy
 * Streaks encourage habit formation through:
 * 1. **Visual Feedback** - Fire emoji is universally understood
 * 2. **Progressive Rewards** - Glow effect rewards consistency
 * 3. **Milestone Recognition** - Special styling at key achievements
 * 4. **Gentle Motivation** - Not aggressive, just encouraging
 *
 * Based on: specs/plans/prototypes/kasana-prototype.jsx lines 179-197
 */
const meta: Meta<typeof StreakCounter> = {
    title: 'Organisms/Gamification/StreakCounter',
    component: StreakCounter,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Daily streak tracker with fire emoji and day counter. Auto-glows at milestones (7, 14, 30+ days) to celebrate consistency.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        days: {
            description: 'Number of consecutive days',
            control: { type: 'number', min: 0, max: 365 },
        },
        showGlow: {
            description: 'Show glow effect (default: auto-enabled at 7+ days)',
            control: 'boolean',
        },
        size: {
            description: 'Size variant',
            control: 'select',
            options: ['sm', 'md', 'lg'],
        },
        showLabel: {
            description: 'Show "days" label',
            control: 'boolean',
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
        days: 5,
    },
};

export const OneDay: Story = {
    args: {
        days: 1,
    },
    parameters: {
        docs: {
            description: {
                story: 'Shows "day" (singular) when days === 1',
            },
        },
    },
};

export const ThreeDays: Story = {
    args: {
        days: 3,
    },
};

export const WithoutLabel: Story = {
    args: {
        days: 10,
        showLabel: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Compact version without "days" label - just fire emoji and number',
            },
        },
    },
};

// ============================================================================
// MILESTONE EXAMPLES
// ============================================================================

export const SevenDayMilestone: Story = {
    args: {
        days: 7,
    },
    parameters: {
        docs: {
            description: {
                story: '7-day streak - first milestone! Auto-glow enabled with amber shadow.',
            },
        },
    },
};

export const FourteenDayMilestone: Story = {
    args: {
        days: 14,
    },
    parameters: {
        docs: {
            description: {
                story: '14-day streak - two weeks of consistency! Glow + pulsing animation.',
            },
        },
    },
};

export const ThirtyDayMilestone: Story = {
    args: {
        days: 30,
    },
    parameters: {
        docs: {
            description: {
                story: '30-day streak - one month milestone! Major achievement with amber text color.',
            },
        },
    },
};

export const HundredDayMilestone: Story = {
    args: {
        days: 100,
    },
    parameters: {
        docs: {
            description: {
                story: '100-day streak - epic achievement! Amber text color shows this is special.',
            },
        },
    },
};

export const YearStreak: Story = {
    args: {
        days: 365,
    },
    parameters: {
        docs: {
            description: {
                story: 'Full year streak - legendary status! 🔥',
            },
        },
    },
};

// ============================================================================
// SIZE VARIANTS
// ============================================================================

export const SmallSize: Story = {
    args: {
        days: 14,
        size: 'sm',
    },
    parameters: {
        docs: {
            description: {
                story: 'Small size - compact for sidebars or card headers',
            },
        },
    },
};

export const MediumSize: Story = {
    args: {
        days: 14,
        size: 'md',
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
        days: 14,
        size: 'lg',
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
// GLOW CONTROL
// ============================================================================

export const ForceGlowOff: Story = {
    args: {
        days: 14,
        showGlow: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Explicitly disable glow even at milestone (14 days)',
            },
        },
    },
};

export const ForceGlowOn: Story = {
    args: {
        days: 3,
        showGlow: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Explicitly enable glow even before milestone (3 days) - use sparingly!',
            },
        },
    },
};

// ============================================================================
// PROGRESSION SHOWCASE
// ============================================================================

export const ProgressionShowcase: Story = {
    render: () => (
        <div className="space-y-6">
            <div>
                <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Streak Progression
                </h3>
                <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">
                    Watch how the streak counter evolves as days increase.
                    Notice the glow effect starts at 7 days!
                </p>
            </div>

            <div className="space-y-4">
                {/* Days 1-6: No glow */}
                <div className="rounded-lg border border-stone-200/60 bg-white p-4 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
                    <h4 className="mb-3 text-sm font-medium text-stone-700 dark:text-stone-300">
                        Days 1-6: Building momentum
                    </h4>
                    <div className="flex flex-wrap gap-3">
                        <StreakCounter days={1} />
                        <StreakCounter days={2} />
                        <StreakCounter days={3} />
                        <StreakCounter days={5} />
                    </div>
                </div>

                {/* Days 7-13: First glow */}
                <div className="rounded-lg border border-amber-200/70 bg-amber-50 p-4 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/30">
                    <h4 className="mb-3 text-sm font-medium text-amber-900 dark:text-amber-100">
                        Days 7-13: First milestone! ⭐
                    </h4>
                    <div className="flex flex-wrap gap-3">
                        <StreakCounter days={7} />
                        <StreakCounter days={10} />
                        <StreakCounter days={13} />
                    </div>
                </div>

                {/* Days 14-29: Two weeks */}
                <div className="rounded-lg border border-amber-300/70 bg-amber-100 p-4 shadow-sm dark:border-amber-800/60 dark:bg-amber-900/40">
                    <h4 className="mb-3 text-sm font-medium text-amber-900 dark:text-amber-100">
                        Days 14-29: Two week club! 🎉
                    </h4>
                    <div className="flex flex-wrap gap-3">
                        <StreakCounter days={14} />
                        <StreakCounter days={20} />
                        <StreakCounter days={25} />
                    </div>
                </div>

                {/* Days 30+: Major milestones */}
                <div className="rounded-lg border border-amber-400/70 bg-amber-200 p-4 shadow-sm dark:border-amber-700/60 dark:bg-amber-800/50">
                    <h4 className="mb-3 text-sm font-medium text-amber-900 dark:text-amber-100">
                        Days 30+: Elite territory! 🔥
                    </h4>
                    <div className="flex flex-wrap gap-3">
                        <StreakCounter days={30} />
                        <StreakCounter days={50} />
                        <StreakCounter days={100} />
                    </div>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Complete progression showing how the streak counter evolves from day 1 to 100+',
            },
        },
    },
};

// ============================================================================
// SIZE COMPARISON
// ============================================================================

export const SizeComparison: Story = {
    render: () => (
        <div className="space-y-6">
            <div>
                <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Size Variants
                </h3>
                <p className="mb-4 text-sm text-stone-600 dark:text-stone-400">
                    Three sizes for different contexts
                </p>
            </div>

            <div className="flex flex-col items-start gap-4">
                <div>
                    <p className="mb-2 text-xs text-stone-500 dark:text-stone-400">
                        Small - Sidebars, compact cards
                    </p>
                    <StreakCounter days={14} size="sm" />
                </div>
                <div>
                    <p className="mb-2 text-xs text-stone-500 dark:text-stone-400">
                        Medium (default) - Most contexts
                    </p>
                    <StreakCounter days={14} size="md" />
                </div>
                <div>
                    <p className="mb-2 text-xs text-stone-500 dark:text-stone-400">
                        Large - Dashboard headers, features
                    </p>
                    <StreakCounter days={14} size="lg" />
                </div>
            </div>
        </div>
    ),
};

// ============================================================================
// REAL-WORLD USAGE
// ============================================================================

export const InProfileHeader: Story = {
    render: () => (
        <div className="w-full max-w-md rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-700/50 dark:bg-stone-800">
            <div className="mb-4 flex items-center gap-3 sm:justify-between">
                <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold text-stone-900 sm:text-lg dark:text-stone-100">
                        Your Profile
                    </h3>
                    <p className="truncate text-xs text-stone-600 sm:text-sm dark:text-stone-400">
                        francisco@example.com
                    </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-200 text-lg sm:h-12 sm:w-12 sm:text-xl dark:bg-stone-700">
                    👤
                </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-stone-200/60 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-stone-700/50">
                <div className="min-w-0">
                    <p className="text-sm text-stone-600 dark:text-stone-400">
                        Current streak
                    </p>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-500">
                        Keep it going!
                    </p>
                </div>
                <StreakCounter days={14} size="sm" className="sm:size-md" />
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'StreakCounter in a user profile card - responsive layout stacks on mobile',
            },
        },
    },
};

export const InDashboardWidget: Story = {
    render: () => (
        <div className="w-full max-w-sm rounded-xl border border-stone-200/60 bg-white p-6 shadow-sm dark:border-stone-700/50 dark:bg-stone-800">
            <h3 className="mb-4 text-lg font-semibold text-stone-900 dark:text-stone-100">
                Your Stats
            </h3>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                        Current streak
                    </span>
                    <StreakCounter days={30} size="sm" />
                </div>

                <div className="flex items-center justify-between border-t border-stone-200/60 pt-4 dark:border-stone-700/50">
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                        Tasks today
                    </span>
                    <span className="font-mono text-lg font-semibold text-stone-900 dark:text-stone-100">
                        8/12
                    </span>
                </div>

                <div className="flex items-center justify-between border-t border-stone-200/60 pt-4 dark:border-stone-700/50">
                    <span className="text-sm text-stone-600 dark:text-stone-400">
                        This week
                    </span>
                    <span className="font-mono text-lg font-semibold text-stone-900 dark:text-stone-100">
                        54/84
                    </span>
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'StreakCounter in a dashboard stats widget',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const ZeroDays: Story = {
    args: {
        days: 0,
    },
    parameters: {
        docs: {
            description: {
                story: 'Zero days - streak broken or just starting',
            },
        },
    },
};

export const VeryHighNumber: Story = {
    args: {
        days: 999,
    },
    parameters: {
        docs: {
            description: {
                story: 'Very high numbers (999+) - still readable with monospace font',
            },
        },
    },
};

export const WithCustomClassName: Story = {
    args: {
        days: 21,
        className: 'ring-2 ring-amber-400',
    },
    parameters: {
        docs: {
            description: {
                story: 'Custom className can be added for additional styling (e.g., ring border)',
            },
        },
    },
};
