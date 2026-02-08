<?php

declare(strict_types=1);

use App\Enums\HomeType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHomeType;
use Carbon\CarbonImmutable;

test('casts type to enum', function (): void {
    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()->createQuietly([
        'type' => HomeType::House->value,
    ]);

    expect($homeType->type)
        ->toBeInstanceOf(HomeType::class)
        ->and($homeType->type)->toBe(HomeType::House);
});

test('casts metadata to array', function (): void {
    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()
        ->withMetadata(['notes' => 'Test notes', 'custom_field' => 'value'])
        ->createQuietly();

    expect($homeType->metadata)
        ->toBeArray()
        ->and($homeType->metadata['notes'])->toBe('Test notes')
        ->and($homeType->metadata['custom_field'])->toBe('value');
});

test('casts timestamps to immutable datetime', function (): void {
    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()->createQuietly();

    expect($homeType->created_at)->toBeInstanceOf(CarbonImmutable::class)
        ->and($homeType->updated_at)->toBeInstanceOf(CarbonImmutable::class);
});

test('has household onboarding relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()
        ->for($onboarding)
        ->createQuietly();

    expect($homeType->householdOnboarding)->toBeInstanceOf(HouseholdOnboarding::class)
        ->and($homeType->householdOnboarding->id)->toBe($onboarding->id);
});

test('factory creates with random home type', function (): void {
    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()->createQuietly();

    expect($homeType->type)->toBeInstanceOf(HomeType::class);
});

test('factory house state works', function (): void {
    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()
        ->house()
        ->createQuietly();

    expect($homeType->type)->toBe(HomeType::House);
});

test('factory apartment state works', function (): void {
    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()
        ->apartment()
        ->createQuietly();

    expect($homeType->type)->toBe(HomeType::Apartment);
});

test('to array has all fields in correct order', function (): void {
    /** @var HouseholdOnboardingHomeType $householdOnboardingHomeType */
    $householdOnboardingHomeType = HouseholdOnboardingHomeType::factory()->createQuietly()->refresh();

    expect(array_keys($householdOnboardingHomeType->toArray()))
        ->toBe([
            'id',
            'created_at',
            'updated_at',
            'household_onboarding_id',
            'type',
            'metadata',
        ]);
});
