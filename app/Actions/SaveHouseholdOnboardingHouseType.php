<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHouseType;

final readonly class SaveHouseholdOnboardingHouseType
{
    /**
     * Save or update the household type for an onboarding session.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function handle(HouseholdOnboarding $householdOnboarding, HouseholdType $householdType, array $metadata = []): HouseholdOnboardingHouseType
    {
        /** @var HouseholdOnboardingHouseType */
        return HouseholdOnboardingHouseType::query()->updateOrCreate(
            ['household_onboarding_id' => $householdOnboarding->id],
            [
                'type' => $householdType,
                'metadata' => $metadata,
            ]
        );
    }
}
