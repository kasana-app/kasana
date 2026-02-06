<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\TaskFrequency;
use App\Enums\TaskTriggerEvent;
use App\Models\Household;
use App\Models\Room;
use App\Models\ScheduledTask;
use App\Models\TaskTemplate;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ScheduledTask>
 */
final class ScheduledTaskFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        return [
            'household_id' => Household::factory(),
            'room_id' => fake()->optional()->randomElement([Room::factory(), null]),
            'task_template_id' => fake()->optional()->randomElement([TaskTemplate::factory(), null]),
            'assigned_to' => fake()->optional()->randomElement([User::factory(), null]),
            'name' => fake()->words(3, true),
            'description' => fake()->optional()->sentence(),
            'frequency' => fake()->randomElement(TaskFrequency::cases()),
            'recurrence_rule' => null,
            'estimated_minutes' => fake()->optional()->numberBetween(5, 120),
            'next_due_at' => fake()->dateTimeBetween('now', '+30 days'),
            'last_completed_at' => fake()->optional()->dateTimeBetween('-30 days', 'now'),
            'rotation_enabled' => fake()->boolean(30),
            'rotation_members' => null,
            'rotation_index' => 0,
            'trigger_event' => fake()->optional()->randomElement(TaskTriggerEvent::cases()),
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

    public function weekly(): static
    {
        return $this->state(fn (array $attributes): array => [
            'frequency' => TaskFrequency::Weekly,
            'next_due_at' => now()->addWeek(),
        ]);
    }

    public function daily(): static
    {
        return $this->state(fn (array $attributes): array => [
            'frequency' => TaskFrequency::Daily,
            'next_due_at' => now()->addDay(),
        ]);
    }

    public function overdue(): static
    {
        return $this->state(fn (array $attributes): array => [
            'next_due_at' => now()->subDays(5),
            'is_active' => true,
        ]);
    }

    public function withRotation(): static
    {
        return $this->state(fn (array $attributes): array => [
            'rotation_enabled' => true,
            'rotation_members' => [
                User::factory()->create()->id,
                User::factory()->create()->id,
                User::factory()->create()->id,
            ],
            'rotation_index' => 0,
        ]);
    }

    public function assigned(User $user): static
    {
        return $this->state(fn (array $attributes): array => [
            'assigned_to' => $user->id,
        ]);
    }

    public function inRoom(Room $room): static
    {
        return $this->state(fn (array $attributes): array => [
            'room_id' => $room->id,
        ]);
    }
}
