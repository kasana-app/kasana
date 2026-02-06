/**
 * Kasana Design System - Component Index
 *
 * Central export file for all design system components.
 * Import components from this file for consistency.
 *
 * @example
 * import { TaskCard, ProgressBar, Heading } from '@/components';
 */

// ============================================================================
// ATOMS
// ============================================================================

// Typography
export { Heading } from './atoms/Heading';
export type { HeadingProps } from './atoms/Heading';

export { Text } from './atoms/Text';
export type { TextProps } from './atoms/Text';

export { MonoText } from './atoms/MonoText';
export type { MonoTextProps } from './atoms/MonoText';

// Icons
export { Icon } from './atoms/Icon';
export type { IconProps } from './atoms/Icon';

export { RoomIcon } from './atoms/RoomIcon';
export type { RoomIconProps, RoomType } from './atoms/RoomIcon';

export { EmojiIcon } from './atoms/EmojiIcon';
export type { EmojiIconProps } from './atoms/EmojiIcon';

// Inputs
export { TaskCheckbox } from './atoms/TaskCheckbox';
export type { TaskCheckboxProps } from './atoms/TaskCheckbox';

export { Input } from './atoms/Input';
export type { InputProps } from './atoms/Input';

export { Textarea } from './atoms/Textarea';
export type { TextareaProps } from './atoms/Textarea';

// Gamification
export { LevelBadge } from './atoms/LevelBadge';
export type { LevelBadgeProps } from './atoms/LevelBadge';

// ============================================================================
// MOLECULES
// ============================================================================

// Progress
export { ProgressBar } from './molecules/ProgressBar';
export type { ProgressBarProps } from './molecules/ProgressBar';

export { ProgressRing } from './molecules/ProgressRing';
export type { ProgressRingProps } from './molecules/ProgressRing';

// Task Components
export { TaskMeta } from './molecules/TaskMeta';
export type { TaskMetaProps } from './molecules/TaskMeta';

export { TaskStatus } from './molecules/TaskStatus';
export type { TaskStatusProps } from './molecules/TaskStatus';

export { TaskContent } from './molecules/TaskContent';
export type { TaskContentProps } from './molecules/TaskContent';

// Gamification
export { XPBar } from './molecules/XPBar';
export type { XPBarProps } from './molecules/XPBar';

// Celebration
export { ConfettiEffect } from './molecules/ConfettiEffect';
export type { ConfettiEffectProps } from './molecules/ConfettiEffect';

// ============================================================================
// ORGANISMS
// ============================================================================

// Task Management
export { TaskCard } from './organisms/TaskCard';
export type { TaskCardProps } from './organisms/TaskCard';

// Gamification
export { StreakCounter } from './organisms/StreakCounter';
export type { StreakCounterProps } from './organisms/StreakCounter';

// Room Management
export { RoomCard } from './organisms/RoomCard';
export type { RoomCardProps } from './organisms/RoomCard';

// Celebration
export { CelebrationOverlay } from './organisms/CelebrationOverlay';
export type { CelebrationOverlayProps } from './organisms/CelebrationOverlay';

export { AchievementCard } from './organisms/AchievementCard';
export type { AchievementCardProps } from './organisms/AchievementCard';

// Navigation
export { HouseholdSwitcher } from './organisms/HouseholdSwitcher';
export type {
    Household,
    HouseholdSwitcherProps,
} from './organisms/HouseholdSwitcher';

export { UserMenu } from './organisms/UserMenu';
export type { User, UserMenuProps } from './organisms/UserMenu';

export { MainNav } from './organisms/MainNav';
export type { MainNavProps, NavLink } from './organisms/MainNav';
