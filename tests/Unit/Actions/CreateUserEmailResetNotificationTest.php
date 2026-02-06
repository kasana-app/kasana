<?php

declare(strict_types=1);

use App\Actions\CreateUserEmailResetNotification;
use App\Models\User;
use Illuminate\Auth\Notifications\ResetPassword;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;

it('may send password reset notification',
    /**
     * @throws Exception
     */
    function (): void {
        Notification::fake();

        /** @var User $user */
        $user = User::factory()->create([
            'email' => 'test@example.com',
        ]);

        $createUserEmailResetNotification = resolve(CreateUserEmailResetNotification::class);

        $status = $createUserEmailResetNotification->handle(['email' => $user->email]);

        expect($status)->toBe(Password::RESET_LINK_SENT);

        Notification::assertSentTo($user, ResetPassword::class);
    });

it('returns throttled status when too many attempts',
    /**
     * @throws Exception
     */
    function (): void {
        $user = User::factory()->create([
            'email' => 'test@example.com',
        ]);

        $createUserEmailResetNotification = resolve(CreateUserEmailResetNotification::class);

        // Send multiple reset requests to trigger throttling
        $createUserEmailResetNotification->handle(['email' => $user->email]);
        $status = $createUserEmailResetNotification->handle(['email' => $user->email]);

        expect($status)->toBe(Password::RESET_THROTTLED);
    });

it('returns invalid user status for non-existent email',
    /**
     * @throws Exception
     */
    function (): void {
        $createUserEmailResetNotification = resolve(CreateUserEmailResetNotification::class);

        $status = $createUserEmailResetNotification->handle(['email' => 'nonexistent@example.com']);

        expect($status)->toBe(Password::INVALID_USER);
    });
