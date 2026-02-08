import householdsRoutes from '@/routes/households';
import onboardingHouseholdType from '@/routes/onboarding/household-type';
import type { SharedData } from '@/types';
import { router, usePage } from '@inertiajs/react';

/**
 * Household Management Hook
 *
 * Provides household switching and management utilities.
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
export function useHousehold() {
    const { household, households } = usePage<SharedData>().props;

    /**
     * Switch to a different household
     * @param id - Household ID to switch to
     */
    const switchHousehold = (id: string) => {
        router.patch(
            householdsRoutes.switch.url(),
            { household_id: id },
            {
                preserveState: false,
                preserveScroll: true,
            },
        );
    };

    /**
     * Create a new household
     */
    const createHousehold = () => {
        router.visit(onboardingHouseholdType.create.url());
    };

    return {
        /** List of all households the user belongs to */
        households,
        /** ID of the currently active household */
        currentHouseholdId: household?.id ?? null,
        /** Currently active household object */
        currentHousehold: household,
        /** Switch to a different household */
        switchHousehold,
        /** Create a new household */
        createHousehold,
    };
}
