<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\SocialAuthProvider;
use Laravel\Socialite\Facades\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse;

final class SocialAuthRedirectController
{
    public function index(SocialAuthProvider $socialAuthProvider): RedirectResponse
    {
        return Socialite::driver($socialAuthProvider->value)->redirect();
    }
}
