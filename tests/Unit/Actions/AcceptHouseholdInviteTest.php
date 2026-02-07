<?php

declare(strict_types=1);

use App\Actions\AcceptHouseholdInvite;
use App\Enums\InviteStatus;
use App\Models\HouseholdInvite;
use App\Models\User;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(AcceptHouseholdInvite::class);
    }
);

test('updates invite status to accepted',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->action->handle($invite, $user);

        $invite = $invite->fresh();

        expect($invite->status)->toBe(InviteStatus::Accepted)
            ->and($invite->accepted_at)->not->toBeNull();
    }
);

test('sets accepted_at timestamp',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->action->handle($invite, $user);

        $invite = $invite->fresh();

        expect($invite->accepted_at)->not->toBeNull();
    }
);

test('attaches user to household with correct role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->asMember()->pending()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->action->handle($invite, $user);

        $household = $invite->household->fresh();

        expect($household->users)->toHaveCount(1)
            ->and($household->users->first()->id)->toBe($user->id);

        $pivot = $household->users->first()->pivot;

        expect($pivot->role)->toBe($invite->role);
    }
);

test('records who invited the user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()
            ->pending()
            ->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->action->handle($invite, $user);

        $household = $invite->household->fresh();
        $pivot = $household->users->first()->pivot;

        expect($pivot->invited_by)->toBe($invite->invited_by);
    }
);

test('sets joined_at timestamp on pivot',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        $this->action->handle($invite, $user);

        $household = $invite->household->fresh();
        $pivot = $household->users->first()->pivot;

        expect($pivot->joined_at)->not->toBeNull();
    }
);

test('handles transaction rollback on error',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        // Force an error by using invalid data
        try {
            Illuminate\Support\Facades\DB::table('household_user')->insert([
                'household_id' => $invite->household_id,
                'user_id' => $user->id,
                'role' => 999, // Invalid role
            ]);

            $this->action->handle($invite, $user);
        } catch (Exception) {
            // Expected to fail
        }

        $invite = $invite->fresh();

        // Invite should still be pending if transaction rolled back
        expect($invite->status)->toBe(InviteStatus::Pending);
    }
);
