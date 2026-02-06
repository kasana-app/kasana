<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum TaskCategory: int
{
    use HasTranslations;

    case Cleaning = 1;
    case Organizing = 2;
    case Maintenance = 3;
    case Pet = 4;
    case Shopping = 5;
    case Cooking = 6;
    case Laundry = 7;
    case Trash = 8;
    case Gardening = 9;
    case Childcare = 10;
    case Bills = 11;
    case General = 12;
    case GuestTurnover = 13;
    case PreArrival = 14;
    case PostDeparture = 15;
    case InventoryCheck = 16;
}
