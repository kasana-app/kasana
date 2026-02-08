<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum HouseholdType: int
{
    use HasTranslations;

    case Solo = 1;
    case Couple = 2;
    case Family = 3;
    case Roommates = 4;
    case Vacation = 5;
    case ShortTermRental = 6;

    public function icon(): EmojiIcon
    {
        return match ($this) {
            self::Solo => EmojiIcon::Solo,
            self::Couple => EmojiIcon::Couple,
            self::Family => EmojiIcon::Family,
            self::Roommates => EmojiIcon::Roommates,
            self::Vacation => EmojiIcon::Vacation,
            self::ShortTermRental => EmojiIcon::ShortTermRental,
        };
    }
}
