<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Actions\ResumeOrStartHouseholdOnboarding;
use App\Actions\SetActiveHousehold;
use App\Exceptions\UserDoesNotHaveAccessToHouseholdException;
use App\Models\User;
use App\Queries\HouseholdQuery;
use Closure;
use Illuminate\Contracts\Session\Session;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

final readonly class EnsureHouseholdSelected
{
    public function __construct(
        private SetActiveHousehold $setActiveHousehold,
        private HouseholdQuery $householdQuery,
        private Session $session,
        private ResumeOrStartHouseholdOnboarding $resumeOrStartHouseholdOnboarding
    ) {}

    /**
     * @throws UserDoesNotHaveAccessToHouseholdException
     */
    public function handle(Request $request, Closure $next): Response
    {
        /** @var User $user */
        $user = $request->user();

        /** @var string|null $householdId */
        $householdId = $this->session->get('active_household_id');

        if ($householdId !== null) {
            if ($this->householdQuery->userHasAccess($user, $householdId)) {
                /** @var Response */
                return $next($request);
            }

            $this->session->forget('active_household_id');
        }

        // Check database active_household_id (ensure the attribute is loaded)
        $user->loadMissing([]);
        $activeHouseholdId = $user->active_household_id;

        if ($activeHouseholdId !== null) {
            if ($this->householdQuery->userHasAccess($user, $activeHouseholdId)) {
                $this->session->put('active_household_id', $activeHouseholdId);

                /** @var Response */
                return $next($request);
            }

            $user->update(['active_household_id' => null]);
        }

        $householdCount = $user->households()->count();

        if ($householdCount === 0) {
            $onboarding = $this->resumeOrStartHouseholdOnboarding->handle($user);
            $nextStep = $onboarding->current_step->next();

            assert($nextStep !== null, 'Onboarding current step must have a next step');

            return to_route($nextStep->routeName(), [
                'householdOnboarding' => $onboarding->id,
            ]);
        }

        if ($householdCount === 1) {
            $household = $user->households()->first();

            if ($household) {
                $this->setActiveHousehold->handle($user, $household->id);

                /** @var Response */
                return $next($request);
            }
        }

        return to_route('households.select', [
            'redirect' => $request->fullUrl(),
        ]);
    }
}
