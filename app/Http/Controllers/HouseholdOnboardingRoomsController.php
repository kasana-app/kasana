<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\StoreRoomsRequest;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

final readonly class HouseholdOnboardingRoomsController
{
    public function create(HouseholdOnboarding $householdOnboarding): Response
    {
        return Inertia::render('household-onboarding-rooms/create', [
            'householdOnboarding' => $householdOnboarding,
        ]);
    }

    public function store(
        StoreRoomsRequest $storeRoomsRequest,
        HouseholdOnboarding $householdOnboarding,
    ): RedirectResponse {
        return to_route('dashboard');
    }
}
