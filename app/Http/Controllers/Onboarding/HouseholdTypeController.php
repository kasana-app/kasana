<?php

declare(strict_types=1);

namespace App\Http\Controllers\Onboarding;

use Inertia\Inertia;
use Inertia\Response;

final readonly class HouseholdTypeController
{
    public function create(): Response
    {
        return Inertia::render('onboarding-household-type/create');
    }
}
