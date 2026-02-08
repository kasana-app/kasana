<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SaveHouseholdOnboardingHomeType;
use App\Enums\HomeType;
use App\Http\Requests\StoreHomeTypeRequest;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

final readonly class HouseholdOnboardingHomeTypeController
{
    public function create(
        HouseholdOnboarding $householdOnboarding,
    ): Response {

        return Inertia::render('household-onboarding-home-type/create', [
            'householdOnboarding' => $householdOnboarding,
            'homeTypes' => collect(HomeType::cases())->map(fn (HomeType $homeType): array => [
                'value' => $homeType->value,
                'name' => $homeType->name,
                'label' => $homeType->label(),
                'icon' => $homeType->icon()->value,
            ])->values(),
            'currentStep' => 1,
            'backUrl' => route('dashboard'),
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

        /** @var array<string, mixed> $metadata */
        $metadata = $storeHomeTypeRequest->input('metadata', []);

        $saveHouseholdOnboardingHomeType->handle(
            householdOnboarding: $householdOnboarding,
            homeType: HomeType::from($storeHomeTypeRequest->integer('type')),
            metadata: $metadata
        );

        // Home is the last step - onboarding is complete
        return to_route('dashboard');
    }
}
