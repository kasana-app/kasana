<?php

declare(strict_types=1);

use App\Actions\UpdateHouseholdOnboardingStep;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(UpdateHouseholdOnboardingStep::class);
    }
);

test('updates current step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'current_step' => HouseholdOnboardingStep::Start,
        ]);

        $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Type);

        expect($result->current_step)->toBe(HouseholdOnboardingStep::Type);
    });

test('updates database record',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'current_step' => HouseholdOnboardingStep::Start,
        ]);

        $this->action->handle($onboarding, HouseholdOnboardingStep::Home);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'current_step' => HouseholdOnboardingStep::Home->value,
        ]);
    });

test('returns fresh model instance',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'current_step' => HouseholdOnboardingStep::Start,
        ]);

        $originalStep = $onboarding->current_step;

        $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Type);

        expect($result->id)->toBe($onboarding->id)
            ->and($result->current_step)->toBe(HouseholdOnboardingStep::Type)
            ->and($originalStep)->toBe(HouseholdOnboardingStep::Start); // Original model unchanged
    });

test('can update to any step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'current_step' => HouseholdOnboardingStep::Start,
        ]);

        // Update to Start
        $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Start);
        expect($result->current_step)->toBe(HouseholdOnboardingStep::Start);

        // Update to Home
        $result = $this->action->handle($result, HouseholdOnboardingStep::Home);
        expect($result->current_step)->toBe(HouseholdOnboardingStep::Home);

        // Update to Type
        $result = $this->action->handle($result, HouseholdOnboardingStep::Type);
        expect($result->current_step)->toBe(HouseholdOnboardingStep::Type);
    });
