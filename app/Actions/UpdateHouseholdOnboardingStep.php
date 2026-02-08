<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;

final readonly class UpdateHouseholdOnboardingStep
{
    public function handle(
        HouseholdOnboarding $householdOnboarding,
        HouseholdOnboardingStep $householdOnboardingStep,
    ): HouseholdOnboarding {

        $householdOnboarding->update([
            'current_step' => $householdOnboardingStep,
        ]);

        /** @var HouseholdOnboarding */
        return $householdOnboarding->fresh();
    }
}
