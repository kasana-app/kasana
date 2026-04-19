<?php

declare(strict_types=1);

use App\Enums\HomeType;
use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

test('home type submission with navigate_back redirects to previous step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::House->value,
            'navigate_back' => true,
        ]);

        $expectedUrl = HouseholdOnboardingStep::Home->previous()->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('authenticated user can view home type page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.home-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('household-onboarding-home-type/create')
                ->has('householdOnboarding')
                ->has('homeTypes')
                ->has('homeTypes.0.icon')
                ->where('currentStep', HouseholdOnboardingStep::Home->stepNumber())
                ->where('totalSteps', HouseholdOnboardingStep::totalSteps())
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
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.home-type.create', ['householdOnboarding' => $onboarding]));

        $expectedBackUrl = HouseholdOnboardingStep::Home->previous()?->url(['householdOnboarding' => $onboarding]);

        $response->assertInertia(fn ($page) => $page
            ->where('backUrl', $expectedBackUrl)
        );
    });

test('home type page passes all home types with icons',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.home-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertInertia(fn ($page) => $page
            ->has('homeTypes', count(HomeType::cases()))
            ->where('homeTypes.0.value', HomeType::Apartment->value)
            ->where('homeTypes.0.name', 'Apartment')
            ->where('homeTypes.0.label', 'Apartment')
            ->where('homeTypes.0.icon', 'apartment')
        );
    });

test('user can submit home type',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::House->value,
        ]);

        $response->assertRedirect();

        $this->assertDatabaseHas('household_onboarding_home_types', [
            'household_onboarding_id' => $onboarding->id,
            'type' => HomeType::House->value,
        ]);
    });

test('home type submission updates onboarding step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Type,
        ]);

        $this->actingAs($user);

        $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::Apartment->value,
        ]);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home->value,
        ]);
    });

test('home type submission with metadata stores metadata',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::Townhouse->value,
            'metadata' => ['floors' => 3],
        ]);

        $this->assertDatabaseHas('household_onboarding_home_types', [
            'household_onboarding_id' => $onboarding->id,
            'type' => HomeType::Townhouse->value,
            'metadata' => json_encode(['floors' => 3]),
        ]);
    });

test('home type submission requires type field',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), []);

        $response->assertSessionHasErrors('type');
    });

test('home type submission validates enum value',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => 999,
        ]);

        $response->assertSessionHasErrors('type');
    });

test('guest cannot access home type page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->get(route('onboarding.home-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertRedirect(route('login'));
    });

test('guest cannot submit home type',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::House->value,
        ]);

        $response->assertRedirect(route('login'));
    });

test('home type submission redirects to dashboard when onboarding complete',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::House->value,
        ]);

        $response->assertRedirect(route('onboarding.rooms.create', [
            'householdOnboarding' => $onboarding,
        ]));
    });
