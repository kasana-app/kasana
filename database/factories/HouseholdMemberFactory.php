<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\MemberRole;
use App\Enums\MemberStatus;
use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

use function fake;
use function now;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\HouseholdMember>
 */
final class HouseholdMemberFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'invited_at' => now(),
            'joined_at' => now(),
            'household_id' => Household::factory(),
            'name' => fake()->name(),
            'avatar_emoji' => fake()->emoji(),
            'avatar' => fake()->imageUrl(),
            'role' => fake()->randomElement(MemberRole::cases()),
            'birth_year' => fake()->numberBetween(1900, 2020),
            'is_minor' => fake()->boolean(),
            'status' => fake()->randomElement(MemberStatus::cases()),
            'invite_email' => fake()->email(),
            'invite_token' => fake()->uuid(),
            'kid_pin' => fake()->numerify('####'),
        ];
    }

    public function child(): self
    {
        return $this->state(fn (): array => [
            'role' => MemberRole::Child,
            'is_minor' => true,
            'birth_year' => now()->year - 10,
            'status' => MemberStatus::Managed,
            'user_id' => null,
            'invite_email' => null,
            'invite_token' => null,
        ]);
    }

    public function teen(): self
    {
        return $this->state(fn (): array => [
            'role' => MemberRole::Teen,
            'is_minor' => true,
            'birth_year' => now()->year - 15,
            'status' => MemberStatus::Managed,
            'user_id' => null,
            'invite_email' => null,
            'invite_token' => null,
        ]);
    }

    public function adult(): self
    {
        return $this->state(fn (): array => [
            'role' => MemberRole::Adult,
            'is_minor' => false,
            'birth_year' => now()->year - 30,
        ]);
    }

    public function admin(): self
    {
        return $this->state(fn (): array => [
            'role' => MemberRole::Admin,
            'is_minor' => false,
            'birth_year' => now()->year - 30,
        ]);
    }

    public function withPendingInvitation(): self
    {
        return $this->state(fn (): array => [
            'status' => MemberStatus::Invited,
            'invite_email' => fake()->email(),
            'invite_token' => fake()->uuid(),
            'invited_at' => now(),
            'joined_at' => null,
        ]);
    }

    public function linked(): self
    {
        return $this->state(fn (): array => [
            'status' => MemberStatus::Linked,
            'user_id' => User::factory(),
            'invite_email' => null,
            'invite_token' => null,
        ]);
    }

    public function managed(): self
    {
        return $this->state(fn (): array => [
            'status' => MemberStatus::Managed,
            'user_id' => null,
            'invite_email' => null,
            'invite_token' => null,
        ]);
    }

    public function withKidPin(string $pin = '1234'): self
    {
        return $this->state(fn (): array => [
            'kid_pin' => $pin,
        ]);
    }
}
