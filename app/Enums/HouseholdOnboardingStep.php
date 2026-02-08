<?php

declare(strict_types=1);

namespace App\Enums;

enum HouseholdOnboardingStep: string
{
    case Type = 'type';
    case Home = 'home';
}
