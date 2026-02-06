import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

/**
 * Kasana RoomIcon Component (Atom)
 *
 * Emoji-based room indicators for Kasana v1.
 * Displays consistent emoji icons for different room types.
 *
 * Room types match the RoomCategory enum from the backend:
 * Kitchen, Bathroom, Bedroom, LivingRoom, Laundry, General, Outdoor, Pet, Balcony
 *
 * @example
 * <RoomIcon room="kitchen" size="md" />
 * <RoomIcon room="bathroom" size="lg" />
 */

const roomIconVariants = cva(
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

export type RoomType =
    | 'kitchen'
    | 'bathroom'
    | 'bedroom'
    | 'living-room'
    | 'laundry'
    | 'general'
    | 'outdoor'
    | 'pet'
    | 'balcony';

const ROOM_EMOJIS: Record<RoomType, string> = {
    kitchen: '🍳',
    bathroom: '🛁',
    bedroom: '🛏️',
    'living-room': '🛋️',
    laundry: '🧺',
    general: '🏠',
    outdoor: '🌳',
    pet: '🐾',
    balcony: '🪴',
};

const ROOM_LABELS: Record<RoomType, string> = {
    kitchen: 'Kitchen',
    bathroom: 'Bathroom',
    bedroom: 'Bedroom',
    'living-room': 'Living Room',
    laundry: 'Laundry',
    general: 'General',
    outdoor: 'Outdoor',
    pet: 'Pet',
    balcony: 'Balcony',
};

export interface RoomIconProps
    extends
        Omit<React.HTMLAttributes<HTMLSpanElement>, 'children'>,
        VariantProps<typeof roomIconVariants> {
    /**
     * The room type to display
     */
    room: RoomType;

    /**
     * Whether to show a label alongside the emoji
     */
    showLabel?: boolean;
}

export const RoomIcon = React.forwardRef<HTMLSpanElement, RoomIconProps>(
    ({ room, size, showLabel = false, className, ...props }, ref) => {
        const emoji = ROOM_EMOJIS[room];
        const label = ROOM_LABELS[room];

        return (
            <span
                ref={ref}
                className={cn(roomIconVariants({ size }), className)}
                role="img"
                aria-label={label}
                {...props}
            >
                {emoji}
                {showLabel && (
                    <span className="ml-2 font-body text-sm">{label}</span>
                )}
            </span>
        );
    },
);

RoomIcon.displayName = 'RoomIcon';

/**
 * Helper function to get emoji for a room type
 */
export function getRoomEmoji(room: RoomType): string {
    return ROOM_EMOJIS[room];
}

/**
 * Helper function to get label for a room type
 */
export function getRoomLabel(room: RoomType): string {
    return ROOM_LABELS[room];
}

/**
 * Get all available room types
 */
export function getAllRoomTypes(): RoomType[] {
    return Object.keys(ROOM_EMOJIS) as RoomType[];
}
