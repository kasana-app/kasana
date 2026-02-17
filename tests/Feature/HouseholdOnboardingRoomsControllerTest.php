<?php

declare(strict_types=1);

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

test('guest cannot access rooms page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->get(route('onboarding.rooms.create', ['householdOnboarding' => $onboarding]));

        $response->assertRedirect(route('login'));
    });

test('guest cannot submit rooms',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), []);

        $response->assertRedirect(route('login'));
    });

test('authenticated user can view rooms page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Rooms,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.rooms.create', ['householdOnboarding' => $onboarding]));

        $response->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('household-onboarding-rooms/create')
                ->has('householdOnboarding')
            );
    });

test('authenticated user can submit valid rooms',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => [
                ['category' => 4, 'name' => 'Living Room', 'quantity' => 1],
                ['category' => 1, 'name' => 'Kitchen', 'quantity' => 1],
            ],
        ]);

        $response->assertRedirect(route('dashboard'));
    });

test('rooms submission requires rooms array',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), []);

        $response->assertSessionHasErrors('rooms');
    });
