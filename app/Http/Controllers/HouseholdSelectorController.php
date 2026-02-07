<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\SetActiveHousehold;
use App\Exceptions\UserDoesNotHaveAccessToHouseholdException;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

final readonly class HouseholdSelectorController
{
    public function index(Request $request): Response
    {
        // Households are already shared globally via ShareHouseholdData middleware
        return Inertia::render('household-selector/index', [
            'redirectAfter' => $request->query('redirect'),
        ]);
    }

    /**
     * @throws UserDoesNotHaveAccessToHouseholdException
     */
    public function update(
        Request $request,
        SetActiveHousehold $setActiveHousehold
    ): RedirectResponse {
        /** @var User $user */
        $user = $request->user();

        $householdId = $request->string('household_id')->toString();

        $setActiveHousehold->handle($user, $householdId);

        /** @var string $redirectTo */
        $redirectTo = $request->input('redirect_after') ?? route('dashboard');

        return redirect($redirectTo);
    }
}
