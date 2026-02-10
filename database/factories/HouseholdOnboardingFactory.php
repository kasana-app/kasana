<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HouseholdOnboarding>
 */
final class HouseholdOnboardingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'current_step' => fake()->randomElement(HouseholdOnboardingStep::cases()),
            'completed_at' => null,
        ];
    }

    /**
     * Indicate that the onboarding is active (incomplete).
     */
    public function active(): self
    {
        return $this->state(fn (array $attributes): array => [
            'completed_at' => null,
        ]);
    }

    /**
     * Indicate that the onboarding is completed.
     */
    public function completed(): self
    {
        return $this->state(fn (array $attributes): array => [
            'completed_at' => fake()->dateTimeBetween('-30 days'),
        ]);
    }

    /**
     * Set onboarding to a type step.
     */
    public function onTypeStep(): self
    {
        return $this->state(fn (array $attributes): array => [
            'current_step' => HouseholdOnboardingStep::Type,
        ]);
    }

    /**
     * Set onboarding to a home step.
     */
    public function onHomeStep(): self
    {
        return $this->state(fn (array $attributes): array => [
            'current_step' => HouseholdOnboardingStep::Home,
        ]);
    }

    /**
     * Set onboarding to a name step.
     */
    public function onNameStep(): self
    {
        return $this->state(fn (array $attributes): array => [
            'current_step' => HouseholdOnboardingStep::Name,
        ]);
    }
}
