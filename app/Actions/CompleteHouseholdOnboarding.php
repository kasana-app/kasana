<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\HouseholdOnboarding;
use Illuminate\Support\Facades\DB;
use Throwable;

final readonly class CompleteHouseholdOnboarding
{
    /**
     * @throws Throwable
     */
    public function handle(HouseholdOnboarding $householdOnboarding): HouseholdOnboarding
    {
        /** @var HouseholdOnboarding */
        return DB::transaction(function () use ($householdOnboarding): HouseholdOnboarding {
            $householdOnboarding->update(['completed_at' => now()]);

            /** @var HouseholdOnboarding */
            return $householdOnboarding->fresh();
        });
    }
}
