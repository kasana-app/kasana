<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Household;
use App\Models\ScheduledTask;
use App\Models\TaskCompletion;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<TaskCompletion>
 */
final class TaskCompletionFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        return [
            'scheduled_task_id' => ScheduledTask::factory(),
            'completed_by' => User::factory(),
            'household_id' => Household::factory(),
            'notes' => fake()->optional()->sentence(),
            'rating' => fake()->optional()->numberBetween(1, 5),
            'completed_at' => fake()->dateTimeBetween('-30 days', 'now'),
        ];
    }

    public function withNotes(string $notes): static
    {
        return $this->state(fn (array $attributes): array => [
            'notes' => $notes,
        ]);
    }

    public function withRating(int $rating): static
    {
        return $this->state(fn (array $attributes): array => [
            'rating' => $rating,
        ]);
    }

    public function excellent(): static
    {
        return $this->state(fn (array $attributes): array => [
            'rating' => 5,
        ]);
    }

    public function poor(): static
    {
        return $this->state(fn (array $attributes): array => [
            'rating' => 1,
        ]);
    }

    public function completedToday(): static
    {
        return $this->state(fn (array $attributes): array => [
            'completed_at' => now(),
        ]);
    }
}
