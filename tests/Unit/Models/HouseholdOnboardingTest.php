<?php

declare(strict_types=1);

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHomeType;
use App\Models\HouseholdOnboardingHouseType;
use App\Models\HouseholdOnboardingName;
use App\Models\User;
use Carbon\CarbonImmutable;

test('casts current step to enum', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly([
        'current_step' => 'type',
    ]);

    expect($onboarding->current_step)
        ->toBeInstanceOf(HouseholdOnboardingStep::class)
        ->and($onboarding->current_step)->toBe(HouseholdOnboardingStep::Type);
});

test('casts timestamps to immutable datetime', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    expect($onboarding->created_at)->toBeInstanceOf(CarbonImmutable::class)
        ->and($onboarding->updated_at)->toBeInstanceOf(CarbonImmutable::class);
});

test('is active when completed_at is null', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->createQuietly();

    expect($onboarding->isActive())->toBeTrue()
        ->and($onboarding->isComplete())->toBeFalse();
});

test('is complete when completed_at is set', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->completed()
        ->createQuietly();

    expect($onboarding->isComplete())->toBeTrue()
        ->and($onboarding->isActive())->toBeFalse();
});

test('marks as complete', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->active()
        ->createQuietly();

    expect($onboarding->completed_at)->toBeNull();

    $onboarding->markComplete();
    $onboarding->refresh();

    expect($onboarding->completed_at)
        ->toBeInstanceOf(CarbonImmutable::class)
        ->and($onboarding->isComplete())->toBeTrue();
});

test('has user relationship', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->for($user)
        ->createQuietly();

    expect($onboarding->user)->toBeInstanceOf(User::class)
        ->and($onboarding->user->id)->toBe($user->id);
});

test('has house type relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    /** @var HouseholdOnboardingHouseType $houseType */
    $houseType = HouseholdOnboardingHouseType::factory()
        ->for($onboarding)
        ->createQuietly();

    $onboarding->refresh();

    expect($onboarding->houseType)->toBeInstanceOf(HouseholdOnboardingHouseType::class)
        ->and($onboarding->houseType->id)->toBe($houseType->id);
});

test('has home type relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    /** @var HouseholdOnboardingHomeType $homeType */
    $homeType = HouseholdOnboardingHomeType::factory()
        ->for($onboarding)
        ->createQuietly();

    $onboarding->refresh();

    expect($onboarding->homeType)->toBeInstanceOf(HouseholdOnboardingHomeType::class)
        ->and($onboarding->homeType->id)->toBe($homeType->id);
});

test('has name relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()->createQuietly();

    /** @var HouseholdOnboardingName $name */
    $name = HouseholdOnboardingName::factory()
        ->for($onboarding)
        ->createQuietly();

    $onboarding->refresh();

    expect($onboarding->name)->toBeInstanceOf(HouseholdOnboardingName::class)
        ->and($onboarding->name->id)->toBe($name->id)
        ->and($onboarding->name->name)->toBeString();
});

test('allows multiple active onboardings per user', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $onboarding1 */
    $onboarding1 = HouseholdOnboarding::factory()
        ->for($user)
        ->createQuietly();

    /** @var HouseholdOnboarding $onboarding2 */
    $onboarding2 = HouseholdOnboarding::factory()
        ->for($user)
        ->createQuietly();

    expect($onboarding1->user_id)->toBe($user->id)
        ->and($onboarding2->user_id)->toBe($user->id)
        ->and($onboarding1->isActive())->toBeTrue()
        ->and($onboarding2->isActive())->toBeTrue();
});

test('to array has all fields in correct order', function (): void {
    /** @var HouseholdOnboarding $householdOnboarding */
    $householdOnboarding = HouseholdOnboarding::factory()
        ->createQuietly()
        ->refresh();

    expect(array_keys($householdOnboarding->toArray()))
        ->toBe([
            'id',
            'created_at',
            'updated_at',
            'user_id',
            'current_step',
            'completed_at',
        ]);
});
