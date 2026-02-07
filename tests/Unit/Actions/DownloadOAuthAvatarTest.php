<?php

declare(strict_types=1);

use App\Actions\DownloadOAuthAvatar;
use App\Enums\SocialAuthProvider;
use App\Models\User;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;

test('downloads avatar successfully',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            'https://example.com/avatar.jpg' => Http::response('fake-image-content', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar.jpg'
        );

        expect($path)->not->toBeNull()
            ->and($path)->toStartWith('avatars/');

        expect(Storage::disk('public')->exists($path))->toBeTrue();
    }
);

test('returns null when avatar url is null',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            null
        );

        expect($path)->toBeNull();

        // Verify nothing was stored
        $files = Storage::disk('public')->allFiles('avatars');
        expect($files)->toBeEmpty();
    }
);

test('returns null when http fails',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            'https://example.com/missing.jpg' => Http::response('Not Found', 404),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/missing.jpg'
        );

        expect($path)->toBeNull();

        // Verify nothing was stored
        $files = Storage::disk('public')->allFiles('avatars');
        expect($files)->toBeEmpty();
    }
);

test('returns null when http times out',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            'https://example.com/timeout.jpg' => Http::response('', 500),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/timeout.jpg'
        );

        expect($path)->toBeNull();

        // Verify nothing was stored
        $files = Storage::disk('public')->allFiles('avatars');
        expect($files)->toBeEmpty();
    }
);

test('generates correct filename format',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            'https://example.com/photo.png' => Http::response('image-data', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Apple,
            'https://example.com/photo.png'
        );

        // Expected format: avatars/{userId}_{provider}_{timestamp}.{ext}
        $pattern = sprintf(
            '/^avatars\/%s_apple_\d+\.png$/',
            preg_quote($user->id, '/')
        );

        expect($path)->toMatch($pattern);
    }
);

test('stores file in avatars directory',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            'https://example.com/image.gif' => Http::response('gif-content', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Facebook,
            'https://example.com/image.gif'
        );

        expect($path)->toStartWith('avatars/')
            ->and($path)->toContain('.gif');

        // Verify the file is in the avatars subdirectory
        $allFiles = Storage::disk('public')->allFiles('avatars');
        expect($allFiles)->toContain($path);
    }
);

test('extracts extension from url correctly',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            '*' => Http::response('image-data', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        // Test .jpg
        $pathJpg = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar.jpg'
        );
        expect($pathJpg)->toEndWith('.jpg');

        // Test .png
        $pathPng = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar.png'
        );
        expect($pathPng)->toEndWith('.png');

        // Test .gif
        $pathGif = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar.gif'
        );
        expect($pathGif)->toEndWith('.gif');

        // Test uppercase extension (should be lowercased)
        $pathUppercase = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar.PNG'
        );
        expect($pathUppercase)->toEndWith('.png');
    }
);

test('defaults to jpg when no extension found',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            '*' => Http::response('image-data', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        // URL without extension
        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar'
        );

        expect($path)->toEndWith('.jpg');

        // URL with query params but no extension
        $pathWithParams = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar?size=200'
        );

        expect($pathWithParams)->toEndWith('.jpg');
    }
);

test('handles storage exception gracefully',
    /**
     * @throws Throwable
     */
    function (): void {
        // Use a real storage instance but mock it to throw exception
        Storage::shouldReceive('disk')
            ->with('public')
            ->andReturnSelf();

        Storage::shouldReceive('put')
            ->andThrow(new Exception('Storage write failed'));

        Http::fake([
            'https://example.com/avatar.jpg' => Http::response('fake-image', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com/avatar.jpg'
        );

        // Should return null when exception occurs
        expect($path)->toBeNull();
    }
);

test('handles invalid url with no path component',
    /**
     * @throws Throwable
     */
    function (): void {
        Storage::fake('public');
        Http::fake([
            'https://example.com' => Http::response('fake-image', 200),
        ]);

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $action = new DownloadOAuthAvatar;

        // URL with no path should default to .jpg extension
        $path = $action->handle(
            $user,
            SocialAuthProvider::Google,
            'https://example.com'
        );

        expect($path)->not->toBeNull()
            ->and($path)->toEndWith('.jpg');
    }
);
