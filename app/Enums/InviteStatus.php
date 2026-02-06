<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum InviteStatus: int
{
    use HasTranslations;

    case Pending = 1;
    case Accepted = 2;
    case Expired = 3;
    case Cancelled = 4;
}
