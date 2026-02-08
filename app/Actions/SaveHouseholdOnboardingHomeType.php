<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HomeType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHomeType;

final readonly class SaveHouseholdOnboardingHomeType
{
    /**
     * Save or update the home type for an onboarding session.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function handle(HouseholdOnboarding $householdOnboarding, HomeType $homeType, array $metadata = []): HouseholdOnboardingHomeType
    {
        /** @var HouseholdOnboardingHomeType */
        return HouseholdOnboardingHomeType::query()->updateOrCreate(
            ['household_onboarding_id' => $householdOnboarding->id],
            [
                'type' => $homeType,
                'metadata' => $metadata,
            ]
        );
    }
}
