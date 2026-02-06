<?php

declare(strict_types=1);

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use App\Models\TaskTemplate;
use App\Queries\TaskTemplateQuery;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->query = new TaskTemplateQuery();
    }
);

test('active filters active templates',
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

test('inactive filters inactive templates',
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

test('byFrequency filters by suggested frequency',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byFrequency(TaskFrequency::Weekly)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('suggested_frequency')
            ->and($wheres[0]['value'])->toBe(TaskFrequency::Weekly);
    }
);

test('byRoomCategory filters by room category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byRoomCategory(RoomCategory::Kitchen)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('room_category')
            ->and($wheres[0]['value'])->toBe(RoomCategory::Kitchen);
    }
);

test('byTaskCategory filters by task category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byTaskCategory(TaskCategory::Cleaning)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('task_category')
            ->and($wheres[0]['value'])->toBe(TaskCategory::Cleaning);
    }
);

test('withRoomCategory filters templates with room category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withRoomCategory()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('room_category');
    }
);

test('withoutRoomCategory filters templates without room category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withoutRoomCategory()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Null')
            ->and($wheres[0]['column'])->toBe('room_category');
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

test('withEstimatedTime filters templates with estimated minutes',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withEstimatedTime()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('estimated_minutes');
    }
);

test('estimatedTimeUnder filters by maximum time',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->estimatedTimeUnder(30)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('estimated_minutes')
            ->and($wheres[0]['operator'])->toBe('<=')
            ->and($wheres[0]['value'])->toBe(30);
    }
);

test('estimatedTimeOver filters by minimum time',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->estimatedTimeOver(60)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('estimated_minutes')
            ->and($wheres[0]['operator'])->toBe('>=')
            ->and($wheres[0]['value'])->toBe(60);
    }
);

test('ordered sorts by name',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->ordered()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(1)
            ->and($orders[0]['column'])->toBe('name');
    }
);

test('chaining multiple filters',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()
            ->active()
            ->byRoomCategory(RoomCategory::Kitchen)
            ->byFrequency(TaskFrequency::Weekly)
            ->ordered()
            ->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(3)
            ->and($builder->getQuery()->orders)->toHaveCount(1);
    }
);

test('first returns single template',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly([
            'name' => 'Unique Template',
        ]);

        TaskTemplate::factory()->createQuietly([
            'name' => 'Another Template',
        ]);

        $result = ($this->query)()->search('Unique')->first();

        expect($result)->toBeInstanceOf(TaskTemplate::class)
            ->and($result->id)->toBe($template->id);
    }
);

test('get returns collection',
    /**
     * @throws Throwable
     */
    function (): void {
        TaskTemplate::factory()->count(3)->createQuietly([
            'is_active' => true,
        ]);

        $result = ($this->query)()->active()->get();

        expect($result)->toBeInstanceOf(Illuminate\Database\Eloquent\Collection::class)
            ->and($result)->toHaveCount(3);
    }
);

test('count returns number of results',
    /**
     * @throws Throwable
     */
    function (): void {
        TaskTemplate::factory()->count(5)->createQuietly([
            'task_category' => TaskCategory::Cleaning,
        ]);

        $count = ($this->query)()->byTaskCategory(TaskCategory::Cleaning)->count();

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
