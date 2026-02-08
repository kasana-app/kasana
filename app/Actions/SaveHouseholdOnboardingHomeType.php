<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HomeType;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHomeType;
use Illuminate\Support\Facades\DB;
use Throwable;

final readonly class SaveHouseholdOnboardingHomeType
{
    public function __construct(
        private UpdateHouseholdOnboardingStep $updateHouseholdOnboardingStep,
    ) {}

    /**
     * Save or update the home type for an onboarding session.
     *
     * @param  array<string, mixed>  $metadata
     *
     * @throws Throwable
     */
    public function handle(
        HouseholdOnboarding $householdOnboarding,
        HomeType $homeType,
        array $metadata = []
    ): HouseholdOnboardingHomeType {
        /** @var HouseholdOnboardingHomeType */
        return DB::transaction(function () use ($householdOnboarding, $homeType, $metadata): HouseholdOnboardingHomeType {

            $householdOnboardingHomeType = HouseholdOnboardingHomeType::query()->updateOrCreate(
                ['household_onboarding_id' => $householdOnboarding->id],
                [
                    'type' => $homeType,
                    'metadata' => $metadata,
                ]
            );

            $this->updateHouseholdOnboardingStep->handle(
                householdOnboarding: $householdOnboarding,
                householdOnboardingStep: HouseholdOnboardingStep::Home,
            );

            /** @var HouseholdOnboardingHomeType */
            return $householdOnboardingHomeType->fresh();

        });

    }
}
