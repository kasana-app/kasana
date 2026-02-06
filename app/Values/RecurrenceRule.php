<?php

declare(strict_types=1);

namespace App\Values;

use Carbon\CarbonInterface;
use Illuminate\Support\Facades\Date;
use InvalidArgumentException;
use Throwable;

final readonly class RecurrenceRule
{
    /**
     * @param  array<string, mixed>  $parameters
     */
    private function __construct(
        private string $type,
        private array $parameters,
    ) {
        $this->validate();
    }

    /**
     * @throws Throwable
     */
    public static function interval(int $interval, string $unit): self
    {
        throw_unless(in_array($unit, ['days', 'weeks', 'months']), InvalidArgumentException::class, "Invalid unit: {$unit}");

        return new self('interval', [
            'interval' => $interval,
            'unit' => $unit,
        ]);
    }

    /**
     * @param  array<int, int>  $days
     *
     * @throws Throwable
     */
    public static function weekly(array $days, int $interval = 1): self
    {
        // Validate days are 1-7
        foreach ($days as $day) {
            throw_if($day < 1 || $day > 7, InvalidArgumentException::class, "Invalid day: {$day}. Days must be 1-7.");
        }

        return new self('weekly', [
            'days' => array_unique($days),
            'interval' => $interval,
        ]);
    }

    /**
     * @throws Throwable
     */
    public static function monthly(int|string $day, int $interval = 1): self
    {
        throw_if(is_int($day) && ($day < 1 || $day > 31) && $day !== -1, InvalidArgumentException::class, "Invalid day: {$day}");

        throw_if(is_string($day) && ! in_array($day, ['last', 'first']), InvalidArgumentException::class, "Invalid day: {$day}");

        return new self('monthly', [
            'day' => $day,
            'interval' => $interval,
        ]);
    }

    /**
     * @param  array{type: string, parameters?: array<string, mixed>}  $data
     */
    public static function fromArray(array $data): self
    {
        return new self(
            $data['type'],
            $data['parameters'] ?? []
        );
    }

    /**
     * @return array{type: string, parameters: array<string, mixed>}
     */
    public function toArray(): array
    {
        return [
            'type' => $this->type,
            'parameters' => $this->parameters,
        ];
    }

    public function getNextOccurrence(CarbonInterface $from): CarbonInterface
    {
        $fromCarbon = Date::parse($from);

        return match ($this->type) {
            'interval' => $this->calculateIntervalNext($fromCarbon),
            'weekly' => $this->calculateWeeklyNext($fromCarbon),
            'monthly' => $this->calculateMonthlyNext($fromCarbon),
            default => throw new InvalidArgumentException("Unknown recurrence type: {$this->type}"),
        };
    }

    /**
     * @return array<int, CarbonInterface>
     */
    public function getOccurrencesBetween(CarbonInterface $start, CarbonInterface $end, int $limit = 100): array
    {
        $occurrences = [];
        $current = Date::parse($start);

        while ($current->lte($end) && count($occurrences) < $limit) {
            $occurrences[] = $current->copy();
            $current = $this->getNextOccurrence($current);
        }

        return $occurrences;
    }

    public function describe(): string
    {
        return match ($this->type) {
            'interval' => $this->describeInterval(),
            'weekly' => $this->describeWeekly(),
            'monthly' => $this->describeMonthly(),
            default => 'Custom schedule',
        };
    }

    private function getIntervalParam(): int
    {
        $value = $this->parameters['interval'] ?? throw new InvalidArgumentException('Missing interval parameter');

        throw_unless(is_int($value), InvalidArgumentException::class, 'Interval must be an integer');

        return $value;
    }

    private function getUnitParam(): string
    {
        $value = $this->parameters['unit'] ?? throw new InvalidArgumentException('Missing unit parameter');

        throw_unless(is_string($value), InvalidArgumentException::class, 'Unit must be a string');

        return $value;
    }

    /**
     * @return array<int, int>
     */
    private function getDaysParam(): array
    {
        $value = $this->parameters['days'] ?? throw new InvalidArgumentException('Missing days parameter');

        throw_unless(is_array($value), InvalidArgumentException::class, 'Days must be an array');

        /** @var array<int, int> $value - Needed for PHPStan type safety */
        return $value;
    }

    private function getDayParam(): int|string
    {
        $value = $this->parameters['day'] ?? throw new InvalidArgumentException('Missing day parameter');

        throw_if(! is_int($value) && ! is_string($value), InvalidArgumentException::class, 'Day must be an integer or string');

        return $value;
    }

    private function getIntervalParamWithDefault(int $default = 1): int
    {
        if (! isset($this->parameters['interval'])) {
            return $default;
        }

        $value = $this->parameters['interval'];

        throw_unless(is_int($value), InvalidArgumentException::class, 'Interval must be an integer');

        return $value;
    }

    private function calculateIntervalNext(CarbonInterface $from): CarbonInterface
    {
        $fromCarbon = Date::parse($from);
        $interval = $this->getIntervalParam();
        $unit = $this->getUnitParam();

        return match ($unit) {
            'days' => $fromCarbon->copy()->addDays($interval),
            'weeks' => $fromCarbon->copy()->addWeeks($interval),
            'months' => $fromCarbon->copy()->addMonths($interval),
            default => throw new InvalidArgumentException("Unknown unit: {$unit}"),
        };
    }

    private function calculateWeeklyNext(CarbonInterface $from): CarbonInterface
    {
        $fromCarbon = Date::parse($from);
        $days = $this->getDaysParam();
        $interval = $this->getIntervalParamWithDefault(1);

        if ($interval === 1) {
            // For single week intervals, just find the next matching day
            $next = $fromCarbon->copy()->addDay();

            while (! in_array($next->dayOfWeekIso, $days, true)) {
                $next = $next->addDay();
            }

            return $next;
        }

        // For multi-week intervals
        // Simply add the interval in weeks to find the next occurrence
        return $fromCarbon->copy()->addWeeks($interval);
    }

    private function calculateMonthlyNext(CarbonInterface $from): CarbonInterface
    {
        $fromCarbon = Date::parse($from);
        $day = $this->getDayParam();
        $interval = $this->getIntervalParamWithDefault(1);

        $next = $fromCarbon->copy()->addMonths($interval);

        if ($day === 'last' || $day === -1) {
            return $next->endOfMonth()->startOfDay();
        }
        if ($day === 'first') {
            return $next->startOfMonth();
        }

        if (is_int($day)) {
            return $next->day(min($day, $next->daysInMonth));
        }

        throw new InvalidArgumentException("Invalid day value: {$day}");
    }

    private function describeInterval(): string
    {
        $interval = $this->getIntervalParam();
        $unit = $this->getUnitParam();

        if ($interval === 1) {
            return match ($unit) {
                'days' => 'Daily',
                'weeks' => 'Weekly',
                'months' => 'Monthly',
                default => "Every {$unit}",
            };
        }

        return "Every {$interval} {$unit}";
    }

    private function describeWeekly(): string
    {
        $days = $this->getDaysParam();
        $interval = $this->getIntervalParamWithDefault(1);

        $dayNames = array_map(fn (int $day): string => Date::create()->startOfWeek()->addDays($day - 1)->format('l'), $days);
        $daysStr = implode(', ', $dayNames);

        if ($interval === 1) {
            return "Weekly on {$daysStr}";
        }

        return "Every {$interval} weeks on {$daysStr}";
    }

    private function describeMonthly(): string
    {
        $day = $this->getDayParam();
        $interval = $this->getIntervalParamWithDefault(1);

        $dayStr = match ($day) {
            'last', -1 => 'the last day',
            'first', 1 => 'the 1st',
            2 => 'the 2nd',
            3 => 'the 3rd',
            default => is_int($day) ? "the {$day}th" : $day,
        };

        if ($interval === 1) {
            return "Monthly on {$dayStr}";
        }

        return "Every {$interval} months on {$dayStr}";
    }

    private function validate(): void
    {
        match ($this->type) {
            'interval' => $this->validateInterval(),
            'weekly' => $this->validateWeekly(),
            'monthly' => $this->validateMonthly(),
            default => throw new InvalidArgumentException("Invalid recurrence type: {$this->type}"),
        };
    }

    private function validateInterval(): void
    {
        throw_if(! isset($this->parameters['interval']) || ! isset($this->parameters['unit']), InvalidArgumentException::class, 'Interval recurrence requires interval and unit parameters');

        $unit = $this->getUnitParam();
        throw_unless(in_array($unit, ['days', 'weeks', 'months'], true), InvalidArgumentException::class, "Invalid unit: {$unit}");

        $interval = $this->getIntervalParam();
        throw_if($interval < 1, InvalidArgumentException::class, 'Interval must be at least 1');
    }

    private function validateWeekly(): void
    {
        throw_if(! isset($this->parameters['days']) || ! is_array($this->parameters['days']), InvalidArgumentException::class, 'Weekly recurrence requires days parameter');

        $days = $this->getDaysParam();
        throw_if($days === [], InvalidArgumentException::class, 'Weekly recurrence requires at least one day');

        foreach ($days as $day) {
            throw_if($day < 1 || $day > 7, InvalidArgumentException::class, "Invalid day: {$day}. Days must be 1-7.");
        }

        if (isset($this->parameters['interval'])) {
            $interval = $this->getIntervalParamWithDefault(1);
            throw_if($interval < 1, InvalidArgumentException::class, 'Interval must be at least 1');
        }
    }

    private function validateMonthly(): void
    {
        throw_unless(isset($this->parameters['day']), InvalidArgumentException::class, 'Monthly recurrence requires day parameter');

        $day = $this->getDayParam(); // getDayParam() already validates type

        if (is_int($day)) {
            throw_if($day < -1 || $day > 31 || $day === 0, InvalidArgumentException::class, "Invalid day: {$day}");
        } else {
            // $day must be string at this point (validated by getDayParam)
            throw_unless(in_array($day, ['last', 'first'], true), InvalidArgumentException::class, "Invalid day: {$day}");
        }

        if (isset($this->parameters['interval'])) {
            $interval = $this->getIntervalParamWithDefault(1);
            throw_if($interval < 1, InvalidArgumentException::class, 'Interval must be at least 1');
        }
    }
}
