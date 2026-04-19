<?php

declare(strict_types=1);

use App\Data\OnboardingStepMetadata;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;

test('step is reachable from itself', function (): void {
    expect(HouseholdOnboardingStep::Name->isReachableFrom(HouseholdOnboardingStep::Name))->toBeTrue()
        ->and(HouseholdOnboardingStep::Home->isReachableFrom(HouseholdOnboardingStep::Home))->toBeTrue()
        ->and(HouseholdOnboardingStep::Type->isReachableFrom(HouseholdOnboardingStep::Type))->toBeTrue();
});

test('step is reachable from any earlier step', function (): void {
    expect(HouseholdOnboardingStep::Name->isReachableFrom(HouseholdOnboardingStep::Start))->toBeTrue()
        ->and(HouseholdOnboardingStep::Home->isReachableFrom(HouseholdOnboardingStep::Name))->toBeTrue()
        ->and(HouseholdOnboardingStep::Rooms->isReachableFrom(HouseholdOnboardingStep::Home))->toBeTrue()
        ->and(HouseholdOnboardingStep::Type->isReachableFrom(HouseholdOnboardingStep::Rooms))->toBeTrue();
});

test('earlier step is reachable from later step', function (): void {
    expect(HouseholdOnboardingStep::Name->isReachableFrom(HouseholdOnboardingStep::Type))->toBeTrue()
        ->and(HouseholdOnboardingStep::Home->isReachableFrom(HouseholdOnboardingStep::Rooms))->toBeTrue()
        ->and(HouseholdOnboardingStep::Start->isReachableFrom(HouseholdOnboardingStep::Type))->toBeTrue();
});

test('step two or more ahead is not reachable', function (): void {
    expect(HouseholdOnboardingStep::Home->isReachableFrom(HouseholdOnboardingStep::Start))->toBeFalse()
        ->and(HouseholdOnboardingStep::Rooms->isReachableFrom(HouseholdOnboardingStep::Name))->toBeFalse()
        ->and(HouseholdOnboardingStep::Type->isReachableFrom(HouseholdOnboardingStep::Home))->toBeFalse()
        ->and(HouseholdOnboardingStep::Type->isReachableFrom(HouseholdOnboardingStep::Start))->toBeFalse();
});

test('returns metadata for Start step', function (): void {
    $metadata = HouseholdOnboardingStep::Start->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.household.create')
        ->and($metadata->component)->toBe('household-onboarding/create')
        ->and($metadata->title)->toBe('What type of household is it?')
        ->and($metadata->description)->toBe('This helps AI understand your space better');
});

test('returns metadata for Name step', function (): void {
    $metadata = HouseholdOnboardingStep::Name->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.household-name.create')
        ->and($metadata->component)->toBe('onboarding/household-name/create')
        ->and($metadata->title)->toBe('What should we call your household?')
        ->and($metadata->description)->toBe('Give your household a memorable name');
});

test('returns metadata for Home step', function (): void {
    $metadata = HouseholdOnboardingStep::Home->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.home-type.create')
        ->and($metadata->component)->toBe('onboarding/home-type/create')
        ->and($metadata->title)->toBeString()
        ->and($metadata->description)->toBeString();
});

test('returns metadata for Type step', function (): void {
    $metadata = HouseholdOnboardingStep::Type->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.household-type.create')
        ->and($metadata->component)->toBe('onboarding/household-type/create')
        ->and($metadata->title)->toBeString()
        ->and($metadata->description)->toBeString();
});

test('Start step next is Name', function (): void {
    expect(HouseholdOnboardingStep::Start->next())
        ->toBe(HouseholdOnboardingStep::Name);
});

test('Name step next is Home', function (): void {
    expect(HouseholdOnboardingStep::Name->next())
        ->toBe(HouseholdOnboardingStep::Home);
});

test('Home step next is Rooms', function (): void {
    expect(HouseholdOnboardingStep::Home->next())
        ->toBe(HouseholdOnboardingStep::Rooms);
});

