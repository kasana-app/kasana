<?php

declare(strict_types=1);

use App\Actions\StartHouseholdOnboarding;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(StartHouseholdOnboarding::class);
    }
);

test('creates new onboarding for user', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    $onboarding = $this->action->handle($user);

    expect($onboarding)->toBeInstanceOf(HouseholdOnboarding::class)
        ->and($onboarding->user_id)->toBe($user->id)
        ->and($onboarding->current_step)->toBe(HouseholdOnboardingStep::Start)
        ->and($onboarding->completed_at)->toBeNull()
        ->and($onboarding->isActive())->toBeTrue();
});

test('always creates new onboarding even if active one exists', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $existingOnboarding */
    $existingOnboarding = HouseholdOnboarding::factory()
        ->for($user)
        ->active()
        ->createQuietly();

    $newOnboarding = $this->action->handle($user);

    expect($newOnboarding->id)->not->toBe($existingOnboarding->id)
        ->and($newOnboarding->user_id)->toBe($user->id)
        ->and($newOnboarding->isActive())->toBeTrue();

    // Both onboardings should exist and be active
    expect(HouseholdOnboarding::query()->where('user_id', $user->id)->count())->toBe(2)
        ->and(HouseholdOnboarding::query()->where('user_id', $user->id)->whereNull('completed_at')->count())->toBe(2);
});

test('starts onboarding at Start step', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    $onboarding = $this->action->handle($user);

    expect($onboarding->current_step)->toBe(HouseholdOnboardingStep::Start)
        ->and($onboarding->current_step->isFirst())->toBeTrue();
});
