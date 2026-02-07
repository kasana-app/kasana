<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\FindOrCreateUserFromOAuth;
use App\Enums\SocialAuthProvider;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Laravel\Socialite\Facades\Socialite;
use Throwable;

final readonly class SocialAuthCallbackController
{
    /**
     * Handle OAuth callback.
     *
     * @throws Throwable
     */
    public function index(
        SocialAuthProvider $socialAuthProvider,
        FindOrCreateUserFromOAuth $findOrCreateUserFromOAuth
    ): RedirectResponse {

        $oauthUser = Socialite::driver($socialAuthProvider->value)->user();

        /** @var array{id: string, email: string, name: string, avatar: string|null} $oauthData */
        $oauthData = [
            'id' => $oauthUser->getId(),
            'email' => $oauthUser->getEmail(),
            'name' => $oauthUser->getName(),
            'avatar' => $oauthUser->getAvatar(),
        ];

        $user = $findOrCreateUserFromOAuth->handle($socialAuthProvider, $oauthData);

        Auth::login($user, remember: true);

        return to_route('dashboard');
    }
}
