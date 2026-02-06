<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum RoomCategory: int
{
    use HasTranslations;

    case Kitchen = 1;
    case Bathroom = 2;
    case Bedroom = 3;
    case LivingRoom = 4;
    case Laundry = 5;
    case General = 6;
    case Outdoor = 7;
    case Pet = 8;
    case Balcony = 9;
}
