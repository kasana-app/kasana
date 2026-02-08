<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHouseType;
use Illuminate\Support\Facades\DB;
use Throwable;

final readonly class SaveHouseholdOnboardingHouseType
{
    public function __construct(
        private UpdateHouseholdOnboardingStep $updateHouseholdOnboardingStep,
    ) {}

    /**
     * Save or update the household type for an onboarding session.
     *
     * @param  array<string, mixed>  $metadata
     *
     * @throws Throwable
     */
    public function handle(
        HouseholdOnboarding $householdOnboarding,
        HouseholdType $householdType,
        array $metadata = []
    ): HouseholdOnboardingHouseType {
        /** @var HouseholdOnboardingHouseType */
        return DB::transaction(function () use ($householdOnboarding, $householdType, $metadata): HouseholdOnboardingHouseType {

            $householdOnboardingHouseType = HouseholdOnboardingHouseType::query()->updateOrCreate(
                ['household_onboarding_id' => $householdOnboarding->id],
                [
                    'type' => $householdType,
                    'metadata' => $metadata,
                ]
            );

            $this->updateHouseholdOnboardingStep->handle(
                householdOnboarding: $householdOnboarding,
                householdOnboardingStep: HouseholdOnboardingStep::Type,
            );

            /** @var HouseholdOnboardingHouseType */
            return $householdOnboardingHouseType->fresh();

        });
    }
}
