import { router, usePage } from '@inertiajs/react';

/**
 * Kasana Navigation Hook
 *
 * Provides navigation utilities for the Kasana app.
 * Bridges Inertia router with our navigation components.
 *
 * @example
 * ```tsx
 * const { currentPath, navigate, isActive } = useKasanaNavigation();
 *
 * navigate('/dashboard');
 * isActive('/dashboard'); // true
 * ```
 */
export function useKasanaNavigation() {
    const { url } = usePage();

    /**
     * Navigate to a path using Inertia router
     */
    const navigate = (path: string) => {
        router.visit(path, {
            preserveScroll: false,
            preserveState: false,
        });
    };

    /**
     * Check if a path is currently active
     * Exact match for '/dashboard', prefix match for others
     */
    const isActive = (path: string): boolean => {
        // Exact match for dashboard
        if (path === '/dashboard') {
            return url === path;
        }

        // Prefix match for all other routes
        return url === path || url.startsWith(`${path}/`);
    };

    return {
        /** Current URL path */
        currentPath: url,
        /** Navigate to a path */
        navigate,
        /** Check if path is active */
        isActive,
    };
}
