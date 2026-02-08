<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HomeType;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use Illuminate\Support\Facades\DB;
use RuntimeException;

final readonly class UpdateHouseholdOnboardingStep
{
    public function __construct(
        private SaveHouseholdOnboardingHouseType $saveHouseholdOnboardingHouseType,
        private SaveHouseholdOnboardingHomeType $saveHouseholdOnboardingHomeType,
    ) {}

    /**
     * Update the onboarding step with data and optionally advance to the next step.
     *
     * @param  array<string, mixed>  $stepData
     */
    public function handle(
        HouseholdOnboarding $householdOnboarding,
        HouseholdOnboardingStep $householdOnboardingStep,
        array $stepData,
        bool $advanceToNext = true,
    ): HouseholdOnboarding {
        return DB::transaction(function () use ($householdOnboarding, $householdOnboardingStep, $stepData, $advanceToNext): HouseholdOnboarding {
            /** @var int|string $type */
            $type = $stepData['type'];
            /** @var array<string, mixed> $metadata */
            $metadata = $stepData['metadata'] ?? [];

            // Save step-specific data
            match ($householdOnboardingStep) {
                HouseholdOnboardingStep::Type => $this->saveHouseholdOnboardingHouseType->handle(
                    $householdOnboarding,
                    HouseholdType::from($type),
                    $metadata
                ),
                HouseholdOnboardingStep::Home => $this->saveHouseholdOnboardingHomeType->handle(
                    $householdOnboarding,
                    HomeType::from($type),
                    $metadata
                ),
            };

            // Advance to next step if requested and not on the last step
            if ($advanceToNext && ! $householdOnboardingStep->isLast()) {
                $nextStep = $householdOnboardingStep->next();
                if ($nextStep instanceof HouseholdOnboardingStep) {
                    $householdOnboarding->update(['current_step' => $nextStep]);
                }
            }

            // Mark as complete if on the last step
            if ($householdOnboardingStep->isLast()) {
                $householdOnboarding->markComplete();
            }

            $freshOnboarding = $householdOnboarding->fresh();

            throw_if($freshOnboarding === null, RuntimeException::class, 'Failed to refresh onboarding model');

            return $freshOnboarding;
        });
    }
}
