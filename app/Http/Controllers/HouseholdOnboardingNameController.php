<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SaveHouseholdOnboardingName;
use App\Enums\HouseholdOnboardingStep;
use App\Http\Concerns\ScopesHouseholdOnboardingAccess;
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
    use ScopesHouseholdOnboardingAccess;

    public function create(
        HouseholdOnboarding $householdOnboarding,
    ): Response|RedirectResponse {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Name)) instanceof RedirectResponse) {
            return $redirect;
        }

        return Inertia::render('household-onboarding-name/create', [
            'householdOnboarding' => $householdOnboarding,
            'currentStep' => HouseholdOnboardingStep::Name->stepNumber(),
            'totalSteps' => HouseholdOnboardingStep::totalSteps(),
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
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Name)) instanceof RedirectResponse) {
            return $redirect;
        }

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
