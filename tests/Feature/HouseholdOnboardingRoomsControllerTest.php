<?php

declare(strict_types=1);

use App\Enums\EmojiIcon;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\RoomCategory;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingRooms;
use App\Models\User;

test('rooms submission with navigate_back redirects to previous step',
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

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => [
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ],
            'navigate_back' => true,
        ]);

        $expectedUrl = HouseholdOnboardingStep::Rooms->previous()->url(['householdOnboarding' => $onboarding->id]);

        $response->assertRedirect($expectedUrl);
    });

test('create page passes all room categories with icons',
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

        $response->assertInertia(fn ($page) => $page
            ->has('roomCategories', count(RoomCategory::cases()))
            ->where('roomCategories.0.value', RoomCategory::Kitchen->value)
            ->where('roomCategories.0.name', 'Kitchen')
            ->where('roomCategories.0.icon', EmojiIcon::Kitchen->value)
        );
    });

test('rooms submission saves rooms and redirects to next step',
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

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => [
                ['category' => RoomCategory::LivingRoom->value, 'name' => 'Living Room', 'quantity' => 1],
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ],
        ]);

        $response->assertRedirect(route('onboarding.household-type.create', [
            'householdOnboarding' => $onboarding,
        ]));

        $this->assertDatabaseHas('household_onboarding_rooms', [
            'household_onboarding_id' => $onboarding->id,
        ]);
    });

test('rooms submission is idempotent',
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

        $rooms = [
            ['category' => RoomCategory::LivingRoom->value, 'name' => 'Living Room', 'quantity' => 1],
        ];

        $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => $rooms,
        ]);

        $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => $rooms,
        ]);

        $this->assertDatabaseCount('household_onboarding_rooms', 1);
    });

test('create page pre-fills saved rooms when going back',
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

        HouseholdOnboardingRooms::factory()->createQuietly([
            'household_onboarding_id' => $onboarding->id,
        ]);

        $this->actingAs($user);

        $response = $this->get(route('onboarding.rooms.create', ['householdOnboarding' => $onboarding]));

        $response->assertInertia(fn ($page) => $page
            ->has('savedRooms')
        );
    });

test('create page passes currentStep as 3',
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

        $response->assertInertia(fn ($page) => $page
            ->where('currentStep', HouseholdOnboardingStep::Rooms->stepNumber())
            ->where('totalSteps', HouseholdOnboardingStep::totalSteps())
        );
    });

test('create page passes backUrl pointing to home type step',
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

        $expectedBackUrl = HouseholdOnboardingStep::Rooms->previous()?->url(['householdOnboarding' => $onboarding]);

        $response->assertInertia(fn ($page) => $page
            ->where('backUrl', $expectedBackUrl)
        );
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

test('rooms submission updates onboarding step to rooms',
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

        $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), [
            'rooms' => [
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ],
        ]);

        $this->assertDatabaseHas('household_onboardings', [
            'id' => $onboarding->id,
            'current_step' => HouseholdOnboardingStep::Rooms->value,
        ]);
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
            'current_step' => HouseholdOnboardingStep::Rooms,
        ]);

        $this->actingAs($user);

        $response = $this->post(route('onboarding.rooms.store', ['householdOnboarding' => $onboarding]), []);

        $response->assertSessionHasErrors('rooms');
    });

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
