<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\RoomCategory;
use App\Models\Household;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<\App\Models\Room>
 */
final class RoomFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $roomNames = [
            'Kitchen',
            'Living Room',
            'Master Bedroom',
            'Bedroom',
            'Bathroom',
            'Guest Room',
            'Office',
            'Laundry Room',
            'Garage',
            'Basement',
            'Attic',
            'Dining Room',
            'Hallway',
            'Balcony',
            'Patio',
        ];

        return [
            'household_id' => Household::factory(),
            'name' => fake()->randomElement($roomNames),
            'room_category' => fake()->randomElement(RoomCategory::cases()),
            'icon' => null,
            'sort_order' => 0,
        ];
    }

    public function kitchen(): self
    {
        return $this->state(fn (array $attributes): array => [
            'name' => 'Kitchen',
            'room_category' => RoomCategory::Kitchen,
        ]);
    }

    public function bathroom(): self
    {
        return $this->state(fn (array $attributes): array => [
            'name' => 'Bathroom',
            'room_category' => RoomCategory::Bathroom,
        ]);
    }

    public function bedroom(): self
    {
        return $this->state(fn (array $attributes): array => [
            'name' => 'Bedroom',
            'room_category' => RoomCategory::Bedroom,
        ]);
    }

    public function livingRoom(): self
    {
        return $this->state(fn (array $attributes): array => [
            'name' => 'Living Room',
            'room_category' => RoomCategory::LivingRoom,
        ]);
    }
}
