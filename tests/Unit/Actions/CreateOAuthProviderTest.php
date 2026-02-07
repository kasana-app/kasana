<?php

declare(strict_types=1);

use App\Actions\CreateOAuthProvider;
use App\Enums\SocialAuthProvider;
use App\Models\OAuthProvider;
use App\Models\User;

test('creates oauth provider with valid data',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $createOAuthProvider = resolve(CreateOAuthProvider::class);

        $createOAuthProvider->handle(
            userId: $user->id,
            socialAuthProvider: SocialAuthProvider::Google,
            providerId: 'google-123456',
            avatar: 'avatars/test-avatar.jpg'
        );

        /** @var OAuthProvider $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $user->id)
            ->first();

        expect($oauthProvider)
            ->not->toBeNull()
            ->and($oauthProvider->user_id)->toBe($user->id)
            ->and($oauthProvider->provider)->toBe('google')
            ->and($oauthProvider->provider_id)->toBe('google-123456')
            ->and($oauthProvider->avatar)->toBe('avatars/test-avatar.jpg');
    }
);

test('stores provider as enum value',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $createOAuthProvider = resolve(CreateOAuthProvider::class);

        $createOAuthProvider->handle(
            userId: $user->id,
            socialAuthProvider: SocialAuthProvider::Google,
            providerId: 'google-789'
        );

        /** @var OAuthProvider $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $user->id)
            ->first();

        expect($oauthProvider->provider)->toBe(SocialAuthProvider::Google->value);
    }
);

test('handles null avatar',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $createOAuthProvider = resolve(CreateOAuthProvider::class);

        $createOAuthProvider->handle(
            userId: $user->id,
            socialAuthProvider: SocialAuthProvider::Apple,
            providerId: 'apple-456'
        );

        /** @var OAuthProvider $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $user->id)
            ->first();

        expect($oauthProvider->avatar)->toBeNull();
    }
);

test('associates oauth provider with user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $createOAuthProvider = resolve(CreateOAuthProvider::class);

        $createOAuthProvider->handle(
            userId: $user->id,
            socialAuthProvider: SocialAuthProvider::Facebook,
            providerId: 'facebook-999',
            avatar: 'avatars/user-avatar.png'
        );

        /** @var OAuthProvider $oauthProvider */
        $oauthProvider = OAuthProvider::query()
            ->where('user_id', $user->id)
            ->first();

        expect($oauthProvider->user)->toBeInstanceOf(User::class)
            ->and($oauthProvider->user->id)->toBe($user->id);
    }
);
