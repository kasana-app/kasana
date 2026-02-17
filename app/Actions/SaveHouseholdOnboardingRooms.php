<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingRooms;
use Illuminate\Support\Facades\DB;
use Throwable;

final readonly class SaveHouseholdOnboardingRooms
{
    public function __construct(
        private UpdateHouseholdOnboardingStep $updateHouseholdOnboardingStep,
    ) {}

    /**
     * Save or update the rooms selection for an onboarding session.
     *
     * @param  array<int, array{category: int, name: string, quantity: int}>  $rooms
     *
     * @throws Throwable
     */
    public function handle(
        HouseholdOnboarding $householdOnboarding,
        array $rooms,
    ): HouseholdOnboardingRooms {
        /** @var HouseholdOnboardingRooms */
        return DB::transaction(function () use ($householdOnboarding, $rooms): HouseholdOnboardingRooms {

            $householdOnboardingRooms = HouseholdOnboardingRooms::query()->updateOrCreate(
                ['household_onboarding_id' => $householdOnboarding->id],
                ['rooms' => $rooms],
            );

            $this->updateHouseholdOnboardingStep->handle(
                householdOnboarding: $householdOnboarding,
                householdOnboardingStep: HouseholdOnboardingStep::Rooms,
            );

            /** @var HouseholdOnboardingRooms */
            return $householdOnboardingRooms->fresh();

        });
    }
}
