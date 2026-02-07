<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\SocialAuthProvider;
use App\Models\User;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Throwable;

final readonly class DownloadOAuthAvatar
{
    /**
     * Download avatar from OAuth provider URL and store locally.
     */
    public function handle(User $user, SocialAuthProvider $socialAuthProvider, ?string $avatarUrl): ?string
    {
        if (! $avatarUrl) {
            return null;
        }

        try {
            // Download image from URL
            $response = Http::timeout(10)->get($avatarUrl);

            if (! $response->successful()) {
                Log::warning('Failed to download OAuth avatar', [
                    'user_id' => $user->id,
                    'provider' => $socialAuthProvider,
                    'url' => $avatarUrl,
                    'status' => $response->status(),
                ]);

                return null;
            }

            // Generate unique filename
            $extension = $this->getExtensionFromUrl($avatarUrl) ?? 'jpg';
            $filename = sprintf(
                '%s_%s_%s.%s',
                $user->id,
                $socialAuthProvider->value,
                time(),
                $extension
            );

            // Store in public disk
            $path = 'avatars/'.$filename;
            Storage::disk('public')->put($path, $response->body());

            return $path;
        } catch (Throwable $e) {
            Log::error('Exception downloading OAuth avatar', [
                'user_id' => $user->id,
                'provider' => $socialAuthProvider,
                'url' => $avatarUrl,
                'error' => $e->getMessage(),
            ]);

            return null;
        }
    }

    private function getExtensionFromUrl(string $url): ?string
    {
        $path = parse_url($url, PHP_URL_PATH);
        if (! $path) {
            return null;
        }

        $extension = pathinfo($path, PATHINFO_EXTENSION);

        return $extension !== '' ? Str::lower($extension) : null;
    }
}
