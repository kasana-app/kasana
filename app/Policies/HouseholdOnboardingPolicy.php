<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\HouseholdOnboarding;
use App\Models\User;

final class HouseholdOnboardingPolicy
{
    public function update(User $user, HouseholdOnboarding $householdOnboarding): bool
    {
        return $householdOnboarding->user_id === $user->id;
    }
}
