import { FloatingActionButton } from '@/components/molecules/FloatingActionButton';
import { BottomTabBar } from '@/components/organisms/BottomTabBar';
import { type Household } from '@/components/organisms/HouseholdSwitcher';
import { MainNav } from '@/components/organisms/MainNav';
import { MainNavHorizontal } from '@/components/organisms/MainNavHorizontal';
import { MobileHeader } from '@/components/organisms/MobileHeader';
import { useKasanaNavigation } from '@/hooks/use-kasana-navigation';
import { type User } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { type ReactNode } from 'react';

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
 * Convert User to UserMenuUser (adds initials)
 */
function getUserWithInitials(user: User) {
    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return {
        name: user.name,
        email: user.email,
        initials,
        avatarUrl: user.avatar,
    };
}

/**
 * Main layout wrapper - connects to Inertia or uses provided props
 */
export default function KasanaAppLayout({
    children,
    title = 'Dashboard',
    user: userProp,
    currentPath: currentPathProp,
    variant = 'sidebar',
    showFab = false,
    onFabClick,
    fabLabel = 'Add',
}: KasanaAppLayoutProps) {
    // For Storybook: use props directly
    if (userProp && currentPathProp) {
        const user = getUserWithInitials(userProp);
        const navigate = (path: string) => console.log('Navigate to:', path);

        return (
            <KasanaAppLayoutPresentation
                currentPath={currentPathProp}
                navigate={navigate}
                user={user}
                title={title}
                variant={variant}
                showFab={showFab}
                onFabClick={onFabClick}
                fabLabel={fabLabel}
            >
                {children}
            </KasanaAppLayoutPresentation>
        );
    }

    // For Inertia: use hooks
    return (
        <KasanaAppLayoutConnected
            title={title}
            variant={variant}
            showFab={showFab}
            onFabClick={onFabClick}
            fabLabel={fabLabel}
        >
            {children}
        </KasanaAppLayoutConnected>
    );
}

/**
 * Inertia-connected version - uses hooks
 */
function KasanaAppLayoutConnected({
    children,
    title,
    variant,
    showFab,
    onFabClick,
    fabLabel,
}: Omit<KasanaAppLayoutProps, 'user' | 'currentPath'>) {
    const { props } = usePage<{ auth: { user: User } }>();
    const { currentPath, navigate } = useKasanaNavigation();
    const user = getUserWithInitials(props.auth.user);

    return (
        <KasanaAppLayoutPresentation
            currentPath={currentPath}
            navigate={navigate}
            user={user}
            title={title || 'Dashboard'}
            variant={variant || 'sidebar'}
            showFab={showFab}
            onFabClick={onFabClick}
            fabLabel={fabLabel}
        >
            {children}
        </KasanaAppLayoutPresentation>
    );
}

/**
 * Presentational component - no hooks, just rendering
 */
interface KasanaAppLayoutPresentationProps {
    children: ReactNode;
    currentPath: string;
    navigate: (path: string) => void;
    user: ReturnType<typeof getUserWithInitials>;
    title: string;
    variant: 'sidebar' | 'horizontal';
    showFab?: boolean;
    onFabClick?: () => void;
    fabLabel?: string;
}

function KasanaAppLayoutPresentation({
    children,
    currentPath,
    navigate,
    user,
    title,
    variant,
    showFab,
    onFabClick,
    fabLabel = 'Add',
}: KasanaAppLayoutPresentationProps) {
    // Stub household data (until backend is ready)
    const households = [] as Household[];
    const currentHouseholdId = null as string | null;

    const switchHousehold = (id: string) => {
        console.warn(
            `[KasanaAppLayout] Household switching not implemented yet: ${id}`,
        );
    };

    const createHousehold = () => {
        console.warn(
            '[KasanaAppLayout] Household creation not implemented yet',
        );
    };

    /**
     * Handle user menu actions
     */
    const handleUserAction = (action: string) => {
        switch (action) {
            case 'profile':
                router.visit('/user/profile');
                break;
            case 'settings':
                router.visit('/settings');
                break;
            case 'logout':
                router.post('/logout');
                break;
        }
    };

    // Sidebar variant (vertical sidebar on desktop)
    if (variant === 'sidebar') {
        return (
            <div className="flex min-h-screen w-full bg-stone-950">
                {/* Desktop Navigation - Left Sidebar */}
                <MainNav
                    currentPath={currentPath}
                    onNavigate={navigate}
                    households={households}
                    onSwitchHousehold={switchHousehold}
                    onCreateHousehold={createHousehold}
                    currentUser={user}
                    onUserAction={handleUserAction}
                    className="hidden lg:flex"
                />

                {/* Main Content Area */}
                <div className="flex flex-1 flex-col">
                    {/* Mobile Header */}
                    <MobileHeader
                        title={title}
                        currentUser={user}
                        households={households}
                        currentHouseholdId={currentHouseholdId || undefined}
                        onSwitchHousehold={switchHousehold}
                        onUserAction={handleUserAction}
                        className="lg:hidden"
                    />

                    {/* Page Content */}
                    <main className="flex-1 overflow-x-hidden">{children}</main>

                    {/* Mobile Bottom Navigation */}
                    <BottomTabBar
                        currentPath={currentPath}
                        onNavigate={navigate}
                        className="lg:hidden"
                    />

                    {/* Floating Action Button (Mobile Only) */}
                    {showFab && onFabClick && (
                        <FloatingActionButton
                            onClick={onFabClick}
                            label={fabLabel}
                        />
                    )}
                </div>
            </div>
        );
    }

    // Horizontal variant (horizontal nav on desktop, max-width 7xl)
    return (
        <div className="min-h-screen w-full bg-stone-950">
            {/* Desktop Navigation - Horizontal Top Bar */}
            <MainNavHorizontal
                currentPath={currentPath}
                onNavigate={navigate}
                households={households}
                onSwitchHousehold={switchHousehold}
                onCreateHousehold={createHousehold}
                currentUser={user}
                onUserAction={handleUserAction}
                className="hidden lg:block"
            />

            {/* Mobile Header */}
            <MobileHeader
                title={title}
                currentUser={user}
                households={households}
                currentHouseholdId={currentHouseholdId || undefined}
                onSwitchHousehold={switchHousehold}
                onUserAction={handleUserAction}
                className="lg:hidden"
            />

            {/* Main Content - Max Width Container */}
            <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                {children}
            </main>

            {/* Mobile Bottom Navigation */}
            <BottomTabBar
                currentPath={currentPath}
                onNavigate={navigate}
                className="lg:hidden"
            />

            {/* Floating Action Button (Mobile Only) */}
            {showFab && onFabClick && (
                <FloatingActionButton onClick={onFabClick} label={fabLabel} />
            )}
        </div>
    );
}
