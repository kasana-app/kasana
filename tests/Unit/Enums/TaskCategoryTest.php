<?php

declare(strict_types=1);

use App\Enums\TaskCategory;

test('has all expected task category cases', function (): void {
    $cases = array_map(fn (TaskCategory $taskCategory) => $taskCategory->name, TaskCategory::cases());

    expect($cases)->toBe([
        'Cleaning',
        'Organizing',
        'Maintenance',
        'Pet',
        'Shopping',
        'Cooking',
        'Laundry',
        'Trash',
        'Gardening',
        'Childcare',
        'Bills',
        'General',
        'GuestTurnover',
        'PreArrival',
        'PostDeparture',
        'InventoryCheck',
    ]);
});

test('has correct integer values', function (): void {
    expect(TaskCategory::Cleaning->value)->toBe(1)
        ->and(TaskCategory::Organizing->value)->toBe(2)
        ->and(TaskCategory::Maintenance->value)->toBe(3)
        ->and(TaskCategory::Pet->value)->toBe(4)
        ->and(TaskCategory::Shopping->value)->toBe(5)
        ->and(TaskCategory::Cooking->value)->toBe(6)
        ->and(TaskCategory::Laundry->value)->toBe(7)
        ->and(TaskCategory::Trash->value)->toBe(8)
        ->and(TaskCategory::Gardening->value)->toBe(9)
        ->and(TaskCategory::Childcare->value)->toBe(10)
        ->and(TaskCategory::Bills->value)->toBe(11)
        ->and(TaskCategory::General->value)->toBe(12)
        ->and(TaskCategory::GuestTurnover->value)->toBe(13)
        ->and(TaskCategory::PreArrival->value)->toBe(14)
        ->and(TaskCategory::PostDeparture->value)->toBe(15)
        ->and(TaskCategory::InventoryCheck->value)->toBe(16);
});

test('translations exist for all cases', function (): void {
    foreach (TaskCategory::cases() as $category) {
        expect(__("enums.task_category.{$category->value}"))->not->toBe("enums.task_category.{$category->value}");
    }
});

test('label method returns translated value', function (): void {
    expect(TaskCategory::Cleaning->label())->toBe('Cleaning')
        ->and(TaskCategory::GuestTurnover->label())->toBe('Guest Turnover')
        ->and(TaskCategory::PreArrival->label())->toBe('Pre-Arrival')
        ->and(TaskCategory::PostDeparture->label())->toBe('Post-Departure')
        ->and(TaskCategory::InventoryCheck->label())->toBe('Inventory Check');
});
