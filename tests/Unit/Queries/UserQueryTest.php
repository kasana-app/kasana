<?php

declare(strict_types=1);

use App\Models\User;
use App\Queries\UserQuery;

test('filters by email',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user1 */
        $user1 = User::factory()->createQuietly(['email' => 'test1@example.com']);

        /** @var User $user2 */
        $user2 = User::factory()->createQuietly(['email' => 'test2@example.com']);

        $query = new UserQuery;

        $result = ($query)()->byEmail('test1@example.com')->first();

        expect($result)
            ->toBeInstanceOf(User::class)
            ->and($result->id)->toBe($user1->id);
    }
);

test('filters by id',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user1 */
        $user1 = User::factory()->createQuietly();

        /** @var User $user2 */
        $user2 = User::factory()->createQuietly();

        $query = new UserQuery;

        $result = ($query)()->byId($user1->id)->first();

        expect($result)
            ->toBeInstanceOf(User::class)
            ->and($result->id)->toBe($user1->id);
    }
);
