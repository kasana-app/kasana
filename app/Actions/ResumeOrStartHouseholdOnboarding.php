<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\HouseholdOnboarding;
use App\Models\User;
use App\Queries\HouseholdOnboardingQuery;

final readonly class ResumeOrStartHouseholdOnboarding
{
    public function __construct(
        private HouseholdOnboardingQuery $householdOnboardingQuery,
        private StartHouseholdOnboarding $startHouseholdOnboarding,
    ) {}

    /**
     * Resume the user's latest active onboarding or start a new one.
     */
    public function handle(User $user): HouseholdOnboarding
    {
        $existingOnboarding = ($this->householdOnboardingQuery)()
            ->forUser($user)
            ->active()
            ->latest()
            ->first();

        if ($existingOnboarding instanceof HouseholdOnboarding) {
            return $existingOnboarding;
        }

        return $this->startHouseholdOnboarding->handle($user);
    }
}
