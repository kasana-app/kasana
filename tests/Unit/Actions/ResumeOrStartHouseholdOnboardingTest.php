<?php

declare(strict_types=1);

use App\Actions\ResumeOrStartHouseholdOnboarding;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(ResumeOrStartHouseholdOnboarding::class);
    }
);

test('resumes existing active onboarding', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $existingOnboarding */
    $existingOnboarding = HouseholdOnboarding::factory()
        ->for($user)
        ->active()
        ->onHomeStep()
        ->createQuietly();

    $result = $this->action->handle($user);

    expect($result->id)->toBe($existingOnboarding->id)
        ->and($result->current_step)->toBe(HouseholdOnboardingStep::Home)
        ->and($result->isActive())->toBeTrue();
});

test('starts new onboarding when none exists', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    $result = $this->action->handle($user);

    expect($result)->toBeInstanceOf(HouseholdOnboarding::class)
        ->and($result->user_id)->toBe($user->id)
        ->and($result->current_step)->toBe(HouseholdOnboardingStep::Start)
        ->and($result->isActive())->toBeTrue();
});

test('starts new onboarding when only completed ones exist', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $completedOnboarding */
    $completedOnboarding = HouseholdOnboarding::factory()
        ->for($user)
        ->completed()
        ->createQuietly();

    $result = $this->action->handle($user);

    expect($result->id)->not->toBe($completedOnboarding->id)
        ->and($result->user_id)->toBe($user->id)
        ->and($result->current_step)->toBe(HouseholdOnboardingStep::Start)
        ->and($result->isActive())->toBeTrue();
});

test('resumes latest active onboarding when multiple exist', function (): void {
    /** @var User $user */
    $user = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $older */
    $older = HouseholdOnboarding::factory()
        ->for($user)
        ->active()
        ->createQuietly(['created_at' => now()->subDays(2)]);

    /** @var HouseholdOnboarding $newer */
    $newer = HouseholdOnboarding::factory()
        ->for($user)
        ->active()
        ->onHomeStep()
        ->createQuietly(['created_at' => now()->subDay()]);

    $result = $this->action->handle($user);

    expect($result->id)->toBe($newer->id)
        ->and($result->current_step)->toBe(HouseholdOnboardingStep::Home);
});
