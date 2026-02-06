<?php

declare(strict_types=1);

use App\Actions\ResendHouseholdInvite;
use App\Models\HouseholdInvite;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(ResendHouseholdInvite::class);
    }
);

test('generates new token',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        $oldToken = $invite->token;

        $result = $this->action->handle($invite);

        expect($result->token)->not->toBe($oldToken)
            ->and($result->token)->toHaveLength(32);
    }
);

test('extends expiration date',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->expired()->createQuietly();

        $result = $this->action->handle($invite);

        $expectedExpiration = now()->addDays(7);

        expect($result->expires_at->diffInSeconds($expectedExpiration))->toBeLessThan(2);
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

test('persists new token and expiration to database',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdInvite $invite */
        $invite = HouseholdInvite::factory()->pending()->createQuietly();

        $result = $this->action->handle($invite);

        $this->assertDatabaseHas('household_invites', [
            'id' => $invite->id,
            'token' => $result->token,
        ]);

        $freshInvite = $invite->fresh();
        expect($freshInvite->expires_at->isFuture())->toBeTrue();
    }
);
