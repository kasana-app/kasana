<?php

declare(strict_types=1);

use App\Actions\UpdateHouseholdOnboardingStep;
use App\Enums\HomeType;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHomeType;
use App\Models\HouseholdOnboardingHouseType;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(UpdateHouseholdOnboardingStep::class);
    }
);

test('saves household type step data', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onTypeStep()
        ->createQuietly();

    $stepData = [
        'type' => HouseholdType::Family->value,
        'metadata' => ['note' => 'test'],
    ];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Type, $stepData);

    $houseType = HouseholdOnboardingHouseType::query()
        ->where('household_onboarding_id', $onboarding->id)
        ->first();

    expect($houseType)->not->toBeNull()
        ->and($houseType->type)->toBe(HouseholdType::Family)
        ->and($houseType->metadata)->toBe(['note' => 'test']);
});

test('saves home type step data', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onHomeStep()
        ->createQuietly();

    $stepData = [
        'type' => HomeType::Apartment->value,
        'metadata' => ['floors' => 2],
    ];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Home, $stepData);

    $homeType = HouseholdOnboardingHomeType::query()
        ->where('household_onboarding_id', $onboarding->id)
        ->first();

    expect($homeType)->not->toBeNull()
        ->and($homeType->type)->toBe(HomeType::Apartment)
        ->and($homeType->metadata)->toBe(['floors' => 2]);
});

test('advances to next step when advanceToNext is true', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onTypeStep()
        ->createQuietly();

    $stepData = ['type' => HouseholdType::Solo->value];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Type, $stepData, true);

    expect($result->current_step)->toBe(HouseholdOnboardingStep::Home);
});

test('does not advance to next step when advanceToNext is false', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onTypeStep()
        ->createQuietly();

    $stepData = ['type' => HouseholdType::Solo->value];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Type, $stepData, false);

    expect($result->current_step)->toBe(HouseholdOnboardingStep::Type);
});

test('marks as complete when on last step', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onHomeStep()
        ->createQuietly();

    $stepData = ['type' => HomeType::House->value];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Home, $stepData);

    expect($result->isComplete())->toBeTrue()
        ->and($result->completed_at)->not->toBeNull();
});

test('updates existing step data', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onTypeStep()
        ->createQuietly();

    // Create initial step data
    HouseholdOnboardingHouseType::factory()
        ->for($onboarding, 'householdOnboarding')
        ->solo()
        ->createQuietly();

    // Update with new data
    $stepData = ['type' => HouseholdType::Family->value];

    $this->action->handle($onboarding, HouseholdOnboardingStep::Type, $stepData, false);

    $houseType = HouseholdOnboardingHouseType::query()
        ->where('household_onboarding_id', $onboarding->id)
        ->first();

    expect($houseType->type)->toBe(HouseholdType::Family);

    // Ensure only one record exists
    expect(HouseholdOnboardingHouseType::query()
        ->where('household_onboarding_id', $onboarding->id)
        ->count())->toBe(1);
});

test('does not advance past last step', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onHomeStep()
        ->createQuietly();

    $stepData = ['type' => HomeType::House->value];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Home, $stepData, true);

    expect($result->current_step)->toBe(HouseholdOnboardingStep::Home)
        ->and($result->isComplete())->toBeTrue();
});

test('returns fresh model instance', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->onTypeStep()
        ->createQuietly();

    $originalStep = $onboarding->current_step;

    $stepData = ['type' => HouseholdType::Solo->value];

    $result = $this->action->handle($onboarding, HouseholdOnboardingStep::Type, $stepData);

    expect($result->id)->toBe($onboarding->id)
        ->and($result->current_step)->toBe(HouseholdOnboardingStep::Home)
        ->and($originalStep)->toBe(HouseholdOnboardingStep::Type); // Stored original value unchanged
});
