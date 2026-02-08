import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
import { BottomTabBar } from '@/components/organisms/BottomTabBar';
import { type Household } from '@/components/organisms/HouseholdSwitcher';
import { MainNav } from '@/components/organisms/MainNav';
import { MainNavHorizontal } from '@/components/organisms/MainNavHorizontal';
import { MobileHeader } from '@/components/organisms/MobileHeader';
import { useHousehold } from '@/hooks/use-household';
import { useKasanaNavigation } from '@/hooks/use-kasana-navigation';
import { logout } from '@/routes';
import { edit as userProfileEdit } from '@/routes/user-profile';
import { type User } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { type ReactNode } from 'react';

/**
 * Helper function to add initials to user object
 * Generates initials from the user's name
 */
function getUserWithInitials(user: User): User & { initials: string } {
    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return {
        ...user,
        initials,
    };
}

/**
 * KasanaAppLayout - Main Application Layout
 *
 * Responsive layout for the Kasana household management app.
 *
 * ## Responsive Behavior
 * - **Desktop (≥1024px)**: MainNav sidebar on left
 * - **Mobile (<1024px)**: MobileHeader + BottomTabBar + FAB
 *
 * ## Features
 * - Auto-detects current route for active states
 * - Handles navigation via useKasanaNavigation hook
 * - Shows user info via usePage
 * - Optional FAB for quick actions
 * - Household switching (stub for now)
 *
 * @component
 */

export interface KasanaAppLayoutProps {
    /** Page content */
    children: ReactNode;
    /** Page title (shown in the mobile header) */
    title?: string;
    /** Current user (optional - will use usePage if not provided) */
    user?: User;
    /** Current path (optional - will use useKasanaNavigation if not provided) */
    currentPath?: string;
    /** Layout variant */
    variant?: 'sidebar' | 'horizontal';
    /** Show floating action button on mobile */
    showFab?: boolean;
    /** FAB click handler */
    onFabClick?: () => void;
    /** FAB accessibility label */
    fabLabel?: string;
}

/**
 * KasanaAppLayout Component
 *
 * The main application layout wrapper that provides:
 * - Responsive navigation (sidebar on desktop, bottom tabs on mobile)
 * - Header with user info and notifications
 * - Content area for page children
 * - Optional FAB for quick actions
 *
 * @example
 * ```tsx
 * <KasanaAppLayout title="Dashboard">
 *   <YourPageContent />
 * </KasanaAppLayout>
 * ```
 */
export default function KasanaAppLayout({
    children,
    title = 'Kasana',
    user: propUser,
    currentPath: propPath,
    variant = 'sidebar',
    showFab = false,
    onFabClick,
    fabLabel = 'Add',
}: KasanaAppLayoutProps) {
    // Get user from props or from Inertia page props
    const pageUser = usePage<{ auth: { user: User } }>().props.auth?.user;
    const rawUser = propUser || pageUser;
    const user = rawUser ? getUserWithInitials(rawUser) : rawUser;

    // Get current path from props or from hook
    const { currentPath: hookPath } = useKasanaNavigation();
    const currentPath = propPath || hookPath;

    // Get household data
    const { households, switchHousehold, createHousehold } = useHousehold();

    // Map household data for the component
    const mappedHouseholds: Household[] =
        households?.map((h) => ({
            id: h.id,
            name: h.name,
            memberCount: 1,
            isCurrent: h.isCurrent ?? false,
        })) ?? [];

    /**
     * Handle navigation to a specific path
     */
    const handleNavigate = (path: string) => {
        router.visit(path);
    };

    /**
     * Handle household switch
     */
    const handleHouseholdSwitch = (householdId: string) => {
        switchHousehold(householdId);
    };

    /**
     * Handle FAB click
     */
    const handleFabClick = () => {
        if (onFabClick) {
            onFabClick();
        }
    };

    /**
     * Handle user menu actions
     */
    const handleUserAction = (action: string) => {
        switch (action) {
            case 'profile':
                router.visit(userProfileEdit.url());
                break;
            case 'settings':
                router.visit(userProfileEdit.url());
                break;
            case 'logout':
                router.post(logout.url());
                break;
        }
    };

    // Sidebar variant (vertical sidebar on desktop)
    if (variant === 'sidebar') {
        return (
            <>
                {/* Desktop: Sidebar Layout */}
                <div className="hidden lg:block">
                    <div className="grid min-h-screen grid-cols-[auto_1fr]">
                        <MainNav
                            currentUser={user}
                            currentPath={currentPath}
                            onNavigate={handleNavigate}
                            households={mappedHouseholds}
                            onSwitchHousehold={handleHouseholdSwitch}
                            onCreateHousehold={createHousehold}
                            onUserAction={handleUserAction}
                        />
                        <main className="overflow-auto">
                            <div className="container py-6">{children}</div>
                        </main>
                    </div>
                </div>

                {/* Mobile: Header + Bottom Tab Bar + FAB */}
                <div className="block lg:hidden">
                    <div className="flex min-h-screen flex-col">
                        <MobileHeader
                            title={title}
                            currentUser={user}
                            onUserAction={handleUserAction}
                        />
                        <main className="mb-16 flex-1 overflow-auto">
                            <div className="container py-4">{children}</div>
                        </main>
                        <BottomTabBar
                            currentPath={currentPath}
                            onNavigate={handleNavigate}
                        />
                        {showFab && (
                            <FloatingActionButton
                                onClick={handleFabClick}
                                label={fabLabel}
                            />
                        )}
                    </div>
                </div>
            </>
        );
    }

    // Horizontal variant (top nav bar)
    return (
        <>
            {/* Desktop & Mobile: Horizontal Layout */}
            <div className="flex min-h-screen flex-col">
                <MainNavHorizontal
                    currentUser={user}
                    currentPath={currentPath}
                    onNavigate={handleNavigate}
                    households={mappedHouseholds}
                    onSwitchHousehold={handleHouseholdSwitch}
                    onCreateHousehold={createHousehold}
                    onUserAction={handleUserAction}
                />
                <main className="flex-1 overflow-auto">
                    <div className="container py-6">{children}</div>
                </main>
            </div>
        </>
    );
}
