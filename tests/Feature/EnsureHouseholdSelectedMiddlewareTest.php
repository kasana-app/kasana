<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Models\Household;
use App\Models\User;

test('allows request when session has valid household',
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

        $this->actingAs($user);
        session()->put('active_household_id', $household->id);

        $response = $this->get(route('dashboard'));

        $response->assertOk();
    });

test('redirects to onboarding when user has no households',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->actingAs($user);

        $response = $this->get(route('dashboard'));

        $response->assertRedirect()
            ->assertRedirectContains('onboarding');
    });

test('auto-sets household when user has exactly one',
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

        $this->actingAs($user);

        $response = $this->get(route('dashboard'));

        $response->assertOk();

        expect($user->fresh()->active_household_id)->toBe($household->id)
            ->and(session('active_household_id'))->toBe($household->id);
    });

test('redirects to selector when user has multiple households',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household1 */
        $household1 = Household::factory()->createQuietly();

        /** @var Household $household2 */
        $household2 = Household::factory()->createQuietly();

        $user->households()->attach($household1->id, [
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $user->households()->attach($household2->id, [
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
        ]);

        $this->actingAs($user);

        $response = $this->get(route('dashboard'));

        $response->assertRedirect()
            ->assertRedirectContains('households/select');
    });

test('clears invalid session household id and recovers',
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

        $this->actingAs($user);
        session()->put('active_household_id', 'invalid-id');

        $response = $this->get(route('dashboard'));

        // Should clear invalid session and auto-set the single household
        $response->assertOk();
        expect(session('active_household_id'))->toBe($household->id);
    });

test('loads household from database when session missing',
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

        // Set in DB but not in session
        $user->update(['active_household_id' => $household->id]);

        $this->actingAs($user);

        $response = $this->get(route('dashboard'));

        $response->assertOk();
        expect(session('active_household_id'))->toBe($household->id);
    });

test('clears session when user no longer has access to session household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household1 */
        $household1 = Household::factory()->createQuietly();

        /** @var Household $household2 */
        $household2 = Household::factory()->createQuietly();

        // User belongs to household1
        $user->households()->attach($household1->id, [
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $this->actingAs($user);

        // Session has household2 ID (user doesn't have access)
        session()->put('active_household_id', $household2->id);

        $response = $this->get(route('dashboard'));

        // Should clear invalid session and auto-set the single household they DO have
        $response->assertOk();
        expect(session('active_household_id'))->toBe($household1->id);
    });

test('clears database active household when user no longer has access',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household1 */
        $household1 = Household::factory()->createQuietly();

        /** @var Household $household2 */
        $household2 = Household::factory()->createQuietly();

        // User belongs to household1
        $user->households()->attach($household1->id, [
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        // DB has household2 ID (user doesn't have access)
        $user->update(['active_household_id' => $household2->id]);

        $this->actingAs($user);

        $response = $this->get(route('dashboard'));

        // Should clear DB invalid household and auto-set the single household they DO have
        $response->assertOk();
        expect($user->fresh()->active_household_id)->toBe($household1->id)
            ->and(session('active_household_id'))->toBe($household1->id);
    });
