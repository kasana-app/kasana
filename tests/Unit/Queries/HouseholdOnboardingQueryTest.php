<?php

declare(strict_types=1);

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;
use App\Queries\HouseholdOnboardingQuery;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->query = resolve(HouseholdOnboardingQuery::class);

        $this->user = User::factory()->createQuietly();
    }
);

test('filters by user', function (): void {
    /** @var HouseholdOnboarding $onboarding1 */
    $onboarding1 = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly();

    /** @var User $otherUser */
    $otherUser = User::factory()->createQuietly();

    /** @var HouseholdOnboarding $onboarding2 */
    $onboarding2 = HouseholdOnboarding::factory()
        ->for($otherUser)
        ->createQuietly();

    $results = ($this->query)()
        ->forUser($this->user)
        ->get();

    expect($results)->toHaveCount(1)
        ->and($results->first()->id)->toBe($onboarding1->id);
});

test('filters active onboardings', function (): void {
    /** @var HouseholdOnboarding $active */
    $active = HouseholdOnboarding::factory()
        ->for($this->user)
        ->active()
        ->createQuietly();

    /** @var HouseholdOnboarding $completed */
    $completed = HouseholdOnboarding::factory()
        ->for($this->user)
        ->completed()
        ->createQuietly();

    $results = ($this->query)()
        ->forUser($this->user)
        ->active()
        ->get();

    expect($results)->toHaveCount(1)
        ->and($results->first()->id)->toBe($active->id);
});

test('filters completed onboardings', function (): void {
    /** @var HouseholdOnboarding $active */
    $active = HouseholdOnboarding::factory()
        ->for($this->user)
        ->active()
        ->createQuietly();

    /** @var HouseholdOnboarding $completed */
    $completed = HouseholdOnboarding::factory()
        ->for($this->user)
        ->completed()
        ->createQuietly();

    $results = ($this->query)()
        ->forUser($this->user)
        ->completed()
        ->get();

    expect($results)->toHaveCount(1)
        ->and($results->first()->id)->toBe($completed->id);
});

test('filters by step', function (): void {
    /** @var HouseholdOnboarding $typeStep */
    $typeStep = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly([
            'current_step' => HouseholdOnboardingStep::Type,
        ]);

    /** @var HouseholdOnboarding $homeStep */
    $homeStep = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly([
            'current_step' => HouseholdOnboardingStep::Home,
        ]);

    $results = ($this->query)()
        ->forUser($this->user)
        ->onStep(HouseholdOnboardingStep::Type)
        ->get();

    expect($results)->toHaveCount(1)
        ->and($results->first()->id)->toBe($typeStep->id);
});

test('orders by latest', function (): void {
    /** @var HouseholdOnboarding $older */
    $older = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly(['created_at' => now()->subDays(2)]);

    /** @var HouseholdOnboarding $newer */
    $newer = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly(['created_at' => now()->subDay()]);

    $results = ($this->query)()
        ->forUser($this->user)
        ->latest()
        ->get();

    expect($results->first()->id)->toBe($newer->id)
        ->and($results->last()->id)->toBe($older->id);
});

test('orders by oldest', function (): void {
    /** @var HouseholdOnboarding $older */
    $older = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly(['created_at' => now()->subDays(2)]);

    /** @var HouseholdOnboarding $newer */
    $newer = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly(['created_at' => now()->subDay()]);

    $results = ($this->query)()
        ->forUser($this->user)
        ->oldest()
        ->get();

    expect($results->first()->id)->toBe($older->id)
        ->and($results->last()->id)->toBe($newer->id);
});

test('counts onboardings', function (): void {
    HouseholdOnboarding::factory()
        ->count(3)
        ->for($this->user)
        ->createQuietly();

    $count = ($this->query)()
        ->forUser($this->user)
        ->count();

    expect($count)->toBe(3);
});

test('checks if onboarding exists', function (): void {
    HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly();

    $exists = ($this->query)()
        ->forUser($this->user)
        ->exists();

    expect($exists)->toBeTrue();
});

test('returns null when no onboarding found', function (): void {
    $result = ($this->query)()
        ->forUser($this->user)
        ->first();

    expect($result)->toBeNull();
});

test('chains multiple filters', function (): void {
    /** @var HouseholdOnboarding $target */
    $target = HouseholdOnboarding::factory()
        ->for($this->user)
        ->active()
        ->onTypeStep()
        ->createQuietly();

    // Create noise
    HouseholdOnboarding::factory()
        ->for($this->user)
        ->completed()
        ->createQuietly();

    HouseholdOnboarding::factory()
        ->for($this->user)
        ->active()
        ->onHomeStep()
        ->createQuietly();

    $result = ($this->query)()
        ->forUser($this->user)
        ->active()
        ->onStep(HouseholdOnboardingStep::Type)
        ->first();

    expect($result)->not->toBeNull()
        ->and($result->id)->toBe($target->id);
});

test('eager loads user relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly();

    $result = ($this->query)()
        ->forUser($this->user)
        ->withUser()
        ->first();

    expect($result)->not->toBeNull()
        ->and($result->relationLoaded('user'))->toBeTrue()
        ->and($result->user->id)->toBe($this->user->id);
});

test('eager loads house type relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly();

    $result = ($this->query)()
        ->forUser($this->user)
        ->withHouseType()
        ->first();

    expect($result)->not->toBeNull()
        ->and($result->relationLoaded('houseType'))->toBeTrue();
});

test('eager loads home type relationship', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly();

    $result = ($this->query)()
        ->forUser($this->user)
        ->withHomeType()
        ->first();

    expect($result)->not->toBeNull()
        ->and($result->relationLoaded('homeType'))->toBeTrue();
});

test('eager loads all relationships', function (): void {
    /** @var HouseholdOnboarding $onboarding */
    $onboarding = HouseholdOnboarding::factory()
        ->for($this->user)
        ->createQuietly();

    $result = ($this->query)()
        ->forUser($this->user)
        ->withAllRelationships()
        ->first();

    expect($result)->not->toBeNull()
        ->and($result->relationLoaded('user'))->toBeTrue()
        ->and($result->relationLoaded('houseType'))->toBeTrue()
        ->and($result->relationLoaded('homeType'))->toBeTrue();
});

test('returns query builder', function (): void {
    $builder = ($this->query)()
        ->forUser($this->user)
        ->builder();

    expect($builder)->toBeInstanceOf(Illuminate\Database\Eloquent\Builder::class);
});
