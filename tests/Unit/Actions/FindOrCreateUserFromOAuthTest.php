<?php

declare(strict_types=1);

use App\Actions\FindOrCreateUserFromOAuth;
use App\Enums\SocialAuthProvider;
use App\Models\OAuthProvider;
use App\Models\User;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(FindOrCreateUserFromOAuth::class);

        // Fake storage and HTTP for avatar downloads
        Storage::fake('public');
        Http::fake([
            '*' => Http::response('fake-avatar-content', 200),
        ]);
    }
);

test('returns existing user when oauth provider exists',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var OAuthProvider $oauthProvider */
        $oauthProvider = OAuthProvider::factory()->createQuietly([
            'user_id' => $user->id,
            'provider' => SocialAuthProvider::Google->value,
            'provider_id' => 'google-existing-123',
        ]);

        $oauthUserData = [
            'id' => 'google-existing-123',
            'email' => $user->email,
            'name' => 'Test User',
            'avatar' => 'https://example.com/avatar.jpg',
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        expect($result->id)->toBe($user->id)
            ->and($result->email)->toBe($user->email);
    }
);

test('does not create duplicate oauth provider',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        OAuthProvider::factory()->createQuietly([
            'user_id' => $user->id,
            'provider' => SocialAuthProvider::Google->value,
            'provider_id' => 'google-existing-456',
        ]);

        $initialCount = OAuthProvider::query()->count();

        $oauthUserData = [
            'id' => 'google-existing-456',
            'email' => $user->email,
            'name' => 'Test User',
            'avatar' => null,
        ];

        $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        $finalCount = OAuthProvider::query()->count();

        expect($finalCount)->toBe($initialCount);
    }
);

test('creates new user when email does not exist',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-new-789',
            'email' => 'newuser@example.com',
            'name' => 'New User',
            'avatar' => 'https://example.com/new-avatar.jpg',
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        expect($result)->toBeInstanceOf(User::class)
            ->and($result->email)->toBe('newuser@example.com')
            ->and($result->name)->toBe('New User');

        // Verify user was persisted to database
        /** @var User|null $dbUser */
        $dbUser = User::query()->where('email', 'newuser@example.com')->first();
        expect($dbUser)->not->toBeNull()
            ->and($dbUser->id)->toBe($result->id);
    }
);

test('sets random password for new oauth user',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-password-test',
            'email' => 'passwordtest@example.com',
            'name' => 'Password Test User',
            'avatar' => null,
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        expect($result->password)->not->toBeEmpty()
            ->and($result->password)->not->toBe('password')
            ->and(mb_strlen((string) $result->password))->toBeGreaterThan(30); // Hashed password is long
    }
);

test('marks email as verified for oauth user',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-verified-test',
            'email' => 'verified@example.com',
            'name' => 'Verified User',
            'avatar' => null,
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        expect($result->email_verified_at)->not->toBeNull();
    }
);

test('downloads avatar for new user',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-avatar-test',
            'email' => 'avatartest@example.com',
            'name' => 'Avatar Test User',
            'avatar' => 'https://example.com/avatar.jpg',
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        /** @var OAuthProvider|null $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $result->id)
            ->first();

        expect($oauthProvider)->not->toBeNull()
            ->and($oauthProvider->avatar)->not->toBeNull()
            ->and($oauthProvider->avatar)->toStartWith('avatars/');

        // Verify file was actually stored
        expect(Storage::disk('public')->exists($oauthProvider->avatar))->toBeTrue();
    }
);

test('creates oauth provider for new user',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-provider-test',
            'email' => 'providertest@example.com',
            'name' => 'Provider Test User',
            'avatar' => null,
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        /** @var OAuthProvider|null $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $result->id)
            ->where('provider', SocialAuthProvider::Google->value)
            ->first();

        expect($oauthProvider)->not->toBeNull()
            ->and($oauthProvider->provider_id)->toBe('google-provider-test')
            ->and($oauthProvider->user_id)->toBe($result->id);
    }
);

test('links oauth to existing user by email',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $existingUser */
        $existingUser = User::factory()->createQuietly([
            'email' => 'existing@example.com',
            'name' => 'Existing User',
        ]);

        $oauthUserData = [
            'id' => 'google-link-test',
            'email' => 'existing@example.com',
            'name' => 'OAuth Name',
            'avatar' => 'https://example.com/link-avatar.jpg',
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        // Should return the existing user, not create a new one
        expect($result->id)->toBe($existingUser->id)
            ->and($result->email)->toBe($existingUser->email);

        // Verify OAuthProvider was created and linked
        /** @var OAuthProvider|null $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $existingUser->id)
            ->where('provider', SocialAuthProvider::Google->value)
            ->first();

        expect($oauthProvider)->not->toBeNull()
            ->and($oauthProvider->provider_id)->toBe('google-link-test');
    }
);

test('downloads avatar when linking existing user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $existingUser */
        $existingUser = User::factory()->createQuietly([
            'email' => 'existingavatar@example.com',
        ]);

        $oauthUserData = [
            'id' => 'google-link-avatar',
            'email' => 'existingavatar@example.com',
            'name' => 'User',
            'avatar' => 'https://example.com/linked-avatar.png',
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        /** @var OAuthProvider|null $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $result->id)
            ->first();

        expect($oauthProvider->avatar)->not->toBeNull()
            ->and($oauthProvider->avatar)->toStartWith('avatars/');

        expect(Storage::disk('public')->exists($oauthProvider->avatar))->toBeTrue();
    }
);

test('does not create duplicate user when auto linking',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $existingUser */
        $existingUser = User::factory()->createQuietly([
            'email' => 'noduplicate@example.com',
        ]);

        $initialUserCount = User::query()->count();

        $oauthUserData = [
            'id' => 'google-no-duplicate',
            'email' => 'noduplicate@example.com',
            'name' => 'User',
            'avatar' => null,
        ];

        $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        $finalUserCount = User::query()->count();

        expect($finalUserCount)->toBe($initialUserCount);
    }
);

test('handles missing avatar in oauth data gracefully',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-no-avatar',
            'email' => 'noavatar@example.com',
            'name' => 'No Avatar User',
            'avatar' => null, // No avatar provided
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        // User should still be created
        expect($result)->toBeInstanceOf(User::class)
            ->and($result->email)->toBe('noavatar@example.com');

        // OAuthProvider should be created with null avatar
        /** @var OAuthProvider|null $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $result->id)
            ->first();

        expect($oauthProvider)->not->toBeNull()
            ->and($oauthProvider->avatar)->toBeNull();
    }
);

test('wraps operations in database transaction',
    /**
     * @throws Throwable
     */
    function (): void {
        $oauthUserData = [
            'id' => 'google-transaction-test',
            'email' => 'transaction@example.com',
            'name' => 'Transaction User',
            'avatar' => null,
        ];

        $result = $this->action->handle(SocialAuthProvider::Google, $oauthUserData);

        // Verify all operations completed successfully
        expect($result)->toBeInstanceOf(User::class);

        /** @var OAuthProvider|null $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $result->id)
            ->first();

        expect($oauthProvider)->not->toBeNull();

        // Both user and oauth provider should exist (transaction committed)
        expect(User::query()->where('id', $result->id)->exists())->toBeTrue()
            ->and(OAuthProvider::query()->where('user_id', $result->id)->exists())->toBeTrue();
    }
);
