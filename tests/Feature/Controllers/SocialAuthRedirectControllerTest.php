<?php

declare(strict_types=1);

use App\Enums\SocialAuthProvider;
use Laravel\Socialite\Facades\Socialite;

test('user is redirected to google', function (): void {

    Socialite::fake(SocialAuthProvider::Google->value);

    $response = $this->get(route('auth.redirect', [
        'socialAuthProvider' => SocialAuthProvider::Google,
    ]));

    expect($response->isRedirect())
        ->toBeTrue();

});
