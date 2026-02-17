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
    case Garage = 10;
    case Office = 11;
    case Garden = 12;
    case Pool = 13;
    case DiningRoom = 14;
    case Storage = 15;

    public function icon(): EmojiIcon
    {
        return match ($this) {
            self::Kitchen => EmojiIcon::Kitchen,
            self::Bathroom => EmojiIcon::Bathroom,
            self::Bedroom => EmojiIcon::Bedroom,
            self::LivingRoom => EmojiIcon::LivingRoom,
            self::Laundry => EmojiIcon::Laundry,
            self::General => EmojiIcon::General,
            self::Outdoor => EmojiIcon::Outdoor,
            self::Pet => EmojiIcon::Pet,
            self::Balcony => EmojiIcon::Balcony,
            self::Garage => EmojiIcon::Garage,
            self::Office => EmojiIcon::Office,
            self::Garden => EmojiIcon::Garden,
            self::Pool => EmojiIcon::Pool,
            self::DiningRoom => EmojiIcon::DiningRoom,
            self::Storage => EmojiIcon::Storage,
        };
    }
}
