import { EmojiIcon, type EmojiType } from '@/components/atoms/EmojiIcon';
import { Heading } from '@/components/atoms/Heading';
import { Text } from '@/components/atoms/Text';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

/**
 * SelectionCard Component
 *
 * A selectable card component for choices/options with emoji icon, label, and description.
 *
 * Combines three atoms:
 * - EmojiIcon: Visual indicator
 * - Heading: Primary label
 * - Text: Secondary description
 *
 * Used in onboarding flows, settings, and selection screens.
 *
 * @component
 * @example
 * ```tsx
 * <SelectionCard
 *   emoji="house"
 *   label="House"
 *   description="Single-family home"
 *   selected={true}
 *   onSelect={() => setSelected('house')}
 * />
 * ```
 */

export interface SelectionCardProps {
    /** The emoji type to display */
    emoji: EmojiType;
    /** Primary label for the selection */
    label: string;
    /** Optional description text */
    description?: string;
    /** Whether this card is currently selected */
    selected: boolean;
    /** Callback when card is clicked */
    onSelect: () => void;
    /** Additional className */
    className?: string;
}

export const SelectionCard: React.FC<SelectionCardProps> = ({
    emoji,
    label,
    description,
    selected,
    onSelect,
    className,
}) => {
    return (
        <button
            type="button"
            onClick={onSelect}
            className={cn(
                'relative flex flex-col items-center gap-3 rounded-lg border-2 p-5 transition-all',
                selected
                    ? 'border-terracotta-500 bg-terracotta-500/15'
                    : 'border-stone-700 bg-stone-800',
                className,
            )}
        >
            {/* Selected checkmark */}
            {selected && (
                <div className="absolute top-3 right-3">
                    <div className="flex size-5 items-center justify-center rounded-full bg-terracotta-500">
                        <Check className="size-3 text-white" />
                    </div>
                </div>
            )}

            {/* Icon */}
            <div className="text-3xl">
                <EmojiIcon emoji={emoji} size="3xl" />
            </div>

            {/* Label and description */}
            <div className="space-y-1">
                <Heading level={6} className="text-stone-100">
                    {label}
                </Heading>
                {description && (
                    <Text size="xs" className="text-stone-400">
                        {description}
                    </Text>
                )}
            </div>
        </button>
    );
};

export default SelectionCard;
