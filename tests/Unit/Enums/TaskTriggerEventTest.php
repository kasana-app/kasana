<?php

declare(strict_types=1);

use App\Enums\TaskTriggerEvent;

test('has all expected task trigger event cases', function (): void {
    $cases = array_map(fn (TaskTriggerEvent $taskTriggerEvent) => $taskTriggerEvent->name, TaskTriggerEvent::cases());

    expect($cases)->toBe([
        'Manual',
        'GuestCheckout',
        'GuestCheckin',
        'PropertyVacant',
        'PropertyOccupied',
        'SeasonStart',
        'SeasonEnd',
    ]);
});

test('has correct integer values', function (): void {
    expect(TaskTriggerEvent::Manual->value)->toBe(1)
        ->and(TaskTriggerEvent::GuestCheckout->value)->toBe(2)
        ->and(TaskTriggerEvent::GuestCheckin->value)->toBe(3)
        ->and(TaskTriggerEvent::PropertyVacant->value)->toBe(4)
        ->and(TaskTriggerEvent::PropertyOccupied->value)->toBe(5)
        ->and(TaskTriggerEvent::SeasonStart->value)->toBe(6)
        ->and(TaskTriggerEvent::SeasonEnd->value)->toBe(7);
});

test('translations exist for all cases', function (): void {
    foreach (TaskTriggerEvent::cases() as $event) {
        expect(__("enums.task_trigger_event.{$event->value}"))->not->toBe("enums.task_trigger_event.{$event->value}");
    }
});

test('label method returns translated value', function (): void {
    expect(TaskTriggerEvent::Manual->label())->toBe('Manual')
        ->and(TaskTriggerEvent::GuestCheckout->label())->toBe('Guest Checkout')
        ->and(TaskTriggerEvent::GuestCheckin->label())->toBe('Guest Check-in')
        ->and(TaskTriggerEvent::PropertyVacant->label())->toBe('Property Vacant')
        ->and(TaskTriggerEvent::PropertyOccupied->label())->toBe('Property Occupied')
        ->and(TaskTriggerEvent::SeasonStart->label())->toBe('Season Start')
        ->and(TaskTriggerEvent::SeasonEnd->label())->toBe('Season End');
});
