import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CelebrationOverlay } from './CelebrationOverlay';

/**
 * CelebrationOverlay - Full-Screen Celebration Modal
 *
 * Displays celebratory moments when users complete tasks, rooms, or unlock achievements.
 * Features animated entrance, emoji, message, and dismissal CTA.
 *
 * ## Key Features
 * - 🎭 Full-screen overlay with backdrop blur
 * - 🎨 Animated entrance (scale + fade + spring)
 * - 🎉 Large celebration emoji (with rotation animation)
 * - 📝 Primary message + optional subtitle
 * - 🔘 Prominent CTA button to dismiss
 * - ⌨️ Keyboard accessible (ESC to close)
 * - 🚫 Body scroll lock when open
 * - 🌙 Dark mode support
 *
 * ## Design Philosophy
 * - **Momentary delight** - Quick celebration, easy to dismiss
 * - **Non-blocking** - Can be dismissed quickly
 * - **Contextual** - Different emojis/messages for different achievements
 * - **Accessible** - Keyboard navigation and focus management
 *
 * ## Usage Patterns
 * - Task completion (🎉 ✓ 🌟)
 * - Room completion (✨ 🏠 🧹)
 * - Streak milestones (🔥 💪 🎯)
 * - Level ups (🚀 ⭐ 🎊)
 * - Achievement unlocks (🏆 🎖️ 👑)
 */
const meta: Meta<typeof CelebrationOverlay> = {
    title: 'Organisms/Celebration/CelebrationOverlay',
    component: CelebrationOverlay,
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Full-screen celebration modal for task/room completions and achievements. Features animations, emoji, and accessible dismissal.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        isOpen: {
            description: 'Whether overlay is visible',
            control: 'boolean',
        },
        onClose: {
            description: 'Close handler',
            action: 'closed',
        },
        emoji: {
            description: 'Celebration emoji',
            control: 'text',
        },
        title: {
            description: 'Main celebration message',
            control: 'text',
        },
        subtitle: {
            description: 'Optional subtitle',
            control: 'text',
        },
        buttonText: {
            description: 'Button text (default: "Continue")',
            control: 'text',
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
// INTERACTIVE WRAPPER (for controlling open/close state)
// ============================================================================

const InteractiveWrapper = ({
    emoji,
    title,
    subtitle,
    buttonText,
}: {
    emoji: string;
    title: string;
    subtitle?: string;
    buttonText?: string;
}) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex min-h-screen items-center justify-center bg-stone-50 p-8 dark:bg-stone-900">
            <button
                onClick={() => setIsOpen(true)}
                className="rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-400 px-6 py-3 font-medium text-white shadow-md transition-all hover:shadow-lg"
            >
                Trigger Celebration
            </button>

            <CelebrationOverlay
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                emoji={emoji}
                title={title}
                subtitle={subtitle}
                buttonText={buttonText}
            />
        </div>
    );
};

// ============================================================================
// TASK COMPLETIONS
// ============================================================================

export const TaskComplete: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🎉"
            title="Task Complete!"
            subtitle="Kitchen floor mopped"
            buttonText="Awesome!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Celebration for completing a single task - click button to trigger',
            },
        },
    },
};

export const TaskCompleteSimple: Story = {
    render: () => (
        <InteractiveWrapper emoji="✓" title="Done!" buttonText="Continue" />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Simple completion without subtitle - minimal celebration',
            },
        },
    },
};

export const TaskCompleteCheckmark: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="✅"
            title="Task Complete!"
            subtitle="Bathroom cleaned"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Checkmark variant for task completion',
            },
        },
    },
};

// ============================================================================
// ROOM COMPLETIONS
// ============================================================================

export const RoomComplete: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="✨"
            title="Room Sparkling!"
            subtitle="All kitchen tasks complete"
            buttonText="Great Job!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Celebration for completing all tasks in a room',
            },
        },
    },
};

export const RoomCompleteHouse: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🏠"
            title="Room Complete!"
            subtitle="Bedroom is all done"
            buttonText="Nice!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'House emoji variant for room completion',
            },
        },
    },
};

export const RoomCompleteBroom: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🧹"
            title="Spotless!"
            subtitle="Bathroom tasks finished"
            buttonText="Awesome!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Broom emoji for cleaning completion',
            },
        },
    },
};

// ============================================================================
// STREAK MILESTONES
// ============================================================================

export const StreakMilestone: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🔥"
            title="7 Day Streak!"
            subtitle="You're on fire!"
            buttonText="Let's Go!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Celebration for reaching a streak milestone',
            },
        },
    },
};

export const StreakMilestone30: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="💪"
            title="30 Day Streak!"
            subtitle="Unstoppable momentum"
            buttonText="Amazing!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Major milestone - 30 day streak',
            },
        },
    },
};

export const StreakMilestone100: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="👑"
            title="100 Day Streak!"
            subtitle="You're a legend!"
            buttonText="Incredible!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Epic milestone - 100 day streak',
            },
        },
    },
};

// ============================================================================
// LEVEL UPS
// ============================================================================

export const LevelUp: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🚀"
            title="Level Up!"
            subtitle="You reached Level 5"
            buttonText="Awesome!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Celebration for leveling up',
            },
        },
    },
};

export const LevelUpStar: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="⭐"
            title="Level 10 Reached!"
            subtitle="2,500 XP earned"
            buttonText="Nice!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Star variant for level achievement',
            },
        },
    },
};

export const LevelUpConfetti: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🎊"
            title="Level 25!"
            subtitle="You're crushing it"
            buttonText="Let's Go!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Major level milestone with confetti emoji',
            },
        },
    },
};

// ============================================================================
// ACHIEVEMENT UNLOCKS
// ============================================================================

export const AchievementUnlocked: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🏆"
            title="Achievement Unlocked!"
            subtitle="First Week Complete"
            buttonText="Nice!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Trophy for unlocking an achievement',
            },
        },
    },
};

export const AchievementMedal: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🎖️"
            title="Achievement Unlocked!"
            subtitle="Deep Clean Master"
            buttonText="Awesome!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Medal variant for achievement',
            },
        },
    },
};

export const AchievementTarget: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🎯"
            title="Goal Achieved!"
            subtitle="All rooms cleaned this week"
            buttonText="Great!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Target emoji for goal completion',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const LongTitle: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="🎉"
            title="Congratulations on This Amazing Achievement!"
            subtitle="You've completed an incredible milestone"
            buttonText="Thank You!"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Long title and subtitle - tests text wrapping',
            },
        },
    },
};

export const CustomButtonText: Story = {
    render: () => (
        <InteractiveWrapper
            emoji="✨"
            title="Perfect!"
            subtitle="Keep up the great work"
            buttonText="Back to Dashboard"
        />
    ),
    parameters: {
        docs: {
            description: {
                story: 'Custom button text for specific navigation',
            },
        },
    },
};

export const NoSubtitle: Story = {
    render: () => <InteractiveWrapper emoji="🎉" title="Success!" />,
    parameters: {
        docs: {
            description: {
                story: 'Without subtitle - minimal design',
            },
        },
    },
};

// ============================================================================
// STATIC EXAMPLES (always open)
// ============================================================================

export const StaticOpen: Story = {
    args: {
        isOpen: true,
        onClose: () => console.log('Close clicked'),
        emoji: '🎉',
        title: 'Task Complete!',
        subtitle: 'Kitchen cleaned',
        buttonText: 'Continue',
    },
    parameters: {
        docs: {
            description: {
                story: 'Static example - always visible for documentation',
            },
        },
    },
};
