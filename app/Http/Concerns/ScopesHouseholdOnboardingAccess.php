<?php

declare(strict_types=1);

namespace App\Http\Concerns;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

use function redirect;
use function route;

trait ScopesHouseholdOnboardingAccess
{
    protected function authorizeOnboarding(HouseholdOnboarding $householdOnboarding): void
    {
        Gate::authorize('update', $householdOnboarding);
    }

    protected function ensureAtStep(
        HouseholdOnboarding $householdOnboarding,
        HouseholdOnboardingStep $householdOnboardingStep,
    ): ?RedirectResponse {
        if ($householdOnboarding->isComplete()) {
            return redirect(route('dashboard'));
        }

        if ($householdOnboardingStep->isReachableFrom($householdOnboarding->current_step)) {
            return null;
        }

        /** @var HouseholdOnboardingStep $nextStep */
        $nextStep = $householdOnboarding->current_step->next();

        return redirect($nextStep->url(['householdOnboarding' => $householdOnboarding->id]));
    }
}
