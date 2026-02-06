<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\HouseholdInvite;
use Illuminate\Support\Str;

final readonly class ResendHouseholdInvite
{
    public function handle(HouseholdInvite $householdInvite): HouseholdInvite
    {
        $householdInvite->update([
            'token' => Str::random(32),
            'expires_at' => now()->addDays(7),
        ]);

        /** @var HouseholdInvite $fresh */
        $fresh = $householdInvite->fresh();

        return $fresh;
    }
}
