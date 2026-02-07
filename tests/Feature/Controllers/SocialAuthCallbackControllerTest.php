<?php

declare(strict_types=1);

use App\Enums\SocialAuthProvider;
use Laravel\Socialite\Two\User;

test('user can login with github', function (): void {
    Socialite::fake(SocialAuthProvider::Google->value, (new User)->map([
        'id' => 'github-123',
        'name' => 'Jason Beggs',
        'email' => 'jason@example.com',
    ]));

    $response = $this->get(
        route(
            'auth.callback',
            ['socialAuthProvider' => SocialAuthProvider::Google->value])
    );

    $response->assertRedirect('/dashboard');

    $this->assertDatabaseHas('users', [
        'name' => 'Jason Beggs',
        'email' => 'jason@example.com',
    ]);

    $this->assertDatabaseHas(new App\Models\OAuthProvider()->getTable(), [
        'provider' => SocialAuthProvider::Google->value,
        'provider_id' => 'github-123',
    ]);
});
