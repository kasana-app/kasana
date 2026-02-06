<?php

declare(strict_types=1);

use App\Enums\TaskFrequency;

test('gets days interval for daily', function (): void {
    expect(TaskFrequency::Daily->getDaysInterval())->toBe(1);
});

test('gets days interval for every other day', function (): void {
    expect(TaskFrequency::EveryOtherDay->getDaysInterval())->toBe(2);
});

test('gets days interval for twice weekly', function (): void {
    expect(TaskFrequency::TwiceWeekly->getDaysInterval())->toBe(3);
});

test('gets days interval for weekly', function (): void {
    expect(TaskFrequency::Weekly->getDaysInterval())->toBe(7);
});

test('gets days interval for biweekly', function (): void {
    expect(TaskFrequency::Biweekly->getDaysInterval())->toBe(14);
});

test('gets days interval for monthly', function (): void {
    expect(TaskFrequency::Monthly->getDaysInterval())->toBe(30);
});

test('gets days interval for quarterly', function (): void {
    expect(TaskFrequency::Quarterly->getDaysInterval())->toBe(90);
});

test('gets days interval for yearly', function (): void {
    expect(TaskFrequency::Yearly->getDaysInterval())->toBe(365);
});

test('gets null for custom frequency', function (): void {
    expect(TaskFrequency::Custom->getDaysInterval())->toBeNull();
});
