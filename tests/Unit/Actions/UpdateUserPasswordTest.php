<?php

declare(strict_types=1);

use App\Actions\UpdateUserPassword;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

it('may update a user password',
    /**
     * @throws Exception
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->create([
            'password' => Hash::make('old-password'),
        ]);

        $updateUserPassword = resolve(UpdateUserPassword::class);

        $updateUserPassword->handle($user, 'new-password');

        expect(Hash::check('new-password', $user->refresh()->password))->toBeTrue()
            ->and(Hash::check('old-password', $user->password))->toBeFalse();
    });
