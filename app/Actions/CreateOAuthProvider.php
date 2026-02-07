<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\SocialAuthProvider;
use App\Models\OAuthProvider;

final class CreateOAuthProvider
{
    public function handle(
        string $userId,
        SocialAuthProvider $socialAuthProvider,
        string $providerId,
        ?string $avatar = null,
    ): void {

        OAuthProvider::query()->create([
            'user_id' => $userId,
            'provider' => $socialAuthProvider,
            'provider_id' => $providerId,
            'avatar' => $avatar,
        ]);
    }
}
