<?php

declare(strict_types=1);

use App\Data\OnboardingStepMetadata;
use App\Enums\HouseholdOnboardingStep;

test('returns metadata for Type step', function (): void {
    $metadata = HouseholdOnboardingStep::Type->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.household-type.create')
        ->and($metadata->component)->toBe('onboarding/household-type/create')
        ->and($metadata->title)->toBeString()
        ->and($metadata->description)->toBeString();
});

test('returns metadata for Home step', function (): void {
    $metadata = HouseholdOnboardingStep::Home->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.home-type.create')
        ->and($metadata->component)->toBe('onboarding/home-type/create')
        ->and($metadata->title)->toBeString()
        ->and($metadata->description)->toBeString();
});

test('Type step next is Home', function (): void {
    $next = HouseholdOnboardingStep::Type->next();

    expect($next)->toBe(HouseholdOnboardingStep::Home);
});

test('Home step next is null', function (): void {
    $next = HouseholdOnboardingStep::Home->next();

    expect($next)->toBeNull();
});

test('Type step previous is null', function (): void {
    $previous = HouseholdOnboardingStep::Type->previous();

    expect($previous)->toBeNull();
});

test('Home step previous is Type', function (): void {
    $previous = HouseholdOnboardingStep::Home->previous();

    expect($previous)->toBe(HouseholdOnboardingStep::Type);
});

test('Type step is first', function (): void {
    expect(HouseholdOnboardingStep::Type->isFirst())->toBeTrue()
        ->and(HouseholdOnboardingStep::Home->isFirst())->toBeFalse();
});

test('Home step is last', function (): void {
    expect(HouseholdOnboardingStep::Home->isLast())->toBeTrue()
        ->and(HouseholdOnboardingStep::Type->isLast())->toBeFalse();
});
