<?php

declare(strict_types=1);

use App\Enums\RoomCategory;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingRooms;
use Carbon\CarbonImmutable;

test('creates model with rooms array',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()->createQuietly();

        expect($rooms->rooms)->toBeArray()
            ->and($rooms->id)->toBeString()
            ->and($rooms->created_at)->toBeInstanceOf(CarbonImmutable::class);
    });

test('casts rooms to array',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()->createQuietly([
            'rooms' => [
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
                ['category' => RoomCategory::Bedroom->value, 'name' => 'Bedroom', 'quantity' => 2],
            ],
        ]);

        expect($rooms->rooms)->toBeArray()
            ->and($rooms->rooms[0]['category'])->toBe(RoomCategory::Kitchen->value)
            ->and($rooms->rooms[0]['name'])->toBe('Kitchen')
            ->and($rooms->rooms[0]['quantity'])->toBe(1)
            ->and($rooms->rooms[1]['quantity'])->toBe(2);
    });

test('casts timestamps to immutable datetime',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()->createQuietly();

        expect($rooms->created_at)->toBeInstanceOf(CarbonImmutable::class)
            ->and($rooms->updated_at)->toBeInstanceOf(CarbonImmutable::class);
    });

test('belongs to household onboarding',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()
            ->for($onboarding)
            ->createQuietly();

        expect($rooms->householdOnboarding)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($rooms->householdOnboarding->id)->toBe($onboarding->id);
    });

test('household onboarding has rooms relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()
            ->for($onboarding)
            ->createQuietly();

        $onboarding->refresh();

        expect($onboarding->rooms)->toBeInstanceOf(HouseholdOnboardingRooms::class)
            ->and($onboarding->rooms->id)->toBe($rooms->id);
    });

test('uses uuid for primary key',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()->createQuietly();

        expect($rooms->id)->toBeString()->toBeUuid();
    });

test('factory minimal state creates single room',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()->minimal()->createQuietly();

        expect($rooms->rooms)->toHaveCount(1)
            ->and($rooms->rooms[0]['category'])->toBe(RoomCategory::Kitchen->value);
    });

test('factory large state creates many rooms',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $rooms */
        $rooms = HouseholdOnboardingRooms::factory()->large()->createQuietly();

        expect($rooms->rooms)->toHaveCount(6);
    });

test('to array has all fields in correct order',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingRooms $householdOnboardingRooms */
        $householdOnboardingRooms = HouseholdOnboardingRooms::factory()->createQuietly()->refresh();

        expect(array_keys($householdOnboardingRooms->toArray()))
            ->toBe([
                'id',
                'created_at',
                'updated_at',
                'household_onboarding_id',
                'rooms',
            ]);
    });
