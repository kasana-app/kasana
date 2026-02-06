<?php

declare(strict_types=1);

use App\Enums\RoomCategory;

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
        ->and(RoomCategory::Balcony->value)->toBe(9);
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
        ->and(RoomCategory::Balcony->label())->toBe('Balcony');
});
