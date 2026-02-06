import type { Meta, StoryObj } from '@storybook/react-vite';
import { EmojiIcon, getAllEmojiTypes } from './EmojiIcon';
import { MonoText } from './MonoText';
import { Text } from './Text';

const meta = {
    title: 'Atoms/Icons/EmojiIcon',
    component: EmojiIcon,
    parameters: {
        layout: 'padded',
        docs: {
            description: {
                component:
                    'Emoji-based icons for gamification and visual feedback. Perfect for streaks (🔥), achievements (⭐), celebrations (🎉), and more!',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof EmojiIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default emoji icon (fire/streak)
 */
export const DefaultIcon: Story = {
    args: {
        emoji: 'fire',
        size: 'lg',
    },
};

/**
 * All available emojis
 */
export const AllEmojis: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-4 gap-6">
            {getAllEmojiTypes().map((emoji) => (
                <div key={emoji} className="flex flex-col items-center gap-2">
                    <EmojiIcon emoji={emoji} size="3xl" />
                    <Text size="xs" className="capitalize">
                        {emoji}
                    </Text>
                </div>
            ))}
        </div>
    ),
};

/**
 * All available sizes
 */
export const AllSizes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        xs
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="xs" />
                <Text size="sm" variant="muted">
                    text-xs
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        sm
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="sm" />
                <Text size="sm" variant="muted">
                    text-sm
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        md
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="md" />
                <Text size="sm" variant="muted">
                    text-base (Default)
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        lg
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="lg" />
                <Text size="sm" variant="muted">
                    text-lg
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        xl
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="xl" />
                <Text size="sm" variant="muted">
                    text-xl
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        2xl
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="2xl" />
                <Text size="sm" variant="muted">
                    text-2xl
                </Text>
            </div>
            <div className="flex items-center gap-4">
                <div className="w-16">
                    <Text size="sm" variant="muted">
                        3xl
                    </Text>
                </div>
                <EmojiIcon emoji="fire" size="3xl" />
                <Text size="sm" variant="muted">
                    text-3xl
                </Text>
            </div>
        </div>
    ),
};

/**
 * Streak counter examples
 */
export const StreakExamples: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <EmojiIcon emoji="fire" size="lg" />
                <MonoText size="lg" weight="semibold">
                    5 day streak!
                </MonoText>
            </div>
            <div className="flex items-center gap-2">
                <EmojiIcon emoji="fire" size="xl" />
                <MonoText size="xl" weight="semibold">
                    10 days
                </MonoText>
            </div>
            <div className="flex items-center gap-2">
                <EmojiIcon emoji="fire" size="2xl" />
                <MonoText
                    size="2xl"
                    weight="semibold"
                    className="text-amber-500"
                >
                    30 DAYS!
                </MonoText>
            </div>
        </div>
    ),
};

/**
 * Achievement badges
 */
export const Achievements: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-6">
                <EmojiIcon emoji="trophy" size="3xl" />
                <Text weight="semibold">100 Tasks</Text>
                <Text size="sm" variant="muted">
                    Unlocked!
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-6">
                <EmojiIcon emoji="medal" size="3xl" />
                <Text weight="semibold">Perfect Week</Text>
                <Text size="sm" variant="muted">
                    All tasks done!
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-6">
                <EmojiIcon emoji="crown" size="3xl" />
                <Text weight="semibold">Top Cleaner</Text>
                <Text size="sm" variant="muted">
                    Most tasks this month
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-6">
                <EmojiIcon emoji="star" size="3xl" />
                <Text weight="semibold">Streak Master</Text>
                <Text size="sm" variant="muted">
                    30 day streak
                </Text>
            </div>
        </div>
    ),
};

/**
 * Celebration moments
 */
export const Celebrations: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="rounded-xl bg-gradient-to-r from-terracotta-500/10 to-sage-500/10 p-6 text-center">
                <EmojiIcon emoji="party" size="3xl" />
                <Text size="lg" weight="bold" className="mt-4">
                    All tasks complete!
                </Text>
                <Text size="sm" variant="muted">
                    Great job today! 🎉
                </Text>
            </div>
            <div className="rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 p-6 text-center">
                <EmojiIcon emoji="rocket" size="3xl" />
                <Text size="lg" weight="bold" className="mt-4">
                    Level Up!
                </Text>
                <Text size="sm" variant="muted">
                    You reached Level 5
                </Text>
            </div>
            <div className="rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-6 text-center">
                <EmojiIcon emoji="sparkles" size="3xl" />
                <Text size="lg" weight="bold" className="mt-4">
                    New Achievement
                </Text>
                <Text size="sm" variant="muted">
                    Kitchen Commander unlocked
                </Text>
            </div>
        </div>
    ),
};

/**
 * Progress indicators with emojis
 */
