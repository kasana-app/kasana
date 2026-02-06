<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum TaskTriggerEvent: int
{
    use HasTranslations;

    case Manual = 1;
    case GuestCheckout = 2;
    case GuestCheckin = 3;
    case PropertyVacant = 4;
    case PropertyOccupied = 5;
    case SeasonStart = 6;
    case SeasonEnd = 7;
}
