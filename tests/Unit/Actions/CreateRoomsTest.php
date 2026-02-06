<?php

declare(strict_types=1);

use App\Actions\CreateRooms;
use App\Enums\RoomCategory;
use App\Models\Household;
use App\Models\Room;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $this->household = Household::factory()->createQuietly();

        /** @var CreateRooms $action */
        $this->action = app(CreateRooms::class);
    }
);

test('creates standard rooms',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, []);

        expect($rooms)->toHaveCount(3)
            ->and($rooms->pluck('name')->toArray())->toBe([
                'Kitchen',
                'Living Room',
                'Laundry',
            ])
            ->and($rooms->pluck('room_category')->toArray())->toBe([
                RoomCategory::Kitchen,
                RoomCategory::LivingRoom,
                RoomCategory::Laundry,
            ]);
    }
);

test('creates bedrooms based on count',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, ['bedrooms' => 2]);

        expect($rooms)->toHaveCount(5) // 3 standard + 2 bedrooms
            ->and($rooms->where('room_category', RoomCategory::Bedroom)->count())->toBe(2)
            ->and($rooms->where('room_category', RoomCategory::Bedroom)->pluck('name')->toArray())->toBe([
                'Bedroom',
                'Bedroom 2',
            ]);
    }
);

test('creates bathrooms based on count',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, ['bathrooms' => 3]);

        expect($rooms)->toHaveCount(6) // 3 standard + 3 bathrooms
            ->and($rooms->where('room_category', RoomCategory::Bathroom)->count())->toBe(3)
            ->and($rooms->where('room_category', RoomCategory::Bathroom)->pluck('name')->toArray())->toBe([
                'Bathroom',
                'Bathroom 2',
                'Bathroom 3',
            ]);
    }
);

test('creates pet care room when pets exist',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, [
            'pets' => ['dogs' => 2, 'cats' => 1],
        ]);

        expect($rooms)->toHaveCount(4) // 3 standard + 1 pet
            ->and($rooms->where('name', 'Pet Care')->count())->toBe(1)
            ->and($rooms->where('room_category', RoomCategory::Pet)->count())->toBe(1);
    }
);

test('does not create pet care room when no pets',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, [
            'pets' => ['dogs' => 0, 'cats' => 0],
        ]);

        expect($rooms)->toHaveCount(3) // Only 3 standard rooms
            ->and($rooms->where('name', 'Pet Care')->count())->toBe(0);
    }
);

test('handles zero bedrooms',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, ['bedrooms' => 0]);

        expect($rooms)->toHaveCount(3) // Only 3 standard rooms
            ->and($rooms->where('room_category', RoomCategory::Bedroom)->count())->toBe(0);
    }
);

test('creates all rooms for complete household',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, [
            'bedrooms' => 3,
            'bathrooms' => 2,
            'pets' => ['dogs' => 1],
        ]);

        expect($rooms)->toHaveCount(9) // 3 standard + 3 bedrooms + 2 bathrooms + 1 pet
            ->and($rooms->pluck('room_category')->unique()->count())->toBe(6); // 6 different categories
    }
);

test('persists all rooms to database',
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action->handle($this->household, [
            'bedrooms' => 2,
            'bathrooms' => 1,
        ]);

        $savedRooms = Room::query()->where('household_id', $this->household->id)->get();

        expect($savedRooms)->toHaveCount(6); // 3 standard + 2 bedrooms + 1 bathroom
    }
);

test('all rooms have icons',
    /**
     * @throws Throwable
     */
    function (): void {
        $rooms = $this->action->handle($this->household, [
            'bedrooms' => 1,
            'bathrooms' => 1,
            'pets' => ['cats' => 1],
        ]);

        expect($rooms->every(fn (Room $room) => ! empty($room->icon)))->toBeTrue();
    }
);
