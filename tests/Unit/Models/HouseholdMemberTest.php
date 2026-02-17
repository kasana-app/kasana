<?php

declare(strict_types=1);

use App\Enums\MemberRole;
use App\Enums\MemberStatus;
use App\Models\Household;
use App\Models\HouseholdMember;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

test('casts role to MemberRole enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'role' => MemberRole::Adult,
        ]);

        expect($member->role)
            ->toBeInstanceOf(MemberRole::class)
            ->toBe(MemberRole::Adult);
    }
);

test('casts status to MemberStatus enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'status' => MemberStatus::Invited,
        ]);

        expect($member->status)
            ->toBeInstanceOf(MemberStatus::class)
            ->toBe(MemberStatus::Invited);
    }
);

test('casts dates to carbon immutable',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'invited_at' => now(),
            'joined_at' => now(),
        ]);

        expect($member->created_at)->toBeInstanceOf(CarbonImmutable::class)
            ->and($member->updated_at)->toBeInstanceOf(CarbonImmutable::class)
            ->and($member->invited_at)->toBeInstanceOf(CarbonImmutable::class)
            ->and($member->joined_at)->toBeInstanceOf(CarbonImmutable::class);
    }
);

test('casts is_minor to boolean',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'is_minor' => true,
        ]);

        expect($member->is_minor)
            ->toBeBool()
            ->toBeTrue();
    }
);

test('casts birth_year to integer',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'birth_year' => 1990,
        ]);

        expect($member->birth_year)
            ->toBeInt()
            ->toBe(1990);
    }
);

test('has household relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly();

        expect($member->household())
            ->toBeInstanceOf(BelongsTo::class)
            ->and($member->household)
            ->toBeInstanceOf(Household::class)
            ->and($member->household->id)
            ->toBe($member->household_id);
    }
);

test('has user relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'user_id' => $user->id,
        ]);

        expect($member->user())
            ->toBeInstanceOf(BelongsTo::class)
            ->and($member->user)
            ->toBeInstanceOf(User::class)
            ->and($member->user->id)
            ->toBe($user->id);
    }
);

test('has invited by relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $inviter */
        $inviter = User::factory()->createQuietly();

        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'invited_by_id' => $inviter->id,
        ]);

        expect($member->invitedBy())
            ->toBeInstanceOf(BelongsTo::class)
            ->and($member->invitedBy)
            ->toBeInstanceOf(User::class)
            ->and($member->invitedBy->id)
            ->toBe($inviter->id);
    }
);

test('has managed by relationship',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $manager */
        $manager = User::factory()->createQuietly();

        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'managed_by_id' => $manager->id,
        ]);

        expect($member->managedBy())
            ->toBeInstanceOf(BelongsTo::class)
            ->and($member->managedBy)
            ->toBeInstanceOf(User::class)
            ->and($member->managedBy->id)
            ->toBe($manager->id);
    }
);

test('user relationship returns null when not set',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'user_id' => null,
        ]);

        expect($member->user)->toBeNull();
    }
);

test('invited by relationship returns null when not set',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'invited_by_id' => null,
        ]);

        expect($member->invitedBy)->toBeNull();
    }
);

test('managed by relationship returns null when not set',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'managed_by_id' => null,
        ]);

        expect($member->managedBy)->toBeNull();
    }
);

test('invited at can be null',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'invited_at' => null,
        ]);

        expect($member->invited_at)->toBeNull();
    }
);

test('joined at can be null',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'joined_at' => null,
        ]);

        expect($member->joined_at)->toBeNull();
    }
);

test('status can be null',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->createQuietly([
            'status' => null,
        ]);

        expect($member->status)->toBeNull();
    }
);

test('child member has no user id',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->child()->createQuietly();

        expect($member->user_id)->toBeNull();
    }
);

test('child member has no invite email',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->child()->createQuietly();

        expect($member->invite_email)->toBeNull();
    }
);

test('child member has no invite token',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->child()->createQuietly();

        expect($member->invite_token)->toBeNull();
    }
);

test('child member is always a minor',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->child()->createQuietly();

        expect($member->is_minor)->toBeTrue();
    }
);

test('teen member is a minor',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->teen()->createQuietly();

        expect($member->is_minor)->toBeTrue();
    }
);

test('adult member is not a minor',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->adult()->createQuietly();

        expect($member->is_minor)->toBeFalse();
    }
);

test('pending invitation member has invite email token and no joined at',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdMember $member */
        $member = HouseholdMember::factory()->adult()->withPendingInvitation()->createQuietly();

        expect($member->status)->toBe(MemberStatus::Invited)
            ->and($member->invite_email)->not->toBeNull()
            ->and($member->invite_token)->not->toBeNull()
            ->and($member->invited_at)->toBeInstanceOf(CarbonImmutable::class)
            ->and($member->joined_at)->toBeNull();
    }
);

test('to array', function (): void {

    /** @var HouseholdMember $householdMember */
    $householdMember = HouseholdMember::factory()
        ->create()
        ->fresh();

    expect(array_keys($householdMember->toArray()))
        ->toBe([
            'id',
            'created_at',
            'updated_at',
            'invited_at',
            'joined_at',
            'household_id',
            'user_id',
            'invited_by_id',
            'managed_by_id',
            'name',
            'avatar_emoji',
            'avatar',
            'role',
            'birth_year',
            'is_minor',
            'status',
            'invite_email',
            'invite_token',
            'kid_pin',
        ]);

});
