<?php

declare(strict_types=1);

use App\Enums\RoomCategory;
use App\Models\Household;
use App\Models\Room;

test('creates room with valid data',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'household_id' => $household->id,
            'name' => 'Kitchen',
            'room_category' => RoomCategory::Kitchen,
            'icon' => 'kitchen-icon',
            'sort_order' => 1,
        ]);

        expect($room->id)->toBeString()
            ->and($room->household_id)->toBe($household->id)
            ->and($room->name)->toBe('Kitchen')
            ->and($room->room_category)->toBe(RoomCategory::Kitchen)
            ->and($room->icon)->toBe('kitchen-icon')
            ->and($room->sort_order)->toBe(1);
    }
);

test('belongs to household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'household_id' => $household->id,
        ]);

        expect($room->household)->toBeInstanceOf(Household::class)
            ->and($room->household->id)->toBe($household->id);
    }
);

test('casts sort_order to integer',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'sort_order' => 5,
        ]);

        expect($room->sort_order)->toBeInt()
            ->and($room->sort_order)->toBe(5);
    }
);

test('allows nullable icon',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'icon' => null,
        ]);

        expect($room->icon)->toBeNull();
    }
);

test('factory creates room with household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly();

        expect($room->household_id)->toBeString()
            ->and($room->household)->toBeInstanceOf(Household::class);
    }
);

test('factory assigns default sort_order',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly();

        expect($room->sort_order)->toBe(0);
    }
);

test('casts room_category to RoomCategory enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'room_category' => RoomCategory::Bathroom,
        ]);

        expect($room->room_category)->toBeInstanceOf(RoomCategory::class)
            ->and($room->room_category)->toBe(RoomCategory::Bathroom);
    }
);

test('allows nullable room_category',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly([
            'room_category' => null,
        ]);

        expect($room->room_category)->toBeNull();
    }
);

test('factory creates kitchen room with kitchen state',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->kitchen()->createQuietly();

        expect($room->name)->toBe('Kitchen')
            ->and($room->room_category)->toBe(RoomCategory::Kitchen);
    }
);

test('factory creates bathroom room with bathroom state',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->bathroom()->createQuietly();

        expect($room->name)->toBe('Bathroom')
            ->and($room->room_category)->toBe(RoomCategory::Bathroom);
    }
);
