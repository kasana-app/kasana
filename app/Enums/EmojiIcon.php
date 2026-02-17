<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum EmojiIcon: string
{
    use HasTranslations;

    case Fire = 'fire';
    case Star = 'star';
    case Trophy = 'trophy';
    case Sparkles = 'sparkles';
    case Rocket = 'rocket';
    case Gem = 'gem';
    case Crown = 'crown';
    case Medal = 'medal';
    case Target = 'target';
    case Chart = 'chart';
    case Check = 'check';
    case Party = 'party';
    case Solo = 'solo';
    case Couple = 'couple';
    case Family = 'family';
    case Roommates = 'roommates';
    case Vacation = 'vacation';
    case ShortTermRental = 'short-term-rental';
    case House = 'house';
    case Townhouse = 'townhouse';
    case Studio = 'studio';
    case Apartment = 'apartment';
    case Dog = 'dog';
    case Cat = 'cat';
    case Bird = 'bird';
    case Paw = 'paw';
    case Man = 'man';
    case Woman = 'woman';
    case Child = 'child';
    case People = 'people';
    // Room Categories
    case Kitchen = 'kitchen';
    case Bathroom = 'bathroom';
    case Bedroom = 'bedroom';
    case LivingRoom = 'living-room';
    case Laundry = 'laundry';
    case General = 'general';
    case Outdoor = 'outdoor';
    case Pet = 'pet';
    case Balcony = 'balcony';
    case Garage = 'garage';
    case Office = 'office';
    case Garden = 'garden';
    case Pool = 'pool';
    case DiningRoom = 'dining-room';
    case Storage = 'storage';

    public function emoji(): string
    {
        return match ($this) {
            self::Fire => '🔥',
            self::Star => '⭐',
            self::Trophy => '🏆',
            self::Sparkles => '✨',
            self::Rocket => '🚀',
            self::Gem => '💎',
            self::Crown => '👑',
            self::Medal => '🏅',
            self::Target => '🎯',
            self::Chart => '📊',
            self::Check => '✅',
            self::Party => '🎉',
            self::Solo => '🧑',
            self::Couple => '💑',
            self::Family => '👨‍👩‍👧‍👦',
            self::Roommates => '👥',
            self::Vacation => '🏖️',
            self::ShortTermRental => '🔑',
            self::House => '🏡',
            self::Townhouse => '🏘️',
            self::Studio => '🏠',
            self::Apartment => '🏢',
            self::Dog => '🐕',
            self::Cat => '🐈',
            self::Bird => '🐦',
            self::Paw => '🐾',
            self::Man => '👨',
            self::Woman => '👩',
            self::Child => '👧',
            self::People => '👥',
            self::Kitchen => '🍳',
            self::Bathroom => '🚿',
            self::Bedroom => '🛏️',
            self::LivingRoom => '🛋️',
            self::Laundry => '👕',
            self::General => '🏠',
            self::Outdoor => '🌳',
            self::Pet => '🐾',
            self::Balcony => '🌿',
            self::Garage => '🚗',
            self::Office => '💼',
            self::Garden => '🌱',
            self::Pool => '🏊',
            self::DiningRoom => '🍽️',
            self::Storage => '📦',
        };
    }
}
