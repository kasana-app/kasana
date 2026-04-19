<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SaveHouseholdOnboardingRooms;
use App\Enums\HouseholdOnboardingStep;
use App\Enums\RoomCategory;
use App\Http\Concerns\ScopesHouseholdOnboardingAccess;
use App\Http\Requests\StoreRoomsRequest;
use App\Models\HouseholdOnboarding;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

use function assert;
use function to_route;

final readonly class HouseholdOnboardingRoomsController
{
    use ScopesHouseholdOnboardingAccess;

    public function create(HouseholdOnboarding $householdOnboarding): Response|RedirectResponse
    {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Rooms)) instanceof RedirectResponse) {
            return $redirect;
        }

        $previousStep = HouseholdOnboardingStep::Rooms->previous();

        return Inertia::render('household-onboarding-rooms/create', [
            'householdOnboarding' => $householdOnboarding,
            'currentStep' => HouseholdOnboardingStep::Rooms->stepNumber(),
            'totalSteps' => HouseholdOnboardingStep::totalSteps(),
            'backUrl' => $previousStep?->url(['householdOnboarding' => $householdOnboarding]),
            'savedRooms' => $householdOnboarding->rooms?->rooms,
            'roomCategories' => collect(RoomCategory::cases())->map(fn (RoomCategory $roomCategory): array => [
                'value' => $roomCategory->value,
                'name' => $roomCategory->name,
                'label' => $roomCategory->label(),
                'icon' => $roomCategory->icon()->value,
            ])->values(),
        ]);
    }

    /**
     * @throws Throwable
     */
    public function store(
        StoreRoomsRequest $storeRoomsRequest,
        HouseholdOnboarding $householdOnboarding,
        SaveHouseholdOnboardingRooms $saveHouseholdOnboardingRooms,
    ): RedirectResponse {
        $this->authorizeOnboarding($householdOnboarding);

        if (($redirect = $this->ensureAtStep($householdOnboarding, HouseholdOnboardingStep::Rooms)) instanceof RedirectResponse) {
            return $redirect;
        }

        /** @var array<int, array{category: int, name: string, quantity: int}> $rooms */
        $rooms = $storeRoomsRequest->input('rooms');

        $saveHouseholdOnboardingRooms->handle(
            householdOnboarding: $householdOnboarding,
            rooms: $rooms,
        );

        if ($storeRoomsRequest->boolean('navigate_back')) {
            $previousStep = HouseholdOnboardingStep::Rooms->previous();

            assert($previousStep instanceof HouseholdOnboardingStep, 'Rooms step must have a previous step');

            return redirect($previousStep->url(['householdOnboarding' => $householdOnboarding->id]));
        }

        $nextStep = HouseholdOnboardingStep::Rooms->next();

        assert($nextStep instanceof HouseholdOnboardingStep, 'Rooms step must have a next step');

        return to_route($nextStep->routeName(), [
            'householdOnboarding' => $householdOnboarding->id,
        ]);
    }
}
