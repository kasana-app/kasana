<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use App\Models\Household;
use App\Models\HouseholdInvite;
use App\Models\User;

test('creates household invite with valid data',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $inviter */
        $inviter = User::factory()->createQuietly();

        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'household_id' => $household->id,
            'invited_by' => $inviter->id,
            'email' => 'invitee@example.com',
            'role' => HouseholdRole::Member,
            'status' => InviteStatus::Pending,
        ]);

        expect($invite->id)->toBeString()
            ->and($invite->household_id)->toBe($household->id)
            ->and($invite->invited_by)->toBe($inviter->id)
            ->and($invite->email)->toBe('invitee@example.com')
            ->and($invite->role)->toBe(HouseholdRole::Member)
            ->and($invite->status)->toBe(InviteStatus::Pending);
    }
);

test('casts role to HouseholdRole enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'role' => HouseholdRole::Admin,
        ]);

        expect($invite->role)->toBeInstanceOf(HouseholdRole::class)
            ->and($invite->role)->toBe(HouseholdRole::Admin);
    }
);

test('casts status to InviteStatus enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'status' => InviteStatus::Accepted,
        ]);

        expect($invite->status)->toBeInstanceOf(InviteStatus::class)
            ->and($invite->status)->toBe(InviteStatus::Accepted);
    }
);

test('belongs to household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'household_id' => $household->id,
        ]);

        expect($invite->household)->toBeInstanceOf(Household::class)
            ->and($invite->household->id)->toBe($household->id);
    }
);

test('belongs to inviter user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $inviter */
        $inviter = User::factory()->createQuietly();

        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'invited_by' => $inviter->id,
        ]);

        expect($invite->invitedBy)->toBeInstanceOf(User::class)
            ->and($invite->invitedBy->id)->toBe($inviter->id);
    }
);

test('is_expired accessor returns true when expires_at is in the past',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'expires_at' => now()->subDay(),
        ]);

        expect($invite->is_expired)->toBeTrue();
    }
);

test('is_expired accessor returns false when expires_at is in the future',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly([
            'expires_at' => now()->addDay(),
        ]);

        expect($invite->is_expired)->toBeFalse();
    }
);

test('is_pending accessor returns true when status is pending',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        expect($invite->is_pending)->toBeTrue();
    }
);

test('is_pending accessor returns false when status is not pending',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->accepted()->createQuietly();

        expect($invite->is_pending)->toBeFalse();
    }
);

test('is_valid accessor returns true when pending and not expired',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()
            ->pending()
            ->createQuietly([
                'expires_at' => now()->addDay(),
            ]);

        expect($invite->is_valid)->toBeTrue();
    }
);

test('is_valid accessor returns false when expired',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()
            ->pending()
            ->createQuietly([
                'expires_at' => now()->subDay(),
            ]);

        expect($invite->is_valid)->toBeFalse();
    }
);

test('is_valid accessor returns false when not pending',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()
            ->accepted()
            ->createQuietly([
                'expires_at' => now()->addDay(),
            ]);

        expect($invite->is_valid)->toBeFalse();
    }
);

test('factory creates pending invite by default',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->createQuietly();

        expect($invite->status)->toBe(InviteStatus::Pending)
            ->and($invite->accepted_at)->toBeNull();
    }
);

test('factory creates accepted invite with accepted state',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->accepted()->createQuietly();

        expect($invite->status)->toBe(InviteStatus::Accepted)
            ->and($invite->accepted_at)->not->toBeNull();
    }
);

test('factory creates expired invite with expired state',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->expired()->createQuietly();

        expect($invite->status)->toBe(InviteStatus::Expired)
            ->and($invite->is_expired)->toBeTrue();
    }
);

test('factory creates invite with specific role',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $adminInvite */
        $adminInvite = HouseholdInvite::factory()->asAdmin()->createQuietly();

        /** @var HouseholdInvite $cleanerInvite */
        $cleanerInvite = HouseholdInvite::factory()->asCleaner()->createQuietly();

        expect($adminInvite->role)->toBe(HouseholdRole::Admin)
            ->and($cleanerInvite->role)->toBe(HouseholdRole::Cleaner);
    }
);
