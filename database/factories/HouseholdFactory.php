<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\HomeType;
use App\Enums\HouseholdType;
use App\Models\Household;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Household>
 */
final class HouseholdFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->randomElement([
                fake()->lastName().' Household',
                fake()->streetName().' Home',
                fake()->company().' Property',
            ]),
            'type' => fake()->randomElement(HouseholdType::cases()),
            'home_type' => fake()->boolean(80) ? fake()->randomElement(HomeType::cases()) : null,
            'address' => fake()->boolean(80) ? fake()->address() : null,
            'settings' => [],
        ];
    }

    /**
     * Indicate that the household is for a solo person.
     */
    public function solo(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Solo,
            'name' => fake()->firstName()."'s Place",
        ]);
    }

    /**
     * Indicate that the household is for a couple.
     */
    public function couple(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Couple,
            'name' => fake()->lastName().' Home',
        ]);
    }

    /**
     * Indicate that the household is for a family.
     */
    public function family(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Family,
            'name' => 'The '.fake()->lastName().' Family',
        ]);
    }

    /**
     * Indicate that the household is for roommates.
     */
    public function roommates(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Roommates,
            'name' => fake()->streetName().' House',
        ]);
    }

    /**
     * Indicate that the household is a vacation home.
     */
    public function vacation(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::Vacation,
            'name' => fake()->randomElement([
                'Beach House',
                'Mountain Cabin',
                'Lake Cottage',
                fake()->city().' Vacation Home',
            ]),
        ]);
    }

    /**
     * Indicate that the household is a short-term rental.
     */
    public function shortTermRental(): self
    {
        return $this->state(fn (array $attributes): array => [
            'type' => HouseholdType::ShortTermRental,
            'name' => fake()->randomElement([
                fake()->company().' Rental',
                fake()->streetName().' STR',
                'Rental Unit '.fake()->buildingNumber(),
            ]),
        ]);
    }
}
