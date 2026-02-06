import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ConfettiEffect } from './ConfettiEffect';

/**
 * ConfettiEffect - Particle Animation System
 *
 * Animated confetti that falls from the top of the screen for celebrations.
 * Particles have random colors, sizes, positions, and rotations for natural movement.
 *
 * ## Key Features
 * - 🎊 Random particle generation (position, color, size, rotation)
 * - 🎨 Multi-color particles (terracotta, sage, sky, lavender, stone)
 * - 🌀 Spinning rotation animations
 * - 📉 Gravity-like falling motion
 * - ⏱️ Configurable duration and particle count
 * - 🗑️ Auto-cleanup after animation
 * - ⚡ Performance optimized with Framer Motion
 * - 🖱️ Pointer-events disabled (doesn't block interactions)
 *
 * ## Design Philosophy
 * - **Celebratory but not overwhelming** - Balanced particle count
 * - **Natural motion** - Gravity easing + random rotation
 * - **Non-intrusive** - Doesn't block user interactions
 * - **Performance first** - Efficient animations with cleanup
 *
 * ## Usage Patterns
 * - Pair with CelebrationOverlay for full celebrations
 * - Trigger on task/room completions
 * - Use for achievement unlocks
 * - Add to milestone celebrations (streaks, level ups)
 */
