<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateHouseholdOnboarding;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;

use function assert;
use function to_route;

final class HouseholdOnboardingController
{
    public static function create(
        #[CurrentUser] User $user,
        CreateHouseholdOnboarding $createHouseholdOnboarding,
    ): RedirectResponse {
        $householdOnboarding = $createHouseholdOnboarding->handle(
            $user
        );

        $nextStep = $householdOnboarding->current_step->next();

        assert($nextStep !== null, 'Start step must have a next step');

        return to_route($nextStep->routeName(), [
            'householdOnboarding' => $householdOnboarding->id,
        ]);
    }

    public function store(
        #[CurrentUser] User $user,
        CreateHouseholdOnboarding $createHouseholdOnboarding,
    ): RedirectResponse {

        $householdOnboarding = $createHouseholdOnboarding->handle(
            $user
        );

        $nextStep = $householdOnboarding->current_step->next();

        assert($nextStep !== null, 'Start step must have a next step');

        return to_route($nextStep->routeName(), [
            'householdOnboarding' => $householdOnboarding->id,
        ]);

    }
}
