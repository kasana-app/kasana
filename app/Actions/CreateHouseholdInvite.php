<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use App\Models\Household;
use App\Models\HouseholdInvite;
use App\Models\User;
use Illuminate\Support\Str;

final readonly class CreateHouseholdInvite
{
    public function handle(
        Household $household,
        User $user,
        string $email,
        HouseholdRole $householdRole,
    ): HouseholdInvite {
        /** @var HouseholdInvite */
        return HouseholdInvite::query()->create([
            'household_id' => $household->id,
            'invited_by' => $user->id,
            'email' => $email,
            'token' => Str::random(32),
            'role' => $householdRole,
            'status' => InviteStatus::Pending,
            'accepted_at' => null,
            'expires_at' => now()->addDays(7),
        ]);
    }
}
