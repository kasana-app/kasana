<?php

declare(strict_types=1);

use App\Enums\EmojiIcon;

test('has all expected emoji icon cases', function (): void {
    $cases = EmojiIcon::cases();

    expect($cases)->toHaveCount(30)
        ->and($cases)->toContain(EmojiIcon::Fire)
        ->and($cases)->toContain(EmojiIcon::Star)
        ->and($cases)->toContain(EmojiIcon::Trophy)
        ->and($cases)->toContain(EmojiIcon::Solo)
        ->and($cases)->toContain(EmojiIcon::Family)
        ->and($cases)->toContain(EmojiIcon::House)
        ->and($cases)->toContain(EmojiIcon::Apartment);
});

test('has correct string values', function (): void {
    expect(EmojiIcon::Fire->value)->toBe('fire')
        ->and(EmojiIcon::Star->value)->toBe('star')
        ->and(EmojiIcon::Solo->value)->toBe('solo')
        ->and(EmojiIcon::Family->value)->toBe('family')
        ->and(EmojiIcon::ShortTermRental->value)->toBe('short-term-rental')
        ->and(EmojiIcon::House->value)->toBe('house')
        ->and(EmojiIcon::Apartment->value)->toBe('apartment');
});

test('emoji method returns correct emoji for all cases', function (): void {
    expect(EmojiIcon::Fire->emoji())->toBe('🔥')
        ->and(EmojiIcon::Star->emoji())->toBe('⭐')
        ->and(EmojiIcon::Trophy->emoji())->toBe('🏆')
        ->and(EmojiIcon::Sparkles->emoji())->toBe('✨')
        ->and(EmojiIcon::Rocket->emoji())->toBe('🚀')
        ->and(EmojiIcon::Gem->emoji())->toBe('💎')
        ->and(EmojiIcon::Crown->emoji())->toBe('👑')
        ->and(EmojiIcon::Medal->emoji())->toBe('🏅')
        ->and(EmojiIcon::Target->emoji())->toBe('🎯')
        ->and(EmojiIcon::Chart->emoji())->toBe('📊')
        ->and(EmojiIcon::Check->emoji())->toBe('✅')
        ->and(EmojiIcon::Party->emoji())->toBe('🎉')
        ->and(EmojiIcon::Solo->emoji())->toBe('🧑')
        ->and(EmojiIcon::Couple->emoji())->toBe('💑')
        ->and(EmojiIcon::Family->emoji())->toBe('👨‍👩‍👧‍👦')
        ->and(EmojiIcon::Roommates->emoji())->toBe('👥')
        ->and(EmojiIcon::Vacation->emoji())->toBe('🏖️')
        ->and(EmojiIcon::ShortTermRental->emoji())->toBe('🔑')
        ->and(EmojiIcon::House->emoji())->toBe('🏡')
        ->and(EmojiIcon::Townhouse->emoji())->toBe('🏘️')
        ->and(EmojiIcon::Studio->emoji())->toBe('🏠')
        ->and(EmojiIcon::Apartment->emoji())->toBe('🏢')
        ->and(EmojiIcon::Dog->emoji())->toBe('🐕')
        ->and(EmojiIcon::Cat->emoji())->toBe('🐈')
        ->and(EmojiIcon::Bird->emoji())->toBe('🐦')
        ->and(EmojiIcon::Paw->emoji())->toBe('🐾')
        ->and(EmojiIcon::Man->emoji())->toBe('👨')
        ->and(EmojiIcon::Woman->emoji())->toBe('👩')
        ->and(EmojiIcon::Child->emoji())->toBe('👧')
        ->and(EmojiIcon::People->emoji())->toBe('👥');
});

test('all cases have valid emoji return', function (): void {
    foreach (EmojiIcon::cases() as $icon) {
        $emoji = $icon->emoji();

        expect($emoji)->toBeString()
            ->and($emoji)->not->toBeEmpty()
            ->and(mb_strlen($emoji))->toBeGreaterThan(0);
    }
});

test('translations exist for all cases', function (): void {
    foreach (EmojiIcon::cases() as $icon) {
        $label = $icon->label();

        expect($label)->toBeString()
            ->and($label)->not->toBeEmpty();
    }
});

test('label method returns translated value', function (): void {
    expect(EmojiIcon::Fire->label())->toBeString()
        ->and(EmojiIcon::Family->label())->toBeString()
        ->and(EmojiIcon::House->label())->toBeString();
});
