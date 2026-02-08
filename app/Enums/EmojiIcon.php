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
        };
    }
}
