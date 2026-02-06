import type { Meta, StoryObj } from '@storybook/react-vite';
import { AchievementCard } from './AchievementCard';

/**
 * AchievementCard - Display Unlocked Achievements
 *
 * Shows achievement details with icon, name, description, and unlock status.
 * Used in achievement lists, celebration screens, and user profiles.
 *
 * ## Key Features
 * - 🏆 Large achievement icon with gradient background
 * - 📝 Name and description
 * - 🗓️ Unlock date display
 * - 🆕 "New" badge for recent unlocks
 * - 🔒 Locked state with grayscale icon
 * - ⚡ Spring animation on mount
 * - 🌙 Dark mode support
 *
 * ## Design Philosophy
 * - **Achievement-focused** - Icon is prominent and celebratory
 * - **Clear progression** - Locked vs unlocked states are distinct
 * - **Informative** - Description explains how to unlock
 * - **Rewarding** - "New" badge adds excitement
 *
 * ## Achievement Types
 * - **Streak-based**: 7-day, 30-day, 100-day streaks
 * - **Completion**: First task, first room, all rooms
 * - **Milestone**: Level milestones, XP thresholds
 * - **Special**: Seasonal, community, unique challenges
 */
const meta: Meta<typeof AchievementCard> = {
    title: 'Organisms/Achievement/AchievementCard',
    component: AchievementCard,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'Achievement card showing unlock status, icon, name, description, and unlock date.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        icon: {
            description: 'Achievement icon/emoji',
            control: 'text',
        },
        name: {
            description: 'Achievement name',
            control: 'text',
        },
        description: {
            description: 'Achievement description',
            control: 'text',
        },
        unlockedAt: {
            description: 'When unlocked (e.g., "2 days ago")',
            control: 'text',
        },
        isNew: {
            description: 'Whether this is a newly unlocked achievement',
            control: 'boolean',
        },
        locked: {
            description: 'Whether achievement is locked',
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
        icon: '🏆',
        name: 'First Week',
        description: 'Complete 7 days in a row',
        unlockedAt: '2 days ago',
    },
};

export const New: Story = {
    args: {
        icon: '🎖️',
        name: 'Deep Clean Master',
        description: 'Complete all deep cleaning tasks',
        unlockedAt: 'Just now',
        isNew: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Newly unlocked achievement with "New" badge',
            },
        },
    },
};

export const Locked: Story = {
    args: {
        icon: '👑',
        name: 'Legendary',
        description: 'Complete 100 days in a row',
        locked: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Locked achievement - shows lock icon and grayscale',
            },
        },
    },
};

// ============================================================================
// STREAK-BASED ACHIEVEMENTS
// ============================================================================

export const Streak7Days: Story = {
    args: {
        icon: '🔥',
        name: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        unlockedAt: '5 days ago',
    },
};

export const Streak30Days: Story = {
    args: {
        icon: '💪',
        name: 'Month Master',
        description: 'Maintain a 30-day streak',
        unlockedAt: '1 week ago',
    },
};

export const Streak100Days: Story = {
    args: {
        icon: '👑',
        name: 'Legendary Streak',
        description: 'Maintain a 100-day streak',
        locked: true,
    },
};

// ============================================================================
// COMPLETION ACHIEVEMENTS
// ============================================================================

export const FirstTask: Story = {
    args: {
        icon: '🎉',
        name: 'First Steps',
        description: 'Complete your first task',
        unlockedAt: '2 months ago',
    },
};

export const FirstRoom: Story = {
    args: {
        icon: '🏠',
        name: 'Room Champion',
        description: 'Complete all tasks in a room',
        unlockedAt: '3 weeks ago',
    },
};

export const AllRooms: Story = {
    args: {
        icon: '✨',
        name: 'Spotless Home',
        description: 'Complete all rooms in one day',
        unlockedAt: '1 day ago',
        isNew: true,
    },
};

// ============================================================================
// LEVEL ACHIEVEMENTS
// ============================================================================

export const Level5: Story = {
    args: {
        icon: '🚀',
        name: 'Rising Star',
        description: 'Reach Level 5',
        unlockedAt: '1 week ago',
    },
};

export const Level10: Story = {
    args: {
        icon: '⭐',
        name: 'Shining Bright',
        description: 'Reach Level 10',
        unlockedAt: '3 days ago',
    },
};

export const Level25: Story = {
    args: {
        icon: '💫',
        name: 'Superstar',
        description: 'Reach Level 25',
        locked: true,
    },
};

// ============================================================================
// SPECIAL ACHIEVEMENTS
// ============================================================================

export const Perfectionist: Story = {
    args: {
        icon: '🎯',
        name: 'Perfectionist',
        description: 'Complete 50 tasks with no missed days',
        unlockedAt: '2 weeks ago',
    },
};

