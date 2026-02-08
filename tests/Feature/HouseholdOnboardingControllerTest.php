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

        // Verify redirect to Type step (Start->next())
        $response->assertRedirect(route('onboarding.household-type.create', [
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
