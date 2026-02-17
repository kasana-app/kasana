<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\RoomCategory;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingRooms;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HouseholdOnboardingRooms>
 */
final class HouseholdOnboardingRoomsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'household_onboarding_id' => HouseholdOnboarding::factory(),
            'rooms' => [
                ['category' => RoomCategory::LivingRoom->value, 'name' => 'Living Room', 'quantity' => 1],
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
                ['category' => RoomCategory::Bathroom->value, 'name' => 'Bathroom', 'quantity' => 1],
                ['category' => RoomCategory::Bedroom->value, 'name' => 'Bedroom', 'quantity' => 1],
            ],
        ];
    }

    /**
     * Use a minimal single room setup.
     */
    public function minimal(): self
    {
        return $this->state(fn (array $attributes): array => [
            'rooms' => [
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
            ],
        ]);
    }

    /**
     * Use a large household setup with many rooms.
     */
    public function large(): self
    {
        return $this->state(fn (array $attributes): array => [
            'rooms' => [
                ['category' => RoomCategory::LivingRoom->value, 'name' => 'Living Room', 'quantity' => 1],
                ['category' => RoomCategory::Kitchen->value, 'name' => 'Kitchen', 'quantity' => 1],
                ['category' => RoomCategory::Bathroom->value, 'name' => 'Bathroom', 'quantity' => 3],
                ['category' => RoomCategory::Bedroom->value, 'name' => 'Bedroom', 'quantity' => 4],
                ['category' => RoomCategory::Outdoor->value, 'name' => 'Garage', 'quantity' => 1],
                ['category' => RoomCategory::Balcony->value, 'name' => 'Balcony', 'quantity' => 2],
            ],
        ]);
    }
}
