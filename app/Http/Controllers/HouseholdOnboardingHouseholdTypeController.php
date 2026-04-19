<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CompleteHouseholdOnboarding;
use App\Actions\SaveHouseholdOnboardingHouseType;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\HouseholdType;
use App\Http\Concerns\ScopesHouseholdOnboardingAccess;
use App\Http\Requests\StoreHouseholdTypeRequest;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

use function to_route;

final readonly class HouseholdOnboardingHouseholdTypeController
{
    use ScopesHouseholdOnboardingAccess;

    public function create(
        HouseholdOnboarding $householdOnboarding
    ): Response|RedirectResponse {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Type)) instanceof RedirectResponse) {
            return $redirect;
        }

        $previousStep = HouseholdOnboardingStep::Type->previous();

        return Inertia::render('household-onboarding-household-type/create', [
            'householdOnboarding' => $householdOnboarding,
            'householdTypes' => collect(HouseholdType::cases())->map(fn (HouseholdType $householdType): array => [
                'value' => $householdType->value,
                'name' => $householdType->name,
                'label' => $householdType->label(),
                'icon' => $householdType->icon()->value,
            ])->values(),
            'currentStep' => HouseholdOnboardingStep::Type->stepNumber(),
            'totalSteps' => HouseholdOnboardingStep::totalSteps(),
            'backUrl' => $previousStep?->url(['householdOnboarding' => $householdOnboarding]),
            'selectedType' => $householdOnboarding->houseType?->type?->value,
        ]);
    }

    /**
     * @throws Throwable
     */
    public function store(
        StoreHouseholdTypeRequest $storeHouseholdTypeRequest,
        HouseholdOnboarding $householdOnboarding,
        SaveHouseholdOnboardingHouseType $saveHouseholdOnboardingHouseType,
        CompleteHouseholdOnboarding $completeHouseholdOnboarding,
    ): RedirectResponse {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Type)) instanceof RedirectResponse) {
            return $redirect;
        }

        /** @var array<string, mixed> $metadata */
        $metadata = $storeHouseholdTypeRequest->input('metadata', []);

        $saveHouseholdOnboardingHouseType->handle(
            householdOnboarding: $householdOnboarding,
            householdType: HouseholdType::from($storeHouseholdTypeRequest->integer('type')),
            metadata: $metadata
        );

        if ($storeHouseholdTypeRequest->boolean('navigate_back')) {
            $previousStep = HouseholdOnboardingStep::Type->previous();

            assert($previousStep instanceof HouseholdOnboardingStep, 'Type step must have a previous step');

            return redirect($previousStep->url(['householdOnboarding' => $householdOnboarding->id]));
        }

        $completeHouseholdOnboarding->handle($householdOnboarding);

        return to_route('dashboard');
    }
}
