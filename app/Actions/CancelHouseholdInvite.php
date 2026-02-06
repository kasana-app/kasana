<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\InviteStatus;
use App\Models\HouseholdInvite;

final readonly class CancelHouseholdInvite
{
    public function handle(HouseholdInvite $householdInvite): HouseholdInvite
    {
        $householdInvite->update([
            'status' => InviteStatus::Cancelled,
        ]);

        /** @var HouseholdInvite $fresh */
        $fresh = $householdInvite->fresh();

        return $fresh;
    }
}
