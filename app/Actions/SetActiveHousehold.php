<?php

declare(strict_types=1);

namespace App\Actions;

use App\Exceptions\UserDoesNotHaveAccessToHouseholdException;
use App\Models\User;
use App\Queries\HouseholdQuery;

final readonly class SetActiveHousehold
{
    public function __construct(
        private HouseholdQuery $householdQuery,
    ) {}

    /**
     * @throws UserDoesNotHaveAccessToHouseholdException
     */
    public function handle(User $user, string $householdId): void
    {
        if (! $this->householdQuery->userHasAccess($user, $householdId)) {
            throw UserDoesNotHaveAccessToHouseholdException::forHousehold($user, $householdId);
        }

        $user->update(['active_household_id' => $householdId]);

        session(['active_household_id' => $householdId]);
    }
}