const meta: Meta<typeof ConfettiEffect> = {
    title: 'Molecules/Celebration/ConfettiEffect',
    component: ConfettiEffect,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Confetti particle animation system for celebratory moments. Particles fall with random properties for natural movement.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        active: {
            description: 'Whether confetti is active',
            control: 'boolean',
        },
        particleCount: {
            description: 'Number of confetti pieces (default: 50)',
            control: { type: 'number', min: 10, max: 200, step: 10 },
        },
        duration: {
            description: 'Animation duration in seconds (default: 3)',
            control: { type: 'number', min: 1, max: 10, step: 0.5 },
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
// INTERACTIVE WRAPPER
// ============================================================================

const InteractiveWrapper = ({
    particleCount,
    duration,
}: {
    particleCount?: number;
    duration?: number;
}) => {
    const [active, setActive] = useState(false);

    return (
        <div className="flex min-h-screen items-center justify-center bg-stone-50 p-8 dark:bg-stone-900">
            <button
                onClick={() => {
                    setActive(false); // Reset
                    setTimeout(() => setActive(true), 50); // Trigger
                }}
                className="rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-400 px-6 py-3 font-medium text-white shadow-md transition-all hover:shadow-lg"
            >
                Launch Confetti 🎉
            </button>

            <ConfettiEffect
                active={active}
                particleCount={particleCount}
                duration={duration}
            />
        </div>
    );
};

// ============================================================================
// BASIC EXAMPLES
// ============================================================================

export const Default: Story = {
    render: () => <InteractiveWrapper />,
    parameters: {
        docs: {
            description: {
                story: 'Default confetti (50 particles, 3 seconds) - click button to launch',
            },
        },
    },
};

export const Few: Story = {
    render: () => <InteractiveWrapper particleCount={20} />,
    parameters: {
        docs: {
            description: {
                story: '20 particles - subtle celebration',
            },
        },
    },
};

export const Many: Story = {
    render: () => <InteractiveWrapper particleCount={100} />,
    parameters: {
        docs: {
            description: {
                story: '100 particles - major celebration',
            },
        },
    },
};

export const Epic: Story = {
    render: () => <InteractiveWrapper particleCount={200} />,
    parameters: {
        docs: {
            description: {
                story: '200 particles - epic celebration (use sparingly for performance)',
            },
        },
    },
};

// ============================================================================
// DURATION VARIATIONS
// ============================================================================

export const Quick: Story = {
    render: () => <InteractiveWrapper duration={1.5} />,
    parameters: {
        docs: {
            description: {
                story: '1.5 seconds - fast celebration',
            },
        },
    },
};

export const Slow: Story = {
    render: () => <InteractiveWrapper duration={5} />,
    parameters: {
        docs: {
            description: {
                story: '5 seconds - slow, graceful fall',
            },
        },
    },
};

export const VerySlow: Story = {
    render: () => <InteractiveWrapper duration={8} />,
    parameters: {
        docs: {
            description: {
                story: '8 seconds - very slow, dramatic effect',
            },
        },
    },
};

// ============================================================================
// COMBINATIONS
// ============================================================================

export const QuickBurst: Story = {
    render: () => <InteractiveWrapper particleCount={80} duration={2} />,
    parameters: {
        docs: {
            description: {
                story: '80 particles, 2 seconds - quick, impactful burst',
            },
        },
    },
};

export const SlowShower: Story = {
    render: () => <InteractiveWrapper particleCount={30} duration={6} />,
    parameters: {
        docs: {
            description: {
                story: '30 particles, 6 seconds - gentle, prolonged shower',
            },
        },
    },
};

export const Explosion: Story = {
    render: () => <InteractiveWrapper particleCount={150} duration={3} />,
    parameters: {
        docs: {
            description: {
                story: '150 particles, 3 seconds - confetti explosion',
            },
        },
    },
};

// ============================================================================
// USE CASES
// ============================================================================

export const TaskCompletion: Story = {
    render: () => <InteractiveWrapper particleCount={40} duration={2.5} />,
    parameters: {
        docs: {
            description: {
                story: 'Recommended for task completions - 40 particles, 2.5s',
            },
        },
    },
};

export const RoomCompletion: Story = {
    render: () => <InteractiveWrapper particleCount={70} duration={3} />,
    parameters: {
        docs: {
            description: {
                story: 'Recommended for room completions - 70 particles, 3s',
            },
        },
    },
};

export const StreakMilestone: Story = {
    render: () => <InteractiveWrapper particleCount={80} duration={3.5} />,
    parameters: {
        docs: {
            description: {
                story: 'Recommended for streak milestones - 80 particles, 3.5s',
            },
        },
    },
};

export const LevelUp: Story = {
    render: () => <InteractiveWrapper particleCount={100} duration={4} />,
    parameters: {
        docs: {
            description: {
                story: 'Recommended for level ups - 100 particles, 4s',
            },
        },
    },
};

export const Achievement: Story = {
    render: () => <InteractiveWrapper particleCount={120} duration={4} />,
    parameters: {
        docs: {
            description: {
                story: 'Recommended for achievements - 120 particles, 4s',
            },
        },
    },
};

// ============================================================================
// COMBINED WITH OTHER COMPONENTS
// ============================================================================

export const WithMessage: Story = {
    render: () => {
        const [active, setActive] = useState(false);

        return (
            <div className="flex min-h-screen items-center justify-center bg-stone-50 p-8 dark:bg-stone-900">
                <button
                    onClick={() => {
                        setActive(false);
                        setTimeout(() => setActive(true), 50);
                    }}
                    className="rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-400 px-6 py-3 font-medium text-white shadow-md transition-all hover:shadow-lg"
                >
                    Complete Task
                </button>

                {active && (
                    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
                        <div className="rounded-2xl border border-stone-200/60 bg-white p-8 shadow-2xl dark:border-stone-700/50 dark:bg-stone-800">
                            <div className="mb-4 text-center text-6xl">🎉</div>
                            <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                                Task Complete!
                            </h2>
                        </div>
                    </div>
                )}

                <ConfettiEffect active={active} particleCount={60} />
            </div>
        );
    },
    parameters: {
        docs: {
            description: {
                story: 'Confetti paired with a celebration message',
            },
        },
    },
};

// ============================================================================
// STATIC EXAMPLES
// ============================================================================

export const StaticActive: Story = {
    args: {
        active: true,
        particleCount: 50,
        duration: 3,
    },
    parameters: {
        docs: {
            description: {
                story: 'Static example - always active for documentation',
            },
        },
    },
};

export const StaticInactive: Story = {
    args: {
        active: false,
    },
    parameters: {
        docs: {
            description: {
                story: 'Inactive state - no particles rendered',
            },
        },
    },
};
