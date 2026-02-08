<?php

declare(strict_types=1);

use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHouseType;
use Carbon\CarbonImmutable;

test('casts type to enum', function (): void {
    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()->createQuietly([
        'type' => HouseholdType::Family->value,
    ]);

    expect($houseType->type)
        ->toBeInstanceOf(HouseholdType::class)
        ->and($houseType->type)->toBe(HouseholdType::Family);
});

test('casts metadata to array', function (): void {
    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()
        ->withMetadata(['notes' => 'Test notes', 'custom_field' => 'value'])
        ->createQuietly();

    expect($houseType->metadata)
        ->toBeArray()
        ->and($houseType->metadata['notes'])->toBe('Test notes')
        ->and($houseType->metadata['custom_field'])->toBe('value');
});

test('casts timestamps to immutable datetime', function (): void {
    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()->createQuietly();

    expect($houseType->created_at)->toBeInstanceOf(CarbonImmutable::class)
        ->and($houseType->updated_at)->toBeInstanceOf(CarbonImmutable::class);
});

test('has household onboarding relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()
        ->for($onboarding)
        ->createQuietly();

    expect($houseType->householdOnboarding)->toBeInstanceOf(HouseholdOnboarding::class)
        ->and($houseType->householdOnboarding->id)->toBe($onboarding->id);
});

test('factory creates with random household type', function (): void {
    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()->createQuietly();

    expect($houseType->type)->toBeInstanceOf(HouseholdType::class);
});

test('factory solo state works', function (): void {
    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()
        ->solo()
        ->createQuietly();

    expect($houseType->type)->toBe(HouseholdType::Solo);
});

test('factory family state works', function (): void {
    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()
        ->family()
        ->createQuietly();

    expect($houseType->type)->toBe(HouseholdType::Family);
});

test('to array has all fields in correct order', function (): void {
    /** @var HouseholdOnboardingHouseType $householdOnboardingHouseType */
    $householdOnboardingHouseType = HouseholdOnboardingHouseType::factory()->createQuietly()->refresh();

    expect(array_keys($householdOnboardingHouseType->toArray()))
        ->toBe([
            'id',
            'created_at',
            'updated_at',
            'household_onboarding_id',
            'type',
            'metadata',
        ]);
});
