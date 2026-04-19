<?php

declare(strict_types=1);

use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\User;

test('household type submission with navigate_back redirects to previous step',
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

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Family->value,
            'navigate_back' => true,
        ]);

        $expectedUrl = HouseholdOnboardingStep::Type->previous()->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('authenticated user can view household type page',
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

        $response = $this->get(route('onboarding.household-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('household-onboarding-household-type/create')
                ->has('householdOnboarding')
                ->has('householdTypes')
                ->has('householdTypes.0.icon')
                ->where('currentStep', HouseholdOnboardingStep::Type->stepNumber())
                ->where('totalSteps', HouseholdOnboardingStep::totalSteps())
            );
    });

test('household type page passes all household types with icons',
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

        $response = $this->get(route('onboarding.household-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertInertia(fn ($page) => $page
            ->has('householdTypes', count(HouseholdType::cases()))
            ->where('householdTypes.0.value', HouseholdType::Solo->value)
            ->where('householdTypes.0.name', 'Solo')
            ->where('householdTypes.0.label', 'Solo')
            ->where('householdTypes.0.icon', 'solo')
        );
    });

test('user can submit household type',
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

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Family->value,
        ]);

        $response->assertRedirect(route('dashboard'));

        $this->assertDatabaseHas('household_onboarding_house_types', [
            'household_onboarding_id' => $onboarding->id,
            'type' => HouseholdType::Family->value,
        ]);
    });

test('household type submission advances to home type step',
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

        $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Solo->value,
        ]);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Type->value,
        ]);
    });

test('household type submission with metadata stores metadata',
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

        $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Couple->value,
            'metadata' => ['note' => 'test metadata'],
        ]);

        $this->assertDatabaseHas('household_onboarding_house_types', [
            'household_onboarding_id' => $onboarding->id,
            'type' => HouseholdType::Couple->value,
            'metadata' => json_encode(['note' => 'test metadata']),
        ]);
    });

test('household type submission requires type field',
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

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), []);

        $response->assertSessionHasErrors('type');
    });

test('household type submission validates enum value',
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

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => 999,
        ]);

        $response->assertSessionHasErrors('type');
    });

test('guest cannot access household type page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->get(route('onboarding.household-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertRedirect(route('login'));
    });

test('guest cannot submit household type',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Family->value,
        ]);

        $response->assertRedirect(route('login'));
    });

test('back url points to previous step',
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

        $response = $this->get(route('onboarding.household-type.create', ['householdOnboarding' => $onboarding]));

        $expectedBackUrl = HouseholdOnboardingStep::Type->previous()?->url(['householdOnboarding' => $onboarding]);

        $response->assertInertia(fn ($page) => $page
            ->where('backUrl', $expectedBackUrl)
        );
    });
