<?php

declare(strict_types=1);

use App\Actions\SetActiveHousehold;
use App\Enums\HouseholdRole;
use App\Exceptions\UserDoesNotHaveAccessToHouseholdException;
use App\Models\Household;
use App\Models\User;

beforeEach(function (): void {
    $this->action = resolve(SetActiveHousehold::class);
});

test('sets active household in database and session',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $user->households()->attach($household->id, [
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $this->action->handle($user, $household->id);

        expect($user->fresh()->active_household_id)->toBe($household->id)
            ->and(session('active_household_id'))->toBe($household->id);
    });

test('throws exception when user does not have access',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $this->action->handle($user, $household->id);
    })->throws(UserDoesNotHaveAccessToHouseholdException::class);

test('updates existing active household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household1 */
        $household1 = Household::factory()->createQuietly(['name' => 'Home 1']);

        /** @var Household $household2 */
        $household2 = Household::factory()->createQuietly(['name' => 'Home 2']);

        $user->households()->attach($household1->id, [
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $user->households()->attach($household2->id, [
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
        ]);

        $user->update(['active_household_id' => $household1->id]);

        $this->action->handle($user, $household2->id);

        expect($user->fresh()->active_household_id)->toBe($household2->id)
            ->and(session('active_household_id'))->toBe($household2->id);
    });
