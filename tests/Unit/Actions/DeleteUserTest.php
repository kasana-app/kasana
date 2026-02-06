<?php

declare(strict_types=1);

use App\Actions\DeleteUser;
use App\Models\User;

it('may delete a user',
    /**
     * @throws Exception
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->create();

        $deleteUser = resolve(DeleteUser::class);

        $deleteUser->handle($user);

        expect($user->exists)->toBeFalse();
    });
