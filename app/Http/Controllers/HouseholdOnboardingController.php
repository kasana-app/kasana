<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateHouseholdOnboarding;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;

use function to_route;

final class HouseholdOnboardingController
{
    public function store(
        #[CurrentUser] User $user,
        CreateHouseholdOnboarding $createHouseholdOnboarding,
    ): RedirectResponse {

        $householdOnboarding = $createHouseholdOnboarding->handle(
            $user
        );

        return to_route($householdOnboarding->current_step->next()->routeName(), [
            'householdOnboarding' => $householdOnboarding->id,
        ]);

    }
}
