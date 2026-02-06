<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use App\Models\Household;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

test('uses uuid as primary key',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->id)
            ->toBeString()
            ->toMatch('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i');
    }
);

test('casts type to enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly([
            'type' => HouseholdType::Family,
        ]);

        expect($household->type)
            ->toBeInstanceOf(HouseholdType::class)
            ->toBe(HouseholdType::Family);
    }
);

test('casts dates to carbon immutable',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->created_at)
            ->toBeInstanceOf(CarbonImmutable::class)
            ->and($household->updated_at)
            ->toBeInstanceOf(CarbonImmutable::class);
    }
);

test('casts all fields properly',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly([
            'name' => 'My Home',
            'type' => HouseholdType::Couple,
            'address' => '123 Main St',
            'settings' => ['notifications' => true, 'timezone' => 'UTC'],
        ]);

        expect($household->id)->toBeString()
            ->and($household->name)->toBeString()->toBe('My Home')
            ->and($household->type)->toBe(HouseholdType::Couple)
            ->and($household->address)->toBeString()->toBe('123 Main St')
            ->and($household->settings)->toBeArray()->toBe(['notifications' => true, 'timezone' => 'UTC']);
    }
);

test('has users relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->users())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('has owners relationship filtered by role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->owners())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('has admins relationship filtered by role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->admins())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('has members relationship filtered by role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->members())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('has cleaners relationship filtered by role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->cleaners())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('has property managers relationship filtered by role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->propertyManagers())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('users relationship includes pivot data',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var User $inviter */
        $inviter = User::factory()->createQuietly();

        $household->users()->attach($user->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
            'invited_by' => $inviter->id,
        ]);

        $household->load('users');

        expect($household->users)->toHaveCount(1)
            ->and($household->users->first()->pivot)->not->toBeNull()
            ->and($household->users->first()->pivot->role)->toBe(HouseholdRole::Member->value)
            ->and($household->users->first()->pivot->joined_at)->not->toBeNull()
            ->and($household->users->first()->pivot->invited_by)->toBe($inviter->id);
    }
);

test('filters users by role correctly',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $owner */
        $owner = User::factory()->createQuietly();
        /** @var User $member */
        $member = User::factory()->createQuietly();
        /** @var User $cleaner */
        $cleaner = User::factory()->createQuietly();

        $household->users()->attach($owner->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $household->users()->attach($member->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
        ]);

        $household->users()->attach($cleaner->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Cleaner->value,
            'joined_at' => now(),
        ]);

        expect($household->owners()->get())
            ->toHaveCount(1)
            ->first()->id->toBe($owner->id)
            ->and($household->members()->get())
            ->toHaveCount(1)
            ->first()->id->toBe($member->id)
            ->and($household->cleaners()->get())
            ->toHaveCount(1)
            ->first()->id->toBe($cleaner->id);
    }
);

test('is vacation attribute works correctly',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $vacationHome */
        $vacationHome = Household::factory()->createQuietly([
            'type' => HouseholdType::Vacation,
        ]);

        /** @var Household $regularHome */
        $regularHome = Household::factory()->createQuietly([
            'type' => HouseholdType::Family,
        ]);

        expect($vacationHome->isVacation)->toBeTrue()
            ->and($regularHome->isVacation)->toBeFalse();
    }
);

test('is short term rental attribute works correctly',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $rental */
        $rental = Household::factory()->createQuietly([
            'type' => HouseholdType::ShortTermRental,
        ]);

        /** @var Household $regularHome */
        $regularHome = Household::factory()->createQuietly([
            'type' => HouseholdType::Solo,
        ]);

        expect($rental->isShortTermRental)->toBeTrue()
            ->and($regularHome->isShortTermRental)->toBeFalse();
    }
);

test('unique constraint on user and household combination',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $household->users()->attach($user->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
        ]);

        $household->users()->attach($user->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);
    }
)->throws(Illuminate\Database\QueryException::class);

test('to array excludes hidden fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly([
            'settings' => ['theme' => 'dark'],
        ])->refresh();

        expect(array_keys($household->toArray()))
            ->toBe([
                'id',
                'created_at',
                'updated_at',
                'name',
                'type',
                'address',
                'settings',
                'home_type',
                'onboarding_completed_at',
            ]);
    }
);

test('settings can be null',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly([
            'settings' => null,
        ]);

        expect($household->settings)->toBeNull();
    }
);

test('address can be null',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly([
            'address' => null,
        ]);

        expect($household->address)->toBeNull();
    }
);

test('has user preferences relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        expect($household->userPreferences())
            ->toBeInstanceOf(Illuminate\Database\Eloquent\Relations\HasMany::class);
    }
);