export const ProgressIndicators: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                    <EmojiIcon emoji="target" size="xl" />
                    <div>
                        <Text weight="medium">Daily Goal</Text>
                        <Text size="sm" variant="muted">
                            8 of 10 tasks
                        </Text>
                    </div>
                </div>
                <MonoText size="lg" weight="semibold" className="text-sage-500">
                    80%
                </MonoText>
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                    <EmojiIcon emoji="chart" size="xl" />
                    <div>
                        <Text weight="medium">This Week</Text>
                        <Text size="sm" variant="muted">
                            32 tasks completed
                        </Text>
                    </div>
                </div>
                <EmojiIcon emoji="check" size="lg" />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                    <EmojiIcon emoji="fire" size="xl" />
                    <div>
                        <Text weight="medium">Current Streak</Text>
                        <Text size="sm" variant="muted">
                            Keep it going!
                        </Text>
                    </div>
                </div>
                <MonoText
                    size="lg"
                    weight="semibold"
                    className="text-amber-500"
                >
                    12 days
                </MonoText>
            </div>
        </div>
    ),
};

/**
 * Household types for onboarding
 */
export const HouseholdTypes: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 hover:border-terracotta-500">
                <EmojiIcon emoji="solo" size="3xl" />
                <Text weight="medium">Solo</Text>
                <Text size="xs" variant="muted">
                    Just me
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 hover:border-terracotta-500">
                <EmojiIcon emoji="couple" size="3xl" />
                <Text weight="medium">Couple</Text>
                <Text size="xs" variant="muted">
                    Two adults
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 hover:border-terracotta-500">
                <EmojiIcon emoji="family" size="3xl" />
                <Text weight="medium">Family</Text>
                <Text size="xs" variant="muted">
                    Parents and children
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 hover:border-terracotta-500">
                <EmojiIcon emoji="roommates" size="3xl" />
                <Text weight="medium">Roommates</Text>
                <Text size="xs" variant="muted">
                    Friends or housemates
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 hover:border-terracotta-500">
                <EmojiIcon emoji="vacation" size="3xl" />
                <Text weight="medium">Vacation Home</Text>
                <Text size="xs" variant="muted">
                    Second home
                </Text>
            </div>
            <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4 hover:border-terracotta-500">
                <EmojiIcon emoji="short-term-rental" size="3xl" />
                <Text weight="medium">Short-Term</Text>
                <Text size="xs" variant="muted">
                    Airbnb, VRBO
                </Text>
            </div>
        </div>
    ),
};

/**
 * Pet selection for household
 */
export const PetSelection: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 rounded-xl border border-border p-4">
                <EmojiIcon emoji="dog" size="2xl" />
                <div className="flex-1">
                    <Text weight="medium">Dogs</Text>
                    <Text size="sm" variant="muted">
                        Max 5
                    </Text>
                </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border p-4">
                <EmojiIcon emoji="cat" size="2xl" />
                <div className="flex-1">
                    <Text weight="medium">Cats</Text>
                    <Text size="sm" variant="muted">
                        Max 5
                    </Text>
                </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border p-4">
                <EmojiIcon emoji="bird" size="2xl" />
                <div className="flex-1">
                    <Text weight="medium">Birds</Text>
                    <Text size="sm" variant="muted">
                        Max 5
                    </Text>
                </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border p-4">
                <EmojiIcon emoji="paw" size="2xl" />
                <div className="flex-1">
                    <Text weight="medium">Other Pets</Text>
                    <Text size="sm" variant="muted">
                        Max 5
                    </Text>
                </div>
            </div>
        </div>
    ),
};

/**
 * Member badges with streak counters
 */
export const MemberBadges: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div className="flex items-center gap-3">
                    <EmojiIcon emoji="man" size="xl" />
                    <div>
                        <Text weight="medium">Francisco (You)</Text>
                        <Text size="sm" variant="muted">
                            2/3 today
                        </Text>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <EmojiIcon emoji="fire" size="lg" />
                    <MonoText size="lg" weight="semibold">
                        14
                    </MonoText>
                </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div className="flex items-center gap-3">
                    <EmojiIcon emoji="woman" size="xl" />
                    <div>
                        <Text weight="medium">Sofia</Text>
                        <Text size="sm" variant="muted">
                            1/2 today
                        </Text>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <EmojiIcon emoji="fire" size="lg" />
                    <MonoText size="lg" weight="semibold">
                        7
                    </MonoText>
                </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-border p-4">
                <div className="flex items-center gap-3">
                    <EmojiIcon emoji="child" size="xl" />
                    <div>
                        <Text weight="medium">Emma</Text>
                        <Text size="sm" variant="muted">
                            0/1 today
                        </Text>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <EmojiIcon emoji="fire" size="lg" />
                    <MonoText size="lg" weight="semibold">
                        14
                    </MonoText>
                </div>
            </div>
        </div>
    ),
};

/**
 * With labels
 */
export const WithLabels: Story = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    args: {} as any,
    render: () => (
        <div className="space-y-3">
            <EmojiIcon emoji="fire" size="lg" showLabel />
            <EmojiIcon emoji="star" size="lg" showLabel />
            <EmojiIcon emoji="trophy" size="lg" showLabel />
            <EmojiIcon emoji="rocket" size="lg" showLabel />
            <EmojiIcon emoji="crown" size="lg" showLabel />
        </div>
    ),
};
