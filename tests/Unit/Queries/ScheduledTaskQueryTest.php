<?php

declare(strict_types=1);

use App\Enums\TaskFrequency;
use App\Enums\TaskTriggerEvent;
use App\Models\Household;
use App\Models\Room;
use App\Models\ScheduledTask;
use App\Models\TaskTemplate;
use App\Models\User;
use App\Queries\ScheduledTaskQuery;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->query = new ScheduledTaskQuery();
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

test('inRoom filters by room',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly();

        $builder = ($this->query)()->inRoom($room)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('room_id')
            ->and($wheres[0]['value'])->toBe($room->id);
    }
);

test('fromTemplate filters by task template',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly();

        $builder = ($this->query)()->fromTemplate($template)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('task_template_id')
            ->and($wheres[0]['value'])->toBe($template->id);
    }
);

test('assignedTo filters by assigned user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        $builder = ($this->query)()->assignedTo($user)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('assigned_to')
            ->and($wheres[0]['value'])->toBe($user->id);
    }
);

test('unassigned filters tasks without assignment',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->unassigned()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Null')
            ->and($wheres[0]['column'])->toBe('assigned_to');
    }
);

test('active filters active tasks',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->active()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('is_active')
            ->and($wheres[0]['value'])->toBeTrue();
    }
);

test('inactive filters inactive tasks',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->inactive()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('is_active')
            ->and($wheres[0]['value'])->toBeFalse();
    }
);

test('byFrequency filters by task frequency',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byFrequency(TaskFrequency::Weekly)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('frequency')
            ->and($wheres[0]['value'])->toBe(TaskFrequency::Weekly);
    }
);

test('withTriggerEvent filters tasks with trigger event',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withTriggerEvent()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('trigger_event');
    }
);

test('byTriggerEvent filters by specific trigger event',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byTriggerEvent(TaskTriggerEvent::GuestCheckin)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('trigger_event')
            ->and($wheres[0]['value'])->toBe(TaskTriggerEvent::GuestCheckin);
    }
);

test('due filters tasks due today or earlier',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->due()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('next_due_at')
            ->and($wheres[0]['operator'])->toBe('<=');
    }
);

test('overdue filters tasks due before today',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->overdue()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('next_due_at')
            ->and($wheres[0]['operator'])->toBe('<');
    }
);

test('dueWithin filters tasks due within days',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->dueWithin(7)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('next_due_at')
            ->and($wheres[0]['operator'])->toBe('<=');
    }
);

test('completed filters tasks with completion',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->completed()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('last_completed_at');
    }
);

test('notCompleted filters tasks without completion',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->notCompleted()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Null')
            ->and($wheres[0]['column'])->toBe('last_completed_at');
    }
);

test('withRotation filters tasks with rotation enabled',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withRotation()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('rotation_enabled')
            ->and($wheres[0]['value'])->toBeTrue();
    }
);

test('withoutRotation filters tasks with rotation disabled',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withoutRotation()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('rotation_enabled')
            ->and($wheres[0]['value'])->toBeFalse();
    }
);

test('search filters by name or description',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->search('clean')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Nested');
    }
);

test('orderByDueDate sorts by next_due_at',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->orderByDueDate()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(1)
            ->and($orders[0]['column'])->toBe('next_due_at');
    }
);

test('latest sorts by created_at desc',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->latest()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(1)
            ->and($orders[0]['column'])->toBe('created_at')
            ->and($orders[0]['direction'])->toBe('desc');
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

test('withRoom eager loads room',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withRoom()->builder();

        expect($builder->getEagerLoads())->toHaveKey('room');
    }
);

test('withTaskTemplate eager loads taskTemplate',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withTaskTemplate()->builder();

        expect($builder->getEagerLoads())->toHaveKey('taskTemplate');
    }
);

test('withAssignedTo eager loads assignedTo',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withAssignedTo()->builder();

        expect($builder->getEagerLoads())->toHaveKey('assignedTo');
    }
);

test('withCompletions eager loads completions',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withCompletions()->builder();

        expect($builder->getEagerLoads())->toHaveKey('completions');
    }
);

test('chaining multiple filters',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        $builder = ($this->query)()
            ->forHousehold($household)
            ->active()
            ->due()
            ->orderByDueDate()
            ->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(3)
            ->and($builder->getQuery()->orders)->toHaveCount(1);
    }
);

test('first returns single task',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'name' => 'Unique Task',
        ]);

        $result = ($this->query)()->search('Unique')->first();

        expect($result)->toBeInstanceOf(ScheduledTask::class)
            ->and($result->id)->toBe($task->id);
    }
);

test('get returns collection',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        ScheduledTask::factory()->count(3)->createQuietly([
            'household_id' => $household->id,
        ]);

        $result = ($this->query)()->forHousehold($household)->get();

        expect($result)->toBeInstanceOf(Illuminate\Database\Eloquent\Collection::class)
            ->and($result)->toHaveCount(3);
    }
);

test('count returns number of results',
    /**
     * @throws Throwable
     */
    function (): void {
        ScheduledTask::factory()->count(5)->createQuietly([
            'is_active' => true,
        ]);

        $count = ($this->query)()->active()->count();

        expect($count)->toBe(5);
    }
);

test('clone prevents builder sharing',
    /**
     * @throws Throwable
     */
    function (): void {
        $query1 = ($this->query)()->active();
        $query2 = ($this->query)()->inactive();

        $wheres1 = $query1->builder()->getQuery()->wheres;
        $wheres2 = $query2->builder()->getQuery()->wheres;

        expect($wheres1[0]['value'])->toBeTrue()
            ->and($wheres2[0]['value'])->toBeFalse();
    }
);
