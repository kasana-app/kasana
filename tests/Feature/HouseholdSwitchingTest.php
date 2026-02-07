<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Models\Household;
use App\Models\User;

test('user can switch households from selector',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()
            ->createQuietly(['email_verified_at' => now()]);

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

        $this->actingAs($user);

        $response = $this->patch(route('households.switch'), [
            'household_id' => $household2->id,
        ]);

        $response->assertRedirect(route('dashboard'));

        expect($user->fresh()->active_household_id)->toBe($household2->id)
            ->and(session('active_household_id'))->toBe($household2->id);
    });

test('user cannot switch to household they do not belong to',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly(['email_verified_at' => now()]);

        /** @var Household $myHousehold */
        $myHousehold = Household::factory()->createQuietly(['name' => 'My Home']);

        /** @var Household $otherHousehold */
        $otherHousehold = Household::factory()->createQuietly(['name' => 'Other Home']);

        $user->households()->attach($myHousehold->id, [
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $user->update(['active_household_id' => $myHousehold->id]);

        $this->actingAs($user);

        $response = $this->patch(route('households.switch'), [
            'household_id' => $otherHousehold->id,
        ]);

        $response->assertStatus(500);
    });

test('household selector displays all user households',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly(['email_verified_at' => now()]);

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

        $this->actingAs($user);

        $response = $this->get(route('households.select'));

        $response->assertOk()
            ->assertInertia(fn ($page) => $page
                ->component('household-selector/index')
                ->has('households', 2)
                ->where('households.0.name', 'Home 1')
                ->where('households.1.name', 'Home 2')
            );
    });
