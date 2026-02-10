<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingName;
use Illuminate\Support\Facades\DB;
use Throwable;

final readonly class SaveHouseholdOnboardingName
{
    public function __construct(
        private UpdateHouseholdOnboardingStep $updateHouseholdOnboardingStep,
    ) {}

    /**
     * Save or update the household name for an onboarding session.
     *
     * @throws Throwable
     */
    public function handle(
        HouseholdOnboarding $householdOnboarding,
        string $name
    ): HouseholdOnboardingName {
        /** @var HouseholdOnboardingName */
        return DB::transaction(function () use ($householdOnboarding, $name): HouseholdOnboardingName {

            $householdOnboardingName = HouseholdOnboardingName::query()->updateOrCreate(
                ['household_onboarding_id' => $householdOnboarding->id],
                ['name' => $name]
            );

            $this->updateHouseholdOnboardingStep->handle(
                householdOnboarding: $householdOnboarding,
                householdOnboardingStep: HouseholdOnboardingStep::Name,
            );

            /** @var HouseholdOnboardingName */
            return $householdOnboardingName->fresh();

        });

    }
}
