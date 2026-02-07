<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Enums\SocialAuthProvider;
use App\Models\Household;
use App\Models\OAuthProvider;
use App\Models\User;
use App\Models\UserPreference;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

test('uses uuid as primary key',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        expect($user->id)
            ->toBeString()
            ->toMatch('/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i');
    }
);

test('has households relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        expect($user->households())
            ->toBeInstanceOf(BelongsToMany::class);
    }
);

test('has preference relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        expect($user->preference())
            ->toBeInstanceOf(HasOne::class);
    }
);

test('households relationship includes pivot data',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var User $inviter */
        $inviter = User::factory()->createQuietly();

        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $user->households()->attach($household->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
            'invited_by' => $inviter->id,
        ]);

        $user->load('households');

        expect($user->households)
            ->toBeInstanceOf(Collection::class)
            ->toHaveCount(1)
            ->and($user->households->first()->id)
            ->toBe($household->id)
            ->and($user->households->first()->pivot)
            ->not->toBeNull()
            ->and($user->households->first()->pivot->role)
            ->toBe(HouseholdRole::Member->value)
            ->and($user->households->first()->pivot->joined_at)
            ->not->toBeNull()
            ->and($user->households->first()->pivot->invited_by)
            ->toBe($inviter->id);
    }
);

test('preference relationship is properly loaded',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var UserPreference $preference */
        $preference = UserPreference::factory()
            ->for($user)
            ->createQuietly([
                'locale' => 'es',
                'timezone' => 'America/New_York',
            ]);

        $user->load('preference');

        expect($user->preference)
            ->not->toBeNull()
            ->and($user->preference->id)
            ->toBe($preference->id)
            ->and($user->preference->locale)
            ->toBe('es')
            ->and($user->preference->timezone)
            ->toBe('America/New_York');
    }
);

test('can belong to multiple households',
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

        /** @var Household $household3 */
        $household3 = Household::factory()->createQuietly();

        $user->households()->attach($household1->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Owner->value,
            'joined_at' => now(),
        ]);

        $user->households()->attach($household2->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Member->value,
            'joined_at' => now(),
        ]);

        $user->households()->attach($household3->id, [
            'id' => (string) Illuminate\Support\Str::uuid(),
            'role' => HouseholdRole::Cleaner->value,
            'joined_at' => now(),
        ]);

        $user->load('households');

        expect($user->households)
            ->toHaveCount(3)
            ->and($user->households->pluck('id')->toArray())
            ->toContain($household1->id, $household2->id, $household3->id);
    }
);

test('casts dates properly',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly([
            'email_verified_at' => now(),
            'two_factor_confirmed_at' => now(),
        ]);

        expect($user->email_verified_at)
            ->toBeInstanceOf(CarbonImmutable::class)
            ->and($user->two_factor_confirmed_at)
            ->toBeInstanceOf(CarbonImmutable::class)
            ->and($user->created_at)
            ->toBeInstanceOf(CarbonImmutable::class)
            ->and($user->updated_at)
            ->toBeInstanceOf(CarbonImmutable::class);
    }
);

test('hides sensitive attributes',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly([
            'password' => 'secret',
            'remember_token' => 'token123',
            'two_factor_secret' => 'secret2fa',
            'two_factor_recovery_codes' => 'codes123',
        ]);

        $array = $user->toArray();

        expect($array)
            ->not->toHaveKey('password')
            ->not->toHaveKey('remember_token')
            ->not->toHaveKey('two_factor_secret')
            ->not->toHaveKey('two_factor_recovery_codes');
    }
);

test('to array excludes hidden fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly()->refresh();

        expect(array_keys($user->toArray()))
            ->toBe([
                'id',
                'created_at',
                'updated_at',
                'name',
                'email',
                'email_verified_at',
                'two_factor_confirmed_at',
            ]);
    }
);

test('has oauth providers relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        expect($user->oauthProviders())
            ->toBeInstanceOf(HasMany::class);
    }
);

test('checks if user has oauth provider',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        OAuthProvider::factory()->createQuietly([
            'user_id' => $user->id,
            'provider' => SocialAuthProvider::Google->value,
            'provider_id' => 'google-123',
        ]);

        expect($user->hasOAuthProvider(SocialAuthProvider::Google->value))->toBeTrue()
            ->and($user->hasOAuthProvider(SocialAuthProvider::Apple->value))->toBeFalse();
    }
);

test('gets oauth provider for user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        OAuthProvider::factory()->createQuietly([
            'user_id' => $user->id,
            'provider' => SocialAuthProvider::Google->value,
            'provider_id' => 'google-456',
        ]);

        $oauthProvider = $user->getOAuthProvider(SocialAuthProvider::Google->value);

        expect($oauthProvider)
            ->toBeInstanceOf(OAuthProvider::class)
            ->and($oauthProvider->provider_id)->toBe('google-456')
            ->and($oauthProvider->provider)->toBe(SocialAuthProvider::Google->value);

        $nonExistent = $user->getOAuthProvider(SocialAuthProvider::Apple->value);

        expect($nonExistent)->toBeNull();
    }
);
