<?php

declare(strict_types=1);

use App\Enums\EmojiIcon;
use App\Enums\RoomCategory;

test('icon method returns correct emoji icon for each category', function (): void {
    expect(RoomCategory::Kitchen->icon())->toBe(EmojiIcon::Kitchen)
        ->and(RoomCategory::Bathroom->icon())->toBe(EmojiIcon::Bathroom)
        ->and(RoomCategory::Bedroom->icon())->toBe(EmojiIcon::Bedroom)
        ->and(RoomCategory::LivingRoom->icon())->toBe(EmojiIcon::LivingRoom)
        ->and(RoomCategory::Laundry->icon())->toBe(EmojiIcon::Laundry)
        ->and(RoomCategory::General->icon())->toBe(EmojiIcon::General)
        ->and(RoomCategory::Outdoor->icon())->toBe(EmojiIcon::Outdoor)
        ->and(RoomCategory::Pet->icon())->toBe(EmojiIcon::Pet)
        ->and(RoomCategory::Balcony->icon())->toBe(EmojiIcon::Balcony)
        ->and(RoomCategory::Garage->icon())->toBe(EmojiIcon::Garage)
        ->and(RoomCategory::Office->icon())->toBe(EmojiIcon::Office)
        ->and(RoomCategory::Garden->icon())->toBe(EmojiIcon::Garden)
        ->and(RoomCategory::Pool->icon())->toBe(EmojiIcon::Pool)
        ->and(RoomCategory::DiningRoom->icon())->toBe(EmojiIcon::DiningRoom)
        ->and(RoomCategory::Storage->icon())->toBe(EmojiIcon::Storage);
});

test('has all expected room category cases', function (): void {
    $cases = array_map(fn (RoomCategory $roomCategory) => $roomCategory->name, RoomCategory::cases());

    expect($cases)->toBe([
        'Kitchen',
        'Bathroom',
        'Bedroom',
        'LivingRoom',
        'Laundry',
        'General',
        'Outdoor',
        'Pet',
        'Balcony',
        'Garage',
        'Office',
        'Garden',
        'Pool',
        'DiningRoom',
        'Storage',
    ]);
});

test('has correct integer values', function (): void {
    expect(RoomCategory::Kitchen->value)->toBe(1)
        ->and(RoomCategory::Bathroom->value)->toBe(2)
        ->and(RoomCategory::Bedroom->value)->toBe(3)
        ->and(RoomCategory::LivingRoom->value)->toBe(4)
        ->and(RoomCategory::Laundry->value)->toBe(5)
        ->and(RoomCategory::General->value)->toBe(6)
        ->and(RoomCategory::Outdoor->value)->toBe(7)
        ->and(RoomCategory::Pet->value)->toBe(8)
        ->and(RoomCategory::Balcony->value)->toBe(9)
        ->and(RoomCategory::Garage->value)->toBe(10)
        ->and(RoomCategory::Office->value)->toBe(11)
        ->and(RoomCategory::Garden->value)->toBe(12)
        ->and(RoomCategory::Pool->value)->toBe(13)
        ->and(RoomCategory::DiningRoom->value)->toBe(14)
        ->and(RoomCategory::Storage->value)->toBe(15);
});

test('translations exist for all cases', function (): void {
    foreach (RoomCategory::cases() as $category) {
        expect(__("enums.room_category.{$category->value}"))->not->toBe("enums.room_category.{$category->value}");
    }
});

test('label method returns translated value', function (): void {
    expect(RoomCategory::Kitchen->label())->toBe('Kitchen')
        ->and(RoomCategory::Bathroom->label())->toBe('Bathroom')
        ->and(RoomCategory::Bedroom->label())->toBe('Bedroom')
        ->and(RoomCategory::LivingRoom->label())->toBe('Living Room')
        ->and(RoomCategory::Laundry->label())->toBe('Laundry')
        ->and(RoomCategory::General->label())->toBe('General')
        ->and(RoomCategory::Outdoor->label())->toBe('Outdoor')
        ->and(RoomCategory::Pet->label())->toBe('Pet Area')
        ->and(RoomCategory::Balcony->label())->toBe('Balcony')
        ->and(RoomCategory::Garage->label())->toBe('Garage')
        ->and(RoomCategory::Office->label())->toBe('Office')
        ->and(RoomCategory::Garden->label())->toBe('Garden')
        ->and(RoomCategory::Pool->label())->toBe('Pool')
        ->and(RoomCategory::DiningRoom->label())->toBe('Dining Room')
        ->and(RoomCategory::Storage->label())->toBe('Storage');
});
