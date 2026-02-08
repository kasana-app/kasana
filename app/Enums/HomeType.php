<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum HomeType: int
{
    use HasTranslations;

    case Apartment = 1;
    case House = 2;
    case Studio = 3;
    case Townhouse = 4;

    public function icon(): EmojiIcon
    {
        return match ($this) {
            self::Apartment => EmojiIcon::Apartment,
            self::House => EmojiIcon::House,
            self::Studio => EmojiIcon::Studio,
            self::Townhouse => EmojiIcon::Townhouse,
        };
    }
}