test('Rooms step next is Type', function (): void {
    expect(HouseholdOnboardingStep::Rooms->next())
        ->toBe(HouseholdOnboardingStep::Type);
});

test('Type step next is null', function (): void {
    expect(HouseholdOnboardingStep::Type->next())
        ->toBeNull();
});

test('Start step previous is null', function (): void {
    expect(HouseholdOnboardingStep::Start->previous())->toBeNull();
});

test('Name step previous is Start', function (): void {
    expect(HouseholdOnboardingStep::Name->previous())
        ->toBe(HouseholdOnboardingStep::Start);
});

test('Home step previous is Name', function (): void {
    expect(HouseholdOnboardingStep::Home->previous())
        ->toBe(HouseholdOnboardingStep::Name);
});

test('Rooms step previous is Home', function (): void {
    expect(HouseholdOnboardingStep::Rooms->previous())
        ->toBe(HouseholdOnboardingStep::Home);
});

test('Type step previous is Rooms', function (): void {
    expect(HouseholdOnboardingStep::Type->previous())
        ->toBe(HouseholdOnboardingStep::Rooms);
});

test('Start step is first', function (): void {
    expect(HouseholdOnboardingStep::Start->isFirst())->toBeTrue()
        ->and(HouseholdOnboardingStep::Name->isFirst())->toBeFalse()
        ->and(HouseholdOnboardingStep::Home->isFirst())->toBeFalse()
        ->and(HouseholdOnboardingStep::Rooms->isFirst())->toBeFalse()
        ->and(HouseholdOnboardingStep::Type->isFirst())->toBeFalse();
});

test('Type step is last', function (): void {
    expect(HouseholdOnboardingStep::Type->isLast())->toBeTrue()
        ->and(HouseholdOnboardingStep::Rooms->isLast())->toBeFalse()
        ->and(HouseholdOnboardingStep::Home->isLast())->toBeFalse()
        ->and(HouseholdOnboardingStep::Name->isLast())->toBeFalse()
        ->and(HouseholdOnboardingStep::Start->isLast())->toBeFalse();
});

test('returns route name for each step', function (): void {
    expect(HouseholdOnboardingStep::Start->routeName())->toBe('onboarding.household.create')
        ->and(HouseholdOnboardingStep::Name->routeName())->toBe('onboarding.household-name.create')
        ->and(HouseholdOnboardingStep::Home->routeName())->toBe('onboarding.home-type.create')
        ->and(HouseholdOnboardingStep::Rooms->routeName())->toBe('onboarding.rooms.create')
        ->and(HouseholdOnboardingStep::Type->routeName())->toBe('onboarding.household-type.create');
});

test('returns metadata for Rooms step', function (): void {
    $metadata = HouseholdOnboardingStep::Rooms->metadata();

    expect($metadata)->toBeInstanceOf(OnboardingStepMetadata::class)
        ->and($metadata->route)->toBe('onboarding.rooms.create')
        ->and($metadata->component)->toBe('onboarding/household-rooms/create')
        ->and($metadata->title)->toBe('How many rooms does your home have?')
        ->and($metadata->description)->toBeString();
});

test('generates url for step without parameters', function (): void {
    $startUrl = HouseholdOnboardingStep::Start->url();

    expect($startUrl)->toContain('onboarding/household');
});

test('generates url for step with parameters', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    $homeUrl = HouseholdOnboardingStep::Home->url(['householdOnboarding' => $onboarding->id]);
    $typeUrl = HouseholdOnboardingStep::Type->url(['householdOnboarding' => $onboarding->id]);

    expect($homeUrl)->toContain("onboarding/household/{$onboarding->id}/home-type")
        ->and($typeUrl)->toContain("onboarding/household/{$onboarding->id}/household-type");
});

test('all enum routes exist in application', function (): void {
    foreach (HouseholdOnboardingStep::cases() as $step) {
        expect(Illuminate\Support\Facades\Route::has($step->routeName()))->toBeTrue();
    }
});
