<?php

declare(strict_types=1);

use App\Enums\HouseholdType;

test('has all expected household type cases', function (): void {
    $cases = array_map(fn (HouseholdType $householdType) => $householdType->name, HouseholdType::cases());

    expect($cases)->toBe([
        'Solo',
        'Couple',
        'Family',
        'Roommates',
        'Vacation',
        'ShortTermRental',
    ]);
});

test('has correct integer values', function (): void {
    expect(HouseholdType::Solo->value)->toBe(1)
        ->and(HouseholdType::Couple->value)->toBe(2)
        ->and(HouseholdType::Family->value)->toBe(3)
        ->and(HouseholdType::Roommates->value)->toBe(4)
        ->and(HouseholdType::Vacation->value)->toBe(5)
        ->and(HouseholdType::ShortTermRental->value)->toBe(6);
});

test('translations exist for all cases', function (): void {
    foreach (HouseholdType::cases() as $type) {
        expect(__("enums.household_type.{$type->value}"))->not->toBe("enums.household_type.{$type->value}");
    }
});

test('label method returns translated value', function (): void {
    expect(HouseholdType::Solo->label())->toBe('Solo')
        ->and(HouseholdType::Couple->label())->toBe('Couple')
        ->and(HouseholdType::Family->label())->toBe('Family')
        ->and(HouseholdType::Roommates->label())->toBe('Roommates')
        ->and(HouseholdType::Vacation->label())->toBe('Vacation Home')
        ->and(HouseholdType::ShortTermRental->label())->toBe('Short-Term Rental');
});
