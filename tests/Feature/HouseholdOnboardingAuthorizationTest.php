<?php

declare(strict_types=1);

use App\Enums\HomeType;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Enums\RoomCategory;
use App\Models\HouseholdOnboarding;
use App\Models\User;

test('user cannot skip ahead from start to home type create',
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

        $response = $this->get(route('onboarding.home-type.create', ['householdOnboarding' => $onboarding]));

        $expectedUrl = HouseholdOnboardingStep::Start->next()?->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('user cannot skip ahead from start to home type store',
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

        $response = $this->post(route('onboarding.home-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HomeType::House->value,
        ]);

        $expectedUrl = HouseholdOnboardingStep::Start->next()?->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('user cannot skip ahead from home to household type create',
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

        $response = $this->get(route('onboarding.household-type.create', ['householdOnboarding' => $onboarding]));

        $expectedUrl = HouseholdOnboardingStep::Home->next()?->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('user cannot skip ahead from home to household type store',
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

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Family->value,
        ]);

        $expectedUrl = HouseholdOnboardingStep::Home->next()?->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('completed onboarding cannot submit name step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->completed()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Type,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'Whatever',
        ]);

        $response->assertRedirect(route('dashboard'));
    });

test('user cannot view another users onboarding name page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $owner */
        $owner = User::factory()->createQuietly();

        /** @var User $other */
        $other = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $owner->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        $this->actingAs($other);

        $response = $this->get(route('onboarding.household-name.create', ['householdOnboarding' => $onboarding]));

        $response->assertForbidden();
    });

test('user cannot submit to another users onboarding name step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $owner */
        $owner = User::factory()->createQuietly();

        /** @var User $other */
        $other = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $owner->id,
            'current_step' => HouseholdOnboardingStep::Name,
        ]);

        $this->actingAs($other);

        $response = $this->post(route('onboarding.household-name.store', ['householdOnboarding' => $onboarding]), [
            'name' => 'Hijacked',
        ]);

        $response->assertForbidden();
    });

test('user cannot view another users home type page',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $owner */
        $owner = User::factory()->createQuietly();

        /** @var User $other */
        $other = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $owner->id,
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

        $this->actingAs($other);

        $response = $this->get(route('onboarding.home-type.create', ['householdOnboarding' => $onboarding]));

        $response->assertForbidden();
    });

test('user cannot submit to another users rooms step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $owner */
        $owner = User::factory()->createQuietly();

        /** @var User $other */
        $other = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $owner->id,
            'current_step' => HouseholdOnboardingStep::Rooms,
        ]);

        $this->actingAs($other);

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => [
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ],
        ]);

        $response->assertForbidden();
    });

test('user cannot submit to another users household type step',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $owner */
        $owner = User::factory()->createQuietly();

        /** @var User $other */
        $other = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly([
            'user_id' => $owner->id,
            'current_step' => HouseholdOnboardingStep::Type,
        ]);

        $this->actingAs($other);

        $response = $this->post(route('onboarding.household-type.store', ['householdOnboarding' => $onboarding]), [
            'type' => HouseholdType::Family->value,
        ]);

        $response->assertForbidden();
    });

test('user cannot skip ahead from name to rooms',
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

        $response = $this->get(route('onboarding.rooms.create', ['householdOnboarding' => $onboarding]));

        $expectedUrl = HouseholdOnboardingStep::Name->next()?->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('user cannot skip ahead from start to rooms',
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

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => [
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ],
        ]);

        $expectedUrl = HouseholdOnboardingStep::Start->next()?->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('completed onboarding redirects to dashboard instead of allowing step access',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->completed()->createQuietly([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Type,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.household-name.create', ['householdOnboarding' => $onboarding]));

        $response->assertRedirect(route('dashboard'));
    });

test('submitting final step marks onboarding complete',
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
            'type' => HouseholdType::Family->value,
        ]);

        expect($onboarding->fresh()->completed_at)->not->toBeNull();
    });

test('submitting final step with navigate_back does not mark complete',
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
            'type' => HouseholdType::Family->value,
            'navigate_back' => true,
        ]);

        expect($onboarding->fresh()->completed_at)->toBeNull();
    });
