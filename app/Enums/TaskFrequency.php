<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum TaskFrequency: int
{
    use HasTranslations;

    case Daily = 1;
    case EveryOtherDay = 2;
    case TwiceWeekly = 3;
    case Weekly = 4;
    case Biweekly = 5;
    case Monthly = 6;
    case Quarterly = 7;
    case Yearly = 8;
    case Custom = 9;

    public function getDaysInterval(): ?int
    {
        return match ($this) {
            self::Daily => 1,
            self::EveryOtherDay => 2,
            self::TwiceWeekly => 3,
            self::Weekly => 7,
            self::Biweekly => 14,
            self::Monthly => 30,
            self::Quarterly => 90,
            self::Yearly => 365,
            self::Custom => null,
        };
    }
}
