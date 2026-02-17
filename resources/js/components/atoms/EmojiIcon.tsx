import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana EmojiIcon Component (Atom)
 *
 * Emoji-based icons for gamification and visual feedback.
 * Displays consistent emoji icons for streaks, achievements, levels, etc.
 *
 * @example
 * <EmojiIcon emoji="fire" size="lg" />
 * <EmojiIcon emoji="star" size="md" />
 * <EmojiIcon emoji="trophy" size="xl" />
 */

const emojiIconVariants = cva(
    'inline-flex shrink-0 items-center justify-center',
    {
        variants: {
            size: {
                xs: 'text-xs',
                sm: 'text-sm',
                md: 'text-base',
                lg: 'text-lg',
                xl: 'text-xl',
                '2xl': 'text-2xl',
                '3xl': 'text-3xl',
            },
        },
        defaultVariants: {
            size: 'md',
        },
    },
);

export type EmojiType =
    // Gamification
    | 'fire' // Streaks
    | 'star' // Favorites, achievements
    | 'trophy' // Major achievements
    | 'sparkles' // Celebrations
    | 'rocket' // Level up
    | 'gem' // Premium/special
    | 'crown' // Top performer
    | 'medal' // Achievements
    | 'target' // Goals
    | 'chart' // Progress/stats
    | 'check' // Completed
    | 'party' // Celebrations
    // Household Types
    | 'solo' // Single person
    | 'couple' // Two adults
    | 'family' // Parents and children
    | 'roommates' // Friends or housemates
    | 'house' // House with garden
    | 'townhouse' // Townhouse
    | 'studio' // Studio apartment
    | 'apartment' // Apartment
    | 'vacation' // Vacation home
    | 'short-term-rental' // Airbnb, VRBO
    // Pets
    | 'dog' // Dogs
    | 'cat' // Cats
    | 'bird' // Birds
    | 'paw' // Other pets
    // People/Members
    | 'man' // Male member
    | 'woman' // Female member
    | 'child' // Child member
    | 'people' // Generic people
    // Room Categories
    | 'kitchen'
    | 'bathroom'
    | 'bedroom'
    | 'living-room'
    | 'laundry'
    | 'general'
    | 'outdoor'
    | 'pet'
    | 'balcony'
    | 'garage'
    | 'office'
    | 'garden'
    | 'pool'
    | 'dining-room'
    | 'storage';

const EMOJI_MAP: Record<EmojiType, string> = {
    // Gamification
    fire: '🔥',
    star: '⭐',
    trophy: '🏆',
    sparkles: '✨',
    rocket: '🚀',
    gem: '💎',
    crown: '👑',
    medal: '🏅',
    target: '🎯',
    chart: '📊',
    check: '✅',
    party: '🎉',
    // Household Types
    solo: '🧑',
    couple: '💑',
    family: '👨‍👩‍👧‍👦',
    roommates: '👥',
    house: '🏡',
    townhouse: '🏘️',
    studio: '🏠',
    apartment: '🏢',
    vacation: '🏖️',
    'short-term-rental': '🔑',
    // Pets
    dog: '🐕',
    cat: '🐈',
    bird: '🐦',
    paw: '🐾',
    // People/Members
    man: '👨',
    woman: '👩',
    child: '👧',
    people: '👥',
    // Room Categories
    kitchen: '🍳',
    bathroom: '🚿',
    bedroom: '🛏️',
    'living-room': '🛋️',
    laundry: '👕',
    general: '🏠',
    outdoor: '🌳',
    pet: '🐾',
    balcony: '🌿',
    garage: '🚗',
    office: '💼',
    garden: '🌱',
    pool: '🏊',
    'dining-room': '🍽️',
    storage: '📦',
};

const EMOJI_LABELS: Record<EmojiType, string> = {
    // Gamification
    fire: 'Fire (Streak)',
    star: 'Star',
    trophy: 'Trophy',
    sparkles: 'Sparkles',
    rocket: 'Rocket',
    gem: 'Gem',
    crown: 'Crown',
    medal: 'Medal',
    target: 'Target',
    chart: 'Chart',
    check: 'Check',
    party: 'Party',
    // Household Types
    solo: 'Solo',
    couple: 'Couple',
    family: 'Family',
    roommates: 'Roommates',
    house: 'House',
    townhouse: 'Townhouse',
    studio: 'Studio',
    apartment: 'Apartment',
    vacation: 'Vacation Home',
    'short-term-rental': 'Short-Term Rental',
    // Pets
    dog: 'Dog',
    cat: 'Cat',
    bird: 'Bird',
    paw: 'Other Pet',
    // People/Members
    man: 'Man',
    woman: 'Woman',
    child: 'Child',
    people: 'People',
    // Room Categories
    kitchen: 'Kitchen',
    bathroom: 'Bathroom',
    bedroom: 'Bedroom',
    'living-room': 'Living Room',
    laundry: 'Laundry',
    general: 'General',
    outdoor: 'Outdoor',
    pet: 'Pet',
    balcony: 'Balcony',
    garage: 'Garage',
    office: 'Office',
    garden: 'Garden',
    pool: 'Pool',
    'dining-room': 'Dining Room',
    storage: 'Storage',
};

export interface EmojiIconProps
    extends
        Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'>,
        VariantProps<typeof emojiIconVariants> {
    /**
     * The emoji type to display
     */
    emoji: EmojiType;

    /**
     * Whether to show a label alongside the emoji
     */
    showLabel?: boolean;
}

export const EmojiIcon = React.forwardRef<HTMLSpanElement, EmojiIconProps>(
    ({ emoji, size, showLabel = false, className, ...props }, ref) => {
        const emojiChar = EMOJI_MAP[emoji];
        const label = EMOJI_LABELS[emoji];
        const isFire = emoji === 'fire';

        return (
            <span
                ref={ref}
                className={cn(emojiIconVariants({ size }), className)}
                role="img"
                aria-label={label}
                {...props}
            >
                <span
                    className={cn(isFire && 'inline-block')}
                    style={
                        isFire
                            ? {
                                  animation:
                                      'fire-flicker 1s ease-in-out infinite',
                              }
                            : undefined
                    }
                >
                    {emojiChar}
                </span>
                {showLabel && (
                    <span className="ml-2 font-body text-sm">{label}</span>
                )}
            </span>
        );
    },
);

EmojiIcon.displayName = 'EmojiIcon';

/**
 * Helper function to get emoji character
 */
export function getEmoji(emoji: EmojiType): string {
    return EMOJI_MAP[emoji];
}

/**
 * Helper function to get emoji label
 */
export function getEmojiLabel(emoji: EmojiType): string {
    return EMOJI_LABELS[emoji];
}

/**
 * Get all available emoji types
 */
export function getAllEmojiTypes(): EmojiType[] {
    return Object.keys(EMOJI_MAP) as EmojiType[];
}
