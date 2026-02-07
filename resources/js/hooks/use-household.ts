/**
 * Household Management Hook (STUB)
 *
 * Provides household switching and management utilities.
 *
 * ⚠️ STUB IMPLEMENTATION - Backend not ready yet
 * This hook returns empty data until the household system is implemented.
 *
 * @example
 * ```tsx
 * const { households, currentHousehold, switchHousehold } = useHousehold();
 *
 * if (currentHousehold) {
 *   // Display current household info
 * }
 * ```
 */

export interface Household {
    id: string;
    name: string;
    role: 'owner' | 'admin' | 'member';
}

export function useHousehold() {
    /**
     * Switch to a different household
     * @param id - Household ID to switch to
     */
    const switchHousehold = (id: string) => {
        console.warn(
            `[useHousehold] Household switching not implemented yet. Attempted to switch to: ${id}`,
        );
        // TODO: Implement when backend is ready
        // router.post('/household/switch', { household_id: id });
    };

    /**
     * Create a new household
     */
    const createHousehold = () => {
        console.warn('[useHousehold] Household creation not implemented yet.');
        // TODO: Implement when backend is ready
        // router.visit('/household/create');
    };

    return {
        /** List of all households the user belongs to */
        households: [] as Household[],
        /** ID of the currently active household */
        currentHouseholdId: null as string | null,
        /** Currently active household object */
        currentHousehold: null as Household | null,
        /** Switch to a different household */
        switchHousehold,
        /** Create a new household */
        createHousehold,
    };
}
