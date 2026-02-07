import { cn } from '@/lib/utils';
import { Heading } from '../atoms/Heading';
import { type Household } from './HouseholdSwitcher';
import { UserMenu, type User } from './UserMenu';

/**
 * MobileHeader Component
 *
 * Simple header for mobile devices with page title and user menu.
 * Replaces MainNav on screens smaller than 1024px.
 *
 * Features:
 * - Page title display
 * - User menu integration
 * - Optional household button (graceful degradation)
 * - Hidden on desktop (≥1024px)
 * - Theme-aware styling
 * - Compact, clean design for mobile
 *
 * Note: Uses browser back button for navigation (web convention)
 *
 * @component
 * @example
 * ```tsx
 * <MobileHeader
 *   title="Dashboard"
 *   currentUser={{ name: 'John', email: 'john@example.com', initials: 'JD' }}
 *   onUserAction={(action) => handleAction(action)}
 * />
 * ```
 */

export interface MobileHeaderProps {
    /** Page title to display */
    title: string;
    /** User's households (optional until backend ready) */
    households?: Household[];
    /** Current household ID (optional) */
    currentHouseholdId?: string;
    /** Current user */
    currentUser: User;
    /** Switch household handler (optional) */
    onSwitchHousehold?: (householdId: string) => void;
    /** User menu action handler */
    onUserAction: (action: 'profile' | 'settings' | 'logout') => void;
    /** Additional className */
    className?: string;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({
    title,
    currentUser,
    onUserAction,
    className,
}) => {
    return (
        <header
            className={cn(
                'flex h-16 items-center justify-between border-b border-stone-800 bg-stone-950 px-5 py-4',
                'lg:hidden', // Hidden on desktop
                className,
            )}
        >
            {/* Page Title */}
            <Heading level={2} className="text-xl font-semibold text-stone-100">
                {title}
            </Heading>

            {/* Right Section: User Menu */}
            <div className="flex items-center gap-3">
                {/* User Menu */}
                <UserMenu user={currentUser} onAction={onUserAction} />
            </div>
        </header>
    );
};

export default MobileHeader;
