<?php

declare(strict_types=1);

use App\Actions\CreateHouseholdInvite;
use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use App\Models\Household;
use App\Models\HouseholdInvite;
use App\Models\User;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(CreateHouseholdInvite::class);
    }
);

test('creates household invite with correct attributes',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $invitedBy */
        $invitedBy = User::factory()->createQuietly();

        $email = 'newmember@example.com';
        $role = HouseholdRole::Member;

        $invite = $this->action->handle($household, $invitedBy, $email, $role);

        expect($invite)->toBeInstanceOf(HouseholdInvite::class)
            ->and($invite->household_id)->toBe($household->id)
            ->and($invite->invited_by)->toBe($invitedBy->id)
            ->and($invite->email)->toBe($email)
            ->and($invite->role)->toBe($role)
            ->and($invite->status)->toBe(InviteStatus::Pending)
            ->and($invite->accepted_at)->toBeNull()
            ->and($invite->token)->toBeString()
            ->and($invite->token)->toHaveLength(32);
    }
);

test('sets expiration date to 7 days from now',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $invitedBy */
        $invitedBy = User::factory()->createQuietly();

        $invite = $this->action->handle($household, $invitedBy, 'test@example.com', HouseholdRole::Member);

        $expectedExpiration = now()->addDays(7);

        expect($invite->expires_at->diffInSeconds($expectedExpiration))->toBeLessThan(2);
    }
);

test('generates unique token for each invite',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $invitedBy */
        $invitedBy = User::factory()->createQuietly();

        $invite1 = $this->action->handle($household, $invitedBy, 'user1@example.com', HouseholdRole::Member);
        $invite2 = $this->action->handle($household, $invitedBy, 'user2@example.com', HouseholdRole::Member);

        expect($invite1->token)->not->toBe($invite2->token);
    }
);

test('can create invite with different roles',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $invitedBy */
        $invitedBy = User::factory()->createQuietly();

        $ownerInvite = $this->action->handle($household, $invitedBy, 'owner@example.com', HouseholdRole::Owner);
        $adminInvite = $this->action->handle($household, $invitedBy, 'admin@example.com', HouseholdRole::Admin);
        $memberInvite = $this->action->handle($household, $invitedBy, 'member@example.com', HouseholdRole::Member);
        $cleanerInvite = $this->action->handle($household, $invitedBy, 'cleaner@example.com', HouseholdRole::Cleaner);
        $pmInvite = $this->action->handle($household, $invitedBy, 'pm@example.com', HouseholdRole::PropertyManager);

        expect($ownerInvite->role)->toBe(HouseholdRole::Owner)
            ->and($adminInvite->role)->toBe(HouseholdRole::Admin)
            ->and($memberInvite->role)->toBe(HouseholdRole::Member)
            ->and($cleanerInvite->role)->toBe(HouseholdRole::Cleaner)
            ->and($pmInvite->role)->toBe(HouseholdRole::PropertyManager);
    }
);

test('persists invite to database',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var User $invitedBy */
        $invitedBy = User::factory()->createQuietly();

        $invite = $this->action->handle($household, $invitedBy, 'test@example.com', HouseholdRole::Member);

        $this->assertDatabaseHas('household_invites', [
            'id' => $invite->id,
            'household_id' => $household->id,
            'invited_by' => $invitedBy->id,
            'email' => 'test@example.com',
            'role' => HouseholdRole::Member->value,
            'status' => InviteStatus::Pending->value,
        ]);
    }
);
