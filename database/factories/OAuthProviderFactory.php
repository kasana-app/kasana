<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\OAuthProvider;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<OAuthProvider>
 */
final class OAuthProviderFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'provider' => 'google',
            'provider_id' => 'google-'.fake()->uuid(),
            'avatar' => 'avatars/'.fake()->uuid().'.jpg',
        ];
    }

    public function google(): static
    {
        return $this->state(fn (array $attributes): array => [
            'provider' => 'google',
            'provider_id' => 'google-'.fake()->uuid(),
        ]);
    }

    public function apple(): static
    {
        return $this->state(fn (array $attributes): array => [
            'provider' => 'apple',
            'provider_id' => 'apple-'.fake()->uuid(),
        ]);
    }
}
