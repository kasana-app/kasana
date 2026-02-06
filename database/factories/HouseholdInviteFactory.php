<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use App\Models\Household;
use App\Models\HouseholdInvite;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<HouseholdInvite>
 */
final class HouseholdInviteFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'household_id' => Household::factory(),
            'invited_by' => User::factory(),
            'email' => fake()->unique()->safeEmail(),
            'token' => Str::random(32),
            'role' => HouseholdRole::Member,
            'status' => InviteStatus::Pending,
            'accepted_at' => null,
            'expires_at' => now()->addDays(7),
        ];
    }

    public function pending(): self
    {
        return $this->state(fn (array $attributes): array => [
            'status' => InviteStatus::Pending,
            'accepted_at' => null,
        ]);
    }

    public function accepted(): self
    {
        return $this->state(fn (array $attributes): array => [
            'status' => InviteStatus::Accepted,
            'accepted_at' => now(),
        ]);
    }

    public function expired(): self
    {
        return $this->state(fn (array $attributes): array => [
            'status' => InviteStatus::Expired,
            'expires_at' => now()->subDay(),
        ]);
    }

    public function cancelled(): self
    {
        return $this->state(fn (array $attributes): array => [
            'status' => InviteStatus::Cancelled,
        ]);
    }

    public function asOwner(): self
    {
        return $this->state(fn (array $attributes): array => [
            'role' => HouseholdRole::Owner,
        ]);
    }

    public function asAdmin(): self
    {
        return $this->state(fn (array $attributes): array => [
            'role' => HouseholdRole::Admin,
        ]);
    }

    public function asMember(): self
    {
        return $this->state(fn (array $attributes): array => [
            'role' => HouseholdRole::Member,
        ]);
    }

    public function asCleaner(): self
    {
        return $this->state(fn (array $attributes): array => [
            'role' => HouseholdRole::Cleaner,
        ]);
    }

    public function asPropertyManager(): self
    {
        return $this->state(fn (array $attributes): array => [
            'role' => HouseholdRole::PropertyManager,
        ]);
    }
}