export const EarlyBird: Story = {
    args: {
        icon: '🌅',
        name: 'Early Bird',
        description: 'Complete 10 tasks before 8 AM',
        unlockedAt: '4 days ago',
        isNew: true,
    },
};

export const NightOwl: Story = {
    args: {
        icon: '🦉',
        name: 'Night Owl',
        description: 'Complete 10 tasks after 10 PM',
        locked: true,
    },
};

export const TeamPlayer: Story = {
    args: {
        icon: '🤝',
        name: 'Team Player',
        description: 'Complete 25 tasks in a shared household',
        unlockedAt: '1 month ago',
    },
};

export const SpringCleaning: Story = {
    args: {
        icon: '🌸',
        name: 'Spring Cleaning',
        description: 'Complete all tasks during Spring season',
        locked: true,
    },
};

// ============================================================================
// XP ACHIEVEMENTS
// ============================================================================

export const XP1000: Story = {
    args: {
        icon: '💰',
        name: 'XP Collector',
        description: 'Earn 1,000 XP',
        unlockedAt: '2 weeks ago',
    },
};

export const XP5000: Story = {
    args: {
        icon: '💎',
        name: 'XP Master',
        description: 'Earn 5,000 XP',
        unlockedAt: '5 days ago',
        isNew: true,
    },
};

export const XP10000: Story = {
    args: {
        icon: '🏅',
        name: 'XP Legend',
        description: 'Earn 10,000 XP',
        locked: true,
    },
};

// ============================================================================
// GRID LAYOUTS
// ============================================================================

export const AchievementList: Story = {
    render: () => (
        <div className="grid max-w-2xl gap-3">
            <AchievementCard
                icon="🔥"
                name="Week Warrior"
                description="Maintain a 7-day streak"
                unlockedAt="2 days ago"
                isNew
            />
            <AchievementCard
                icon="🏠"
                name="Room Champion"
                description="Complete all tasks in a room"
                unlockedAt="1 week ago"
            />
            <AchievementCard
                icon="🚀"
                name="Rising Star"
                description="Reach Level 5"
                unlockedAt="3 weeks ago"
            />
            <AchievementCard
                icon="💪"
                name="Month Master"
                description="Maintain a 30-day streak"
                locked
            />
            <AchievementCard
                icon="👑"
                name="Legendary Streak"
                description="Maintain a 100-day streak"
                locked
            />
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Vertical list of achievements - mix of unlocked, new, and locked',
            },
        },
    },
};

export const ProfileAchievements: Story = {
    render: () => (
        <div className="w-full max-w-3xl">
            <div className="rounded-xl border border-stone-200/60 bg-white p-4 shadow-sm sm:p-6 dark:border-stone-700/50 dark:bg-stone-800 dark:shadow-none">
                <h3 className="mb-4 text-lg font-semibold text-stone-900 dark:text-stone-100">
                    Recent Achievements
                </h3>

                <div className="grid gap-3">
                    <AchievementCard
                        icon="🎖️"
                        name="Deep Clean Master"
                        description="Complete all deep cleaning tasks"
                        unlockedAt="Just now"
                        isNew
                    />
                    <AchievementCard
                        icon="✨"
                        name="Spotless Home"
                        description="Complete all rooms in one day"
                        unlockedAt="Yesterday"
                        isNew
                    />
                    <AchievementCard
                        icon="🔥"
                        name="Week Warrior"
                        description="Maintain a 7-day streak"
                        unlockedAt="3 days ago"
                    />
                </div>
            </div>
        </div>
    ),
    parameters: {
        docs: {
            description: {
                story: 'Recent achievements section for profile page',
            },
        },
    },
};

// ============================================================================
// EDGE CASES
// ============================================================================

export const LongName: Story = {
    args: {
        icon: '🏆',
        name: 'The Incredible Ultra Master of All Cleaning Tasks',
        description:
            'Complete 1,000 tasks across all categories with perfect scores',
        unlockedAt: '1 hour ago',
    },
    parameters: {
        docs: {
            description: {
                story: 'Long name and description - tests text wrapping',
            },
        },
    },
};

export const JustUnlocked: Story = {
    args: {
        icon: '🎉',
        name: 'First Steps',
        description: 'Complete your first task',
        unlockedAt: 'Just now',
        isNew: true,
    },
    parameters: {
        docs: {
            description: {
                story: 'Just unlocked - "Just now" timestamp',
            },
        },
    },
};

export const OldAchievement: Story = {
    args: {
        icon: '🏠',
        name: 'Homeowner',
        description: 'Create your first household',
        unlockedAt: '6 months ago',
    },
    parameters: {
        docs: {
            description: {
                story: 'Old achievement - no "new" badge',
            },
        },
    },
};
