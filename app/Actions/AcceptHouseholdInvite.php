<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\InviteStatus;
use App\Models\HouseholdInvite;
use App\Models\User;
use Illuminate\Support\Facades\DB;

final readonly class AcceptHouseholdInvite
{
    public function handle(HouseholdInvite $householdInvite, User $user): void
    {
        DB::transaction(function () use ($householdInvite, $user): void {
            // Update invite status
            $householdInvite->update([
                'status' => InviteStatus::Accepted,
                'accepted_at' => now(),
            ]);

            // Attach user to household with the invited role
            $householdInvite->household->users()->attach($user->id, [
                'role' => $householdInvite->role,
                'joined_at' => now(),
                'invited_by' => $householdInvite->invited_by,
            ]);
        });
    }
}
