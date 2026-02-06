<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Data\NotificationPreferencesData;
use App\Models\User;
use App\Models\UserPreference;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<UserPreference>
 */
final class UserPreferenceFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'locale' => fake()->randomElement(['en', 'es', 'fr', 'de', 'pt']),
            'timezone' => fake()->timezone(),
            'notification_preferences' => NotificationPreferencesData::from([
                'email' => fake()->boolean(80),
                'push' => fake()->boolean(70),
                'in_app' => fake()->boolean(90),
                'task_reminders' => fake()->boolean(85),
                'task_assignments' => fake()->boolean(85),
            ]),
        ];
    }
}
