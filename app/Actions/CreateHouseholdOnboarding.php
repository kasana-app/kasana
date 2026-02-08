<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

final class CreateHouseholdOnboarding
{
    public function handle(User $user): HouseholdOnboarding
    {

        return HouseholdOnboarding::query()
            ->create([
                'user_id' => $user->id,
                'current_step' => HouseholdOnboardingStep::Start,
            ]);

    }
}
