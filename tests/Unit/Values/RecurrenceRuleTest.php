<?php

declare(strict_types=1);

use App\Values\RecurrenceRule;
use Illuminate\Support\Facades\Date;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        Date::setTestNow('2024-01-01 10:00:00');
    });

test('creates interval recurrence rule',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(3, 'days');

        expect($recurrenceRule->toArray())->toBe([
            'type' => 'interval',
            'parameters' => [
                'interval' => 3,
                'unit' => 'days',
            ],
        ])
            ->and($recurrenceRule->describe())->toBe('Every 3 days');
    });

test('calculates next occurrence for daily interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'days');
        $next = $recurrenceRule->getNextOccurrence(Date::now());

        expect($next->toDateString())->toBe('2024-01-02');
    });

test('creates weekly recurrence rule',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::weekly([1, 3, 5]); // Mon, Wed, Fri

        expect($recurrenceRule->describe())->toBe('Weekly on Monday, Wednesday, Friday');
    });

test('creates monthly recurrence rule',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(15);

        expect($recurrenceRule->describe())->toBe('Monthly on the 15th');
    });

test('handles last day of month',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly('last');
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-15'));

        expect($next->toDateString())->toBe('2024-02-29'); // 2024 is a leap year
    });

test('creates rule from array',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'type' => 'interval',
            'parameters' => [
                'interval' => 2,
                'unit' => 'weeks',
            ],
        ];

        $recurrenceRule = RecurrenceRule::fromArray($data);

        expect($recurrenceRule->toArray())->toBe($data)
            ->and($recurrenceRule->describe())->toBe('Every 2 weeks');
    });

test('generates occurrences between dates',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(7, 'days');
        $occurrences = $recurrenceRule->getOccurrencesBetween(
            Date::parse('2024-01-01'),
            Date::parse('2024-01-31')
        );

        expect($occurrences)->toHaveCount(5)
            ->and($occurrences[0]->toDateString())->toBe('2024-01-01')
            ->and($occurrences[1]->toDateString())->toBe('2024-01-08')
            ->and($occurrences[2]->toDateString())->toBe('2024-01-15')
            ->and($occurrences[3]->toDateString())->toBe('2024-01-22')
            ->and($occurrences[4]->toDateString())->toBe('2024-01-29');
    });

test('describes daily interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'days');

        expect($recurrenceRule->describe())->toBe('Daily');
    });

test('describes weekly interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'weeks');

        expect($recurrenceRule->describe())->toBe('Weekly');
    });

test('describes monthly interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'months');

        expect($recurrenceRule->describe())->toBe('Monthly');
    });

test('describes monthly on first day',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly('first');

        expect($recurrenceRule->describe())->toBe('Monthly on the 1st');
    });

test('describes monthly on second day',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(2);

        expect($recurrenceRule->describe())->toBe('Monthly on the 2nd');
    });

test('describes monthly on third day',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(3);

        expect($recurrenceRule->describe())->toBe('Monthly on the 3rd');
    });

test('describes monthly with interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(15, 2);

        expect($recurrenceRule->describe())->toBe('Every 2 months on the 15th');
    });

test('describes weekly with interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::weekly([1], 2);

        expect($recurrenceRule->describe())->toBe('Every 2 weeks on Monday');
    });

test('calculates next occurrence for monthly with first',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly('first');
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-15'));

        expect($next->toDateString())->toBe('2024-02-01');
    });

test('calculates next occurrence for monthly with day exceeding month days',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(31);
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-15'));

        expect($next->toDateString())->toBe('2024-02-29'); // Feb only has 29 days in 2024
    });

test('throws exception for invalid unit in interval',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::interval(1, 'invalid');
    })->throws(InvalidArgumentException::class, 'Invalid unit: invalid');

test('throws exception for invalid day in weekly',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::weekly([0]);
    })->throws(InvalidArgumentException::class, 'Invalid day: 0. Days must be 1-7.');

test('throws exception for day greater than 7 in weekly',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::weekly([8]);
    })->throws(InvalidArgumentException::class, 'Invalid day: 8. Days must be 1-7.');

test('throws exception for invalid day in monthly',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::monthly(0);
    })->throws(InvalidArgumentException::class, 'Invalid day: 0');

test('throws exception for day greater than 31 in monthly',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::monthly(32);
    })->throws(InvalidArgumentException::class, 'Invalid day: 32');

test('throws exception for invalid string day in monthly',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::monthly('invalid');
    })->throws(InvalidArgumentException::class, 'Invalid day: invalid');

test('calculates next occurrence for monthly with negative one',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(-1);
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-15'));

        expect($next->toDateString())->toBe('2024-02-29'); // Feb last day in 2024
    });

test('describes monthly on last day with negative one',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::monthly(-1);

        expect($recurrenceRule->describe())->toBe('Monthly on the last day');
    });

test('calculates next occurrence for weekly interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'weeks');
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-01'));

        expect($next->toDateString())->toBe('2024-01-08');
    });

test('calculates next occurrence for monthly interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'months');
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-15'));

        expect($next->toDateString())->toBe('2024-02-15');
    });

test('calculates next occurrence for weekly with multi week interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::weekly([1], 2); // Every 2 weeks on Monday
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-01')); // 2024-01-01 is Monday

        expect($next->toDateString())->toBe('2024-01-15'); // 2 weeks later
    });

test('calculates next occurrence for weekly with single week interval',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::weekly([3]); // Every week on Wednesday
        $next = $recurrenceRule->getNextOccurrence(Date::parse('2024-01-01')); // 2024-01-01 is Monday

        expect($next->toDateString())->toBe('2024-01-03'); // Next Wednesday
    });

test('throws exception for invalid recurrence type',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::fromArray(['type' => 'invalid']);
    })->throws(InvalidArgumentException::class, 'Invalid recurrence type: invalid');

test('throws exception for invalid day value in monthly calculation',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::fromArray([
            'type' => 'monthly',
            'parameters' => ['day' => null, 'interval' => 1],
        ]);

        $recurrenceRule->getNextOccurrence(Date::parse('2024-01-01'));
    })->throws(InvalidArgumentException::class);

test('throws exception for non int non string day parameter',
    /**
     * @throws Throwable
     */
    function (): void {
        RecurrenceRule::fromArray([
            'type' => 'monthly',
            'parameters' => ['day' => [], 'interval' => 1],
        ]);
    })->throws(InvalidArgumentException::class);

test('uses default interval when not set for weekly',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::fromArray([
            'type' => 'weekly',
            'parameters' => ['days' => [1]],
        ]);

        expect($recurrenceRule->describe())->toBe('Weekly on Monday');
    });

test('throws exception for invalid string day value in monthly calculation',
    /**
     * @throws Throwable
     */
    function (): void {
        // Create a monthly rule with a string day that passes validation but fails calculation
        // This requires bypassing normal construction to set an edge case
        $reflection = new ReflectionClass(RecurrenceRule::class);
        $reflectionProperty = $reflection->getProperty('type');
        $parametersProperty = $reflection->getProperty('parameters');

        $recurrenceRule = $reflection->newInstanceWithoutConstructor();
        $reflectionProperty->setValue($recurrenceRule, 'monthly');
        $parametersProperty->setValue($recurrenceRule, ['day' => 'invalid_day', 'interval' => 1]);

        $recurrenceRule->getNextOccurrence(Date::parse('2024-01-01'));
    })->throws(InvalidArgumentException::class, 'Invalid day value: invalid_day');
