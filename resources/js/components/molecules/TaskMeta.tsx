import { cn } from '@/lib/utils';
import { MonoText } from '../atoms/MonoText';
import { RoomIcon } from '../atoms/RoomIcon';
import { Text } from '../atoms/Text';

/**
 * TaskMeta Component
 *
 * Displays task metadata in a compact format: "🍳 Kitchen · 10 min"
 *
 * Combines three atoms:
 * - RoomIcon: Emoji room indicator
 * - Text: Room name
 * - MonoText: Duration
 *
 * Used in TaskCard and task list views.
 *
 * @component
 * @example
 * ```tsx
 * <TaskMeta room="kitchen" duration="10 min" />
 * // Renders: 🍳 Kitchen · 10 min
 *
 * <TaskMeta room="bathroom" duration="5 min" size="sm" />
 * // Renders: 🛁 Bathroom · 5 min (smaller text)
 * ```
 *
 * Based on prototype: specs/plans/prototypes/kasana-prototype.jsx lines 139-143
 */

type RoomType =
    | 'kitchen'
    | 'bathroom'
    | 'bedroom'
    | 'living-room'
    | 'laundry'
    | 'general'
    | 'outdoor'
    | 'pet'
    | 'balcony';

const ROOM_LABELS: Record<RoomType, string> = {
    kitchen: 'Kitchen',
    bathroom: 'Bathroom',
    bedroom: 'Bedroom',
    'living-room': 'Living Room',
    laundry: 'Laundry',
    general: 'General',
    outdoor: 'Outdoor',
    pet: 'Pet Area',
    balcony: 'Balcony',
};

export interface TaskMetaProps {
    /** Room type for the task */
    room: RoomType;
    /** Task duration (e.g., "10 min", "15 min") */
    duration?: string;
    /** Size variant for text */
    size?: 'xs' | 'sm' | 'base';
    /** Additional className */
    className?: string;
    /** Show only icon and duration (no room label) */
    compact?: boolean;
}

export const TaskMeta: React.FC<TaskMetaProps> = ({
    room,
    duration,
    size = 'sm',
    className,
    compact = false,
}) => {
    const roomLabel = ROOM_LABELS[room];

    // Map size to icon size
    const iconSizeMap = {
        xs: 'xs' as const,
        sm: 'sm' as const,
        base: 'md' as const,
    };

    return (
        <div className={cn('flex items-center gap-2', className)}>
            {/* Room Icon */}
            <RoomIcon room={room} size={iconSizeMap[size]} />

            {/* Room Label (unless compact mode) */}
            {!compact && (
                <Text as="span" size={size} variant="muted">
                    {roomLabel}
                </Text>
            )}

            {/* Separator and Duration */}
            {duration && (
                <>
                    <Text as="span" size={size} variant="muted">
                        ·
                    </Text>
                    <MonoText as="span" size={size} variant="muted">
                        {duration}
                    </MonoText>
                </>
            )}
        </div>
    );
};

export default TaskMeta;
