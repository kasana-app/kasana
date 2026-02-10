<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SaveHouseholdOnboardingName;
use App\Enums\HouseholdOnboardingStep;
use App\Http\Requests\StoreHouseholdNameRequest;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

use function assert;
use function to_route;

final readonly class HouseholdOnboardingNameController
{
    public function create(
        HouseholdOnboarding $householdOnboarding,
    ): Response {
        $previousStep = HouseholdOnboardingStep::Name->previous();

        return Inertia::render('onboarding/household-name/create', [
            'householdOnboarding' => $householdOnboarding,
            'currentStep' => 2,
            'backUrl' => $previousStep?->url(['householdOnboarding' => $householdOnboarding]),
            'name' => $householdOnboarding->name?->name,
        ]);
    }

    /**
     * @throws Throwable
     */
    public function store(
        StoreHouseholdNameRequest $storeHouseholdNameRequest,
        HouseholdOnboarding $householdOnboarding,
        SaveHouseholdOnboardingName $saveHouseholdOnboardingName
    ): RedirectResponse {

        $saveHouseholdOnboardingName->handle(
            householdOnboarding: $householdOnboarding,
            name: $storeHouseholdNameRequest->string('name')->toString()
        );

        $householdOnboarding->refresh();

        $nextStep = $householdOnboarding->current_step->next();

        assert($nextStep !== null, 'Name step must have a next step');

        return to_route($nextStep->routeName(), [
            'householdOnboarding' => $householdOnboarding->id,
        ]);

    }
}
