<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\HomeType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHomeType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HouseholdOnboardingHomeType>
 */
final class HouseholdOnboardingHomeTypeFactory extends Factory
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
            'type' => fake()->randomElement(HomeType::cases()),
            'metadata' => null,
        ];
    }

    /**
     * Set the type to House.
     */
    public function house(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HomeType::House,
        ]);
    }

    /**
     * Set the type to Apartment.
     */
    public function apartment(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HomeType::Apartment,
        ]);
    }

    /**
     * Add metadata.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function withMetadata(array $metadata): self
    {
        return $this->state(fn (array $attributes): array => [
            'metadata' => $metadata,
        ]);
    }
}
