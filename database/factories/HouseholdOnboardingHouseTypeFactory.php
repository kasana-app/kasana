<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\HouseholdType;
use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingHouseType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HouseholdOnboardingHouseType>
 */
final class HouseholdOnboardingHouseTypeFactory extends Factory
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
            'type' => fake()->randomElement(HouseholdType::cases()),
            'metadata' => null,
        ];
    }

    /**
     * Set type to Solo.
     */
    public function solo(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Solo,
        ]);
    }

    /**
     * Set type to Family.
     */
    public function family(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Family,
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
