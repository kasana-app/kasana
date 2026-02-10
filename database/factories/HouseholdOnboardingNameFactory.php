<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingName;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<HouseholdOnboardingName>
 */
final class HouseholdOnboardingNameFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        /** @var array<int, string> $nameTemplates */
        $nameTemplates = [
            'The %s Family',
            '%s House',
            '%s Home',
            '%s Apartment',
            '%s Place',
            'Casa %s',
        ];

        /** @var string $template */
        $template = fake()->randomElement($nameTemplates);
        $lastName = fake()->lastName();

        return [
            'household_onboarding_id' => HouseholdOnboarding::factory(),
            'name' => sprintf($template, $lastName),
        ];
    }
}
