<?php

declare(strict_types=1);

use App\Actions\SaveHouseholdOnboardingRooms;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\RoomCategory;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingRooms;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(SaveHouseholdOnboardingRooms::class);
    });

test('creates rooms record',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $rooms = [
            ['category' => RoomCategory::LivingRoom->value, 'name' => 'Living Room', 'quantity' => 1],
            ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ['category' => RoomCategory::Bedroom->value, 'name' => 'Bedroom', 'quantity' => 2],
        ];

        $result = $this->action->handle($onboarding, $rooms);

        expect($result)->toBeInstanceOf(HouseholdOnboardingRooms::class)
            ->and($result->exists)->toBeTrue()
            ->and($result->household_onboarding_id)->toBe($onboarding->id)
            ->and($result->rooms)->toHaveCount(3);
    });

test('updates existing rooms record',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $initialRooms = [
            ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
        ];

        $updatedRooms = [
            ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ['category' => RoomCategory::Bedroom->value, 'name' => 'Bedroom', 'quantity' => 3],
        ];

        $first = $this->action->handle($onboarding, $initialRooms);
        $second = $this->action->handle($onboarding, $updatedRooms);

        expect($first->id)->toBe($second->id)
            ->and($second->rooms)->toHaveCount(2);

        $count = HouseholdOnboardingRooms::query()
            ->where('household_onboarding_id', $onboarding->id)
            ->count();

        expect($count)->toBe(1);
    });

test('updates onboarding step to Rooms',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $rooms = [
            ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
        ];

        $this->action->handle($onboarding, $rooms);

        /** @var HouseholdOnboarding $fresh */
        $fresh = $onboarding->fresh();

        expect($fresh->current_step)->toBe(HouseholdOnboardingStep::Rooms);
    });

test('returns fresh model',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $rooms = [
            ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
        ];

        $result = $this->action->handle($onboarding, $rooms);

        expect($result->householdOnboarding)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($result->householdOnboarding->current_step)->toBe(HouseholdOnboardingStep::Rooms);
    });

test('runs in transaction',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $rooms = [
            ['category' => RoomCategory::Bathroom->value, 'name' => 'Bathroom', 'quantity' => 2],
        ];

        $this->action->handle($onboarding, $rooms);

        $this->assertDatabaseHas('household_onboarding_rooms', [
            'household_onboarding_id' => $onboarding->id,
        ]);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'current_step' => HouseholdOnboardingStep::Rooms->value,
        ]);
    });
