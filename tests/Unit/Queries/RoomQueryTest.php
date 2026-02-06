<?php

declare(strict_types=1);

use App\Enums\RoomCategory;
use App\Models\Household;
use App\Models\Room;
use App\Queries\RoomQuery;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->query = new RoomQuery();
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
            ->and($wheres[0]['type'])->toBe('Basic')
            ->and($wheres[0]['column'])->toBe('household_id')
            ->and($wheres[0]['value'])->toBe($household->id);
    }
);

test('byCategory filters by room category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byCategory(RoomCategory::Kitchen)->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('room_category')
            ->and($wheres[0]['value'])->toBe(RoomCategory::Kitchen);
    }
);

test('withCategory filters rooms with category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withCategory()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('NotNull')
            ->and($wheres[0]['column'])->toBe('room_category');
    }
);

test('withoutCategory filters rooms without category',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->withoutCategory()->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['type'])->toBe('Null')
            ->and($wheres[0]['column'])->toBe('room_category');
    }
);

test('byName filters by exact name',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->byName('Kitchen')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('name')
            ->and($wheres[0]['value'])->toBe('Kitchen');
    }
);

test('search filters by partial name',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->search('bed')->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(1)
            ->and($wheres[0]['column'])->toBe('name')
            ->and($wheres[0]['operator'])->toBe('like')
            ->and($wheres[0]['value'])->toBe('%bed%');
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

test('ordered sorts by sort_order then name',
    /**
     * @throws Throwable
     */
    function (): void {
        $builder = ($this->query)()->ordered()->builder();

        $orders = $builder->getQuery()->orders;

        expect($orders)->toHaveCount(2)
            ->and($orders[0]['column'])->toBe('sort_order')
            ->and($orders[1]['column'])->toBe('name');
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
            ->byCategory(RoomCategory::Kitchen)
            ->ordered()
            ->builder();

        $wheres = $builder->getQuery()->wheres;

        expect($wheres)->toHaveCount(2)
            ->and($builder->getQuery()->orders)->toHaveCount(2);
    }
);

test('first returns single room',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'name' => 'Unique Room',
        ]);

        $result = ($this->query)()->byName('Unique Room')->first();

        expect($result)->toBeInstanceOf(Room::class)
            ->and($result->id)->toBe($room->id);
    }
);

test('get returns collection',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        Room::factory()->count(3)->createQuietly([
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
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        Room::factory()->count(4)->createQuietly([
            'household_id' => $household->id,
        ]);

        $count = ($this->query)()->forHousehold($household)->count();

        expect($count)->toBe(4);
    }
);

test('clone prevents builder sharing',
    /**
     * @throws Throwable
     */
    function (): void {
        $query1 = ($this->query)()->byCategory(RoomCategory::Kitchen);
        $query2 = ($this->query)()->byCategory(RoomCategory::Bathroom);

        $wheres1 = $query1->builder()->getQuery()->wheres;
        $wheres2 = $query2->builder()->getQuery()->wheres;

        expect($wheres1[0]['value'])->toBe(RoomCategory::Kitchen)
            ->and($wheres2[0]['value'])->toBe(RoomCategory::Bathroom);
    }
);
