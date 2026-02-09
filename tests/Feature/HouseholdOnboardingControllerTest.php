<?php

declare(strict_types=1);

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

test('creates household onboarding and redirects to first step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->actingAs($user);

        $response = $this->post(route('onboarding.household.store'));

        $response->assertRedirect();

        // Verify onboarding was created at Start step
        /** @var HouseholdOnboarding|null $onboarding */
        $onboarding = HouseholdOnboarding::query()
            ->where('user_id', $user->id)
            ->first();

        expect($onboarding)->not->toBeNull()
            ->and($onboarding->current_step)->toBe(HouseholdOnboardingStep::Start)
            ->and($onboarding->completed_at)->toBeNull();

        // Start -> Home (next step)
        $response->assertRedirect(route('onboarding.home-type.create', [
            'householdOnboarding' => $onboarding->id,
        ]));
    });

test('guest cannot create household onboarding',
    /**
     * @throws Throwable
     */
    function (): void {
        $response = $this->post(route('onboarding.household.store'));

        $response->assertRedirect(route('login'));
    });

test('create method creates onboarding and redirects to first step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->actingAs($user);

        $response = $this->get(route('onboarding.household.create'));

        $response->assertRedirect();

        // Verify onboarding was created at Start step
        /** @var HouseholdOnboarding|null $onboarding */
        $onboarding = HouseholdOnboarding::query()
            ->where('user_id', $user->id)
            ->first();

        expect($onboarding)->not->toBeNull()
            ->and($onboarding->current_step)->toBe(HouseholdOnboardingStep::Start)
            ->and($onboarding->completed_at)->toBeNull();

        // Start -> Home (next step)
        $response->assertRedirect(route('onboarding.home-type.create', [
            'householdOnboarding' => $onboarding->id,
        ]));
    });

test('guest cannot access create method',
    /**
     * @throws Throwable
     */
    function (): void {
        $response = $this->get(route('onboarding.household.create'));

        $response->assertRedirect(route('login'));
    });
