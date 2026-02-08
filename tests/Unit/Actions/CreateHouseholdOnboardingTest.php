<?php

declare(strict_types=1);

use App\Actions\CreateHouseholdOnboarding;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(CreateHouseholdOnboarding::class);
    });

test('creates onboarding with Start step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $onboarding = $this->action->handle($user);

        expect($onboarding)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($onboarding->current_step)->toBe(HouseholdOnboardingStep::Start);
    });

test('associates with authenticated user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $onboarding = $this->action->handle($user);

        expect($onboarding->user_id)->toBe($user->id)
            ->and($onboarding->user)->toBeInstanceOf(User::class);
    });

test('returns HouseholdOnboarding model',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $result = $this->action->handle($user);

        expect($result)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($result->exists)->toBeTrue();
    });

test('sets completed_at to null',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $onboarding = $this->action->handle($user);

        expect($onboarding->completed_at)->toBeNull();
    });

test('creates database record',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $onboarding = $this->action->handle($user);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Start->value,
            'completed_at' => null,
        ]);
    });
