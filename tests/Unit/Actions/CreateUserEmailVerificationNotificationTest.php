<?php

declare(strict_types=1);

use App\Actions\CreateUserEmailVerificationNotification;
use App\Models\User;
use Illuminate\Auth\Notifications\VerifyEmail;
use Illuminate\Support\Facades\Notification;

it('may send email verification notification',
    /**
     * @throws Exception
     */
    function (): void {
        Notification::fake();

        $user = User::factory()->create([
            'email_verified_at' => null,
        ]);

        $createUserEmailVerificationNotification = resolve(CreateUserEmailVerificationNotification::class);

        $createUserEmailVerificationNotification->handle($user);

        Notification::assertSentTo($user, VerifyEmail::class);
    });
