<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use App\Models\TaskTemplate;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TaskTemplate>
 */
final class TaskTemplateFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        return [
            'name' => fake()->words(3, true),
            'description' => fake()->optional()->sentence(),
            'icon' => fake()->optional()->randomElement(['🧹', '🧽', '🧺', '🗑️', '🧴']),
            'suggested_frequency' => fake()->randomElement(TaskFrequency::cases()),
            'estimated_minutes' => fake()->optional()->numberBetween(5, 120),
            'room_category' => fake()->optional()->randomElement(RoomCategory::cases()),
            'task_category' => fake()->optional()->randomElement(TaskCategory::cases()),
            'is_active' => fake()->boolean(90),
        ];
    }

    public function active(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_active' => true,
        ]);
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes): array => [
            'is_active' => false,
        ]);
    }

    public function cleaning(): static
    {
        return $this->state(fn (array $attributes): array => [
            'task_category' => TaskCategory::Cleaning,
            'icon' => '🧹',
        ]);
    }

    public function kitchen(): static
    {
        return $this->state(fn (array $attributes): array => [
            'room_category' => RoomCategory::Kitchen,
            'task_category' => TaskCategory::Cleaning,
        ]);
    }

    public function bathroom(): static
    {
        return $this->state(fn (array $attributes): array => [
            'room_category' => RoomCategory::Bathroom,
            'task_category' => TaskCategory::Cleaning,
        ]);
    }

    public function weekly(): static
    {
        return $this->state(fn (array $attributes): array => [
            'suggested_frequency' => TaskFrequency::Weekly,
        ]);
    }

    public function daily(): static
    {
        return $this->state(fn (array $attributes): array => [
            'suggested_frequency' => TaskFrequency::Daily,
        ]);
    }
}
