<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;

final readonly class StartHouseholdOnboarding
{
    /**
     * Create a new household onboarding session for the user.
     * Always creates a new onboarding, even if active ones exist.
     */
    public function handle(User $user): HouseholdOnboarding
    {
        return HouseholdOnboarding::query()->create([
            'user_id' => $user->id,
            'current_step' => HouseholdOnboardingStep::Start,
            'completed_at' => null,
        ]);
    }
}
