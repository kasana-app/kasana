<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\ScheduledTask;
use App\Models\TaskCompletion;
use App\Models\User;
use App\Queries\TaskCompletionQuery;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->query = new TaskCompletionQuery();
    }
);

test('forTask filters by scheduled task',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly();

        $builder = ($this->query)()->forTask($task)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('scheduled_task_id')
            ->and($wheres[0]['value'])->toBe($task->id);
    }
);

test('completedBy filters by user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $builder = ($this->query)()->completedBy($user)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('completed_by')
            ->and($wheres[0]['value'])->toBe($user->id);
    }
);

test('forHousehold filters by household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $builder = ($this->query)()->forHousehold($household)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('household_id')
            ->and($wheres[0]['value'])->toBe($household->id);
    }
);

test('withRating filters completions with rating',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withRating()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('rating');
    }
);

test('withoutRating filters completions without rating',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withoutRating()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Null')
            ->and($wheres[0]['column'])->toBe('rating');
    }
);

test('ratingAbove filters by minimum rating',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->ratingAbove(4)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('rating')
            ->and($wheres[0]['operator'])->toBe('>=')
            ->and($wheres[0]['value'])->toBe(4);
    }
);

test('ratingBelow filters by maximum rating',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->ratingBelow(2)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('rating')
            ->and($wheres[0]['operator'])->toBe('<=')
            ->and($wheres[0]['value'])->toBe(2);
    }
);

test('withNotes filters completions with notes',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withNotes()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('notes');
    }
);

test('completedAfter filters by date range start',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->completedAfter('2025-01-01')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('completed_at')
            ->and($wheres[0]['operator'])->toBe('>=')
            ->and($wheres[0]['value'])->toBe('2025-01-01');
    }
);

test('completedBefore filters by date range end',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->completedBefore('2025-12-31')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('completed_at')
            ->and($wheres[0]['operator'])->toBe('<=')
            ->and($wheres[0]['value'])->toBe('2025-12-31');
    }
);

test('completedToday filters completions from today',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->completedToday()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(2)
            ->and($wheres[0]['column'])->toBe('completed_at')
            ->and($wheres[1]['column'])->toBe('completed_at');
    }
);

test('withScheduledTask eager loads scheduledTask',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withScheduledTask()->builder();

        expect($builder->getEagerLoads())->toHaveKey('scheduledTask');
    }
);

test('withCompletedBy eager loads completedBy',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withCompletedBy()->builder();

        expect($builder->getEagerLoads())->toHaveKey('completedBy');
    }
);

test('withHousehold eager loads household',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withHousehold()->builder();

        expect($builder->getEagerLoads())->toHaveKey('household');
    }
);

test('latest sorts by completed_at desc',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->latest()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(1)
            ->and($orders[0]['column'])->toBe('completed_at')
            ->and($orders[0]['direction'])->toBe('desc');
    }
);

test('oldest sorts by completed_at asc',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->oldest()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(1)
            ->and($orders[0]['column'])->toBe('completed_at')
            ->and($orders[0]['direction'])->toBe('asc');
    }
);

test('chaining multiple filters',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $builder = ($this->query)()
            ->completedBy($user)
            ->withRating()
            ->latest()
            ->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(2)
            ->and($builder->getQuery()->orders)->toHaveCount(1);
    }
);

test('first returns single completion',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->createQuietly([
            'rating' => 5,
        ]);

        $result = ($this->query)()->ratingAbove(5)->first();

        expect($result)->toBeInstanceOf(TaskCompletion::class)
            ->and($result->id)->toBe($completion->id);
    }
);

test('get returns collection',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        TaskCompletion::factory()->count(3)->createQuietly([
            'completed_by' => $user->id,
        ]);

        $result = ($this->query)()->completedBy($user)->get();

        expect($result)->toBeInstanceOf(Illuminate\Database\Eloquent\Collection::class)
            ->and($result)->toHaveCount(3);
    }
);

test('count returns number of results',
    /**
     * @throws Throwable
     */
    function (): void {
        TaskCompletion::factory()->count(4)->createQuietly([
            'rating' => 5,
        ]);

        $count = ($this->query)()->ratingAbove(5)->count();

        expect($count)->toBe(4);
    }
);

test('clone prevents builder sharing',
    /**
     * @throws Throwable
     */
    function (): void {
        $query1 = ($this->query)()->withRating();
        $query2 = ($this->query)()->withoutRating();

        $wheres1 = $query1->builder()->getQuery()->wheres;
        $wheres2 = $query2->builder()->getQuery()->wheres;

        expect($wheres1[0]['type'])->toBe('NotNull')
            ->and($wheres2[0]['type'])->toBe('Null');
    }
);
