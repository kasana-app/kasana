<?php

declare(strict_types=1);

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingName;
use App\Models\User;

test('authenticated user can view household name page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.household-name.create', ['householdOnboarding' => $onboarding]));

        $response->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('onboarding/household-name/create')
                ->has('householdOnboarding')
                ->where('currentStep', 2)
            );
    });

test('backUrl points to previous step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.household-name.create', ['householdOnboarding' => $onboarding]));

        $expectedBackUrl = HouseholdOnboardingStep::Name->previous()?->url(['householdOnboarding' => $onboarding]);

        $response->assertInertia(fn ($page) => $page
            ->where('backUrl', $expectedBackUrl)
        );
    });

test('pre-fills name if already exists',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        /** @var HouseholdOnboardingName $existingName */
        $existingName = HouseholdOnboardingName::factory()->createQuietly([
            'household_onboarding_id' => $onboarding->id,
            'name' => 'The Smith Family',
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.household-name.create', ['householdOnboarding' => $onboarding]));

        $response->assertInertia(fn ($page) => $page
            ->where('name', 'The Smith Family')
        );
    });

test('user can submit household name',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'The Smith Family',
        ]);

        $response->assertRedirect();

        $this->assertDatabaseHas('household_onboarding_names', [
            'household_onboarding_id' => $onboarding->id,
            'name' => 'The Smith Family',
        ]);
    });

test('household name submission updates onboarding step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Start,
        ]);

        $this->actingAs($user);

        $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'Johnson House',
        ]);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name->value,
        ]);
    });

test('household name submission redirects to home type page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'Our Home',
        ]);

        $response->assertRedirect(route('onboarding.household-type.create', [
            'householdOnboarding' => $onboarding,
        ]));
    });

test('household name submission requires name field',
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

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), []);

        $response->assertSessionHasErrors('name');
    });

test('household name must be a string',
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

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 12345,
        ]);

        $response->assertSessionHasErrors('name');
    });

test('household name cannot exceed 255 characters',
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

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => str_repeat('a', 256),
        ]);

        $response->assertSessionHasErrors('name');
    });

test('updates existing household name if submitted again',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        /** @var HouseholdOnboardingName $existingName */
        $existingName = HouseholdOnboardingName::factory()->createQuietly([
            'household_onboarding_id' => $onboarding->id,
            'name' => 'Old Name',
        ]);

        $this->actingAs($user);

        $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'New Name',
        ]);

        $this->assertDatabaseHas('household_onboarding_names', [
            'id' => $existingName->id,
            'household_onboarding_id' => $onboarding->id,
            'name' => 'New Name',
        ]);

        expect(HouseholdOnboardingName::query()
            ->where('household_onboarding_id', $onboarding->id)
            ->count())
            ->toBe(1);
    });

test('guest cannot access household name page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->get(route('onboarding.household-name.create', ['householdOnboarding' => $onboarding]));

        $response->assertRedirect(route('login'));
    });

test('guest cannot submit household name',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'Test House',
        ]);

        $response->assertRedirect(route('login'));
    });
