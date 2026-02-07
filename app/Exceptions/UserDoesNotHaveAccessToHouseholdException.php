<?php

declare(strict_types=1);

namespace App\Exceptions;

use App\Models\User;
use Exception;

final class UserDoesNotHaveAccessToHouseholdException extends Exception
{
    public static function forHousehold(User $user, string $householdId): self
    {
        return new self(
            sprintf(
                'User %s does not have access to household %s',
                $user->id,
                $householdId
            )
        );
    }
}
