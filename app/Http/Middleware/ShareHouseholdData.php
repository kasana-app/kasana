<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Http\Resources\HouseholdResource;
use App\Models\User;
use App\Queries\HouseholdQuery;
use Closure;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

final readonly class ShareHouseholdData
{
    public function __construct(
        private HouseholdQuery $householdQuery,
    ) {}

    /**
     * Share household data globally with all Inertia responses.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user instanceof User) {
            Inertia::share([
                'household' => fn (): ?array => $this->getActiveHousehold($user),
                'households' => fn (): array => $this->getUserHouseholds($user),
            ]);
        }

        /** @var Response */
        return $next($request);
    }

    /**
     * @return array<int|string, mixed>|null
     */
    private function getActiveHousehold(User $user): ?array
    {
        $household = ($this->householdQuery)()
            ->forUser($user)
            ->active()
            ->first();

        if (! $household instanceof \App\Models\Household) {
            return null;
        }

        /** @var array<int|string, mixed> */
        return HouseholdResource::make($household)->resolve();
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private function getUserHouseholds(User $user): array
    {
        $households = ($this->householdQuery)()
            ->forUser($user)
            ->get();

        /** @var array<int, array<string, mixed>> */
        return HouseholdResource::collection($households)->resolve();
    }
}
