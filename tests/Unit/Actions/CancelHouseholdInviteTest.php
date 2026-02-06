<?php

declare(strict_types=1);

use App\Actions\CancelHouseholdInvite;
use App\Enums\InviteStatus;
use App\Models\HouseholdInvite;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(CancelHouseholdInvite::class);
    }
);

test('cancels pending invite',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        $result = $this->action->handle($invite);

        expect($result->status)->toBe(InviteStatus::Cancelled);
    }
);

test('returns fresh invite model',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        $result = $this->action->handle($invite);

        expect($result)->toBeInstanceOf(HouseholdInvite::class)
            ->and($result->id)->toBe($invite->id);
    }
);

test('persists cancelled status to database',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        $this->action->handle($invite);

        $this->assertDatabaseHas('household_invites', [
            'id' => $invite->id,
            'status' => InviteStatus::Cancelled->value,
        ]);
    }
);
