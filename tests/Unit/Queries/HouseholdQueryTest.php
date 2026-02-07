<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use App\Models\Household;
use App\Models\User;
use App\Queries\HouseholdQuery;

beforeEach(function (): void {
    $this->user = User::factory()->createQuietly(['email_verified_at' => now()]);

    /** @var Household $household1 */
    $household1 = Household::factory()->createQuietly([
        'name' => 'Home',
        'type' => HouseholdType::Solo,
    ]);

    /** @var Household $household2 */
    $household2 = Household::factory()->createQuietly([
        'name' => 'Office',
        'type' => HouseholdType::Couple,
    ]);

    $this->user->households()->attach($household1->id, [
        'role' => HouseholdRole::Owner->value,
        'joined_at' => now(),
    ]);

    $this->user->households()->attach($household2->id, [
        'role' => HouseholdRole::Member->value,
        'joined_at' => now(),
    ]);

    $this->user->update(['active_household_id' => $household1->id]);

    $this->query = resolve(HouseholdQuery::class);
});

test('returns all households for user', function (): void {
    $households = ($this->query)()
        ->forUser($this->user)
        ->get();

    expect($households)->toHaveCount(2)
        ->and($households->first()->name)->toBe('Home')
        ->and($households->last()->name)->toBe('Office');
});

test('returns active household only', function (): void {
    $household = ($this->query)()
        ->forUser($this->user)
        ->active()
        ->first();

    expect($household)->not->toBeNull()
        ->and($household->name)->toBe('Home');
});

test('returns all results when querying active without setting active household', function (): void {
    $this->user->update(['active_household_id' => null]);

    $count = ($this->query)()
        ->forUser($this->user)
        ->active()
        ->builder()
        ->count();

    // When active_household_id is null, active() doesn't filter, so returns all user's households
    expect($count)->toBe(2);
});

test('includes pivot data in results', function (): void {
    $households = ($this->query)()
        ->forUser($this->user)
        ->get();

    $home = $households->first();

    expect($home->pivot_role)->toBe(HouseholdRole::Owner->value);
});

test('filters households correctly for specific user', function (): void {
    /** @var User $otherUser */
    $otherUser = User::factory()->createQuietly();

    /** @var Household $otherHousehold */
    $otherHousehold = Household::factory()->createQuietly(['name' => 'Other House']);

    $otherUser->households()->attach($otherHousehold->id, [
        'role' => HouseholdRole::Owner->value,
        'joined_at' => now(),
    ]);

    $households = ($this->query)()
        ->forUser($this->user)
        ->get();

    expect($households)->toHaveCount(2)
        ->and($households->pluck('name')->contains('Other House'))->toBeFalse();
});
