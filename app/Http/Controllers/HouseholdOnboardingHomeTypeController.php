<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SaveHouseholdOnboardingHomeType;
use App\Enums\HomeType;
use App\Enums\HouseholdOnboardingStep;
use App\Http\Concerns\ScopesHouseholdOnboardingAccess;
use App\Http\Requests\StoreHomeTypeRequest;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

use function assert;
use function to_route;

final readonly class HouseholdOnboardingHomeTypeController
{
    use ScopesHouseholdOnboardingAccess;

    public function create(
        HouseholdOnboarding $householdOnboarding,
    ): Response|RedirectResponse {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Home)) instanceof RedirectResponse) {
            return $redirect;
        }

        $previousStep = HouseholdOnboardingStep::Home->previous();

        return Inertia::render('household-onboarding-home-type/create', [
            'householdOnboarding' => $householdOnboarding,
            'homeTypes' => collect(HomeType::cases())->map(fn (HomeType $homeType): array => [
                'value' => $homeType->value,
                'name' => $homeType->name,
                'label' => $homeType->label(),
                'icon' => $homeType->icon()->value,
            ])->values(),
            'currentStep' => HouseholdOnboardingStep::Home->stepNumber(),
            'totalSteps' => HouseholdOnboardingStep::totalSteps(),
            'backUrl' => $previousStep?->url(['householdOnboarding' => $householdOnboarding]),
            'selectedType' => $householdOnboarding->homeType?->type?->value,
        ]);
    }

    /**
     * @throws Throwable
     */
    public function store(
        StoreHomeTypeRequest $storeHomeTypeRequest,
        HouseholdOnboarding $householdOnboarding,
        SaveHouseholdOnboardingHomeType $saveHouseholdOnboardingHomeType
    ): RedirectResponse {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Home)) instanceof RedirectResponse) {
            return $redirect;
        }

        /** @var array<string, mixed> $metadata */
        $metadata = $storeHomeTypeRequest->input('metadata', []);

        $saveHouseholdOnboardingHomeType = $saveHouseholdOnboardingHomeType->handle(
            householdOnboarding: $householdOnboarding,
            homeType: HomeType::from($storeHomeTypeRequest->integer('type')),
            metadata: $metadata
        );

        if ($storeHomeTypeRequest->boolean('navigate_back')) {
            $previousStep = HouseholdOnboardingStep::Home->previous();

            assert($previousStep instanceof HouseholdOnboardingStep, 'Home step must have a previous step');

            return redirect($previousStep->url(['householdOnboarding' => $householdOnboarding->id]));
        }

        $nextStep = $saveHouseholdOnboardingHomeType->householdOnboarding->current_step->next();

        assert($nextStep !== null, 'Start step must have a next step');

        return to_route($nextStep->routeName(), [
            'householdOnboarding' => $householdOnboarding->id,
        ]);

    }
}
