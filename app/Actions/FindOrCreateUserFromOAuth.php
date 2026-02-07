<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\SocialAuthProvider;
use App\Models\OAuthProvider;
use App\Models\User;
use App\Queries\OAuthProviderQuery;
use App\Queries\UserQuery;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Throwable;

use function now;

final readonly class FindOrCreateUserFromOAuth
{
    public function __construct(
        private OAuthProviderQuery $oauthProviderQuery,
        private UserQuery $userQuery,
        private DownloadOAuthAvatar $downloadOAuthAvatar,
        private CreateUser $createUser,
        private CreateOAuthProvider $createOAuthProvider
    ) {}

    /**
     * @param  array{id: string, email: string, name: string, avatar: string|null}  $oauthUserData
     *
     * @throws Throwable
     */
    public function handle(SocialAuthProvider $socialAuthProvider, array $oauthUserData): User
    {
        return DB::transaction(function () use ($socialAuthProvider, $oauthUserData): User {

            /** @var OAuthProvider|null $existingOAuthProvider */
            $existingOAuthProvider = ($this->oauthProviderQuery)()
                ->byProvider($socialAuthProvider)
                ->byProviderId($oauthUserData['id'])
                ->first();

            if ($existingOAuthProvider) {
                return $existingOAuthProvider->user;
            }

            /** @var User|null $user */
            $user = ($this->userQuery)()
                ->byEmail($oauthUserData['email'])
                ->first();

            if (! $user instanceof User) {
                $user = $this->createUser->handle(
                    attributes: [
                        'name' => $oauthUserData['name'],
                        'email' => $oauthUserData['email'],
                        'email_verified_at' => now(),
                    ], password: Str::random(32)
                );
            }

            $avatarPath = $this->downloadOAuthAvatar->handle(
                $user,
                $socialAuthProvider,
                $oauthUserData['avatar'] ?? null
            );

            $this->createOAuthProvider->handle(
                userId: $user->id,
                socialAuthProvider: $socialAuthProvider,
                providerId: $oauthUserData['id'],
                avatar: $avatarPath,

            );

            return $user;
        });
    }
}
