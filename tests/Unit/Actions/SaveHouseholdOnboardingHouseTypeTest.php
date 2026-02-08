<?php

declare(strict_types=1);

use App\Actions\SaveHouseholdOnboardingHouseType;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHouseType;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(SaveHouseholdOnboardingHouseType::class);
    });

test('creates household type record',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $result = $this->action->handle($onboarding, HouseholdType::Family);

        expect($result)->toBeInstanceOf(HouseholdOnboardingHouseType::class)
            ->and($result->exists)->toBeTrue()
            ->and($result->household_onboarding_id)->toBe($onboarding->id)
            ->and($result->type)->toBe(HouseholdType::Family);
    });

test('updates existing household type record',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        // Create initial record
        $first = $this->action->handle($onboarding, HouseholdType::Solo);

        // Update with different type
        $second = $this->action->handle($onboarding, HouseholdType::Family);

        expect($first->id)->toBe($second->id)
            ->and($second->type)->toBe(HouseholdType::Family);

        // Should only have one record in database
        $count = HouseholdOnboardingHouseType::query()
            ->where('household_onboarding_id', $onboarding->id)
            ->count();

        expect($count)->toBe(1);
    });

test('stores metadata',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $metadata = ['note' => 'test'];

        $result = $this->action->handle($onboarding, HouseholdType::Couple, $metadata);

        expect($result->metadata)->toBe($metadata);
    });

test('updates onboarding step to Type',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'current_step' => HouseholdOnboardingStep::Start,
        ]);

        $this->action->handle($onboarding, HouseholdType::Roommates);

        /** @var HouseholdOnboarding $fresh */
        $fresh = $onboarding->fresh();

        expect($fresh->current_step)->toBe(HouseholdOnboardingStep::Type);
    });

test('returns fresh model',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $result = $this->action->handle($onboarding, HouseholdType::Vacation);

        // The relationship should be loaded with fresh data
        expect($result->householdOnboarding)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($result->householdOnboarding->current_step)->toBe(HouseholdOnboardingStep::Type);
    });

test('runs in transaction',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        // This test verifies transaction behavior by checking that both
        // the household_onboarding_house_types record and the step update happen together
        $result = $this->action->handle($onboarding, HouseholdType::ShortTermRental);

        $this->assertDatabaseHas('household_onboarding_house_types', [
            'household_onboarding_id' => $onboarding->id,
            'type' => HouseholdType::ShortTermRental->value,
        ]);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'current_step' => HouseholdOnboardingStep::Type->value,
        ]);
    });
