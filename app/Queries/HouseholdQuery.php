<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\Household;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class HouseholdQuery
{
    /**
     * @var Builder<Household>
     */
    private Builder $builder;

    private ?User $user = null;

    public function __invoke(): self
    {
        $this->builder = Household::query();

        return clone $this;
    }

    public function forUser(User $user): self
    {
        $this->user = $user;

        $this->builder
            ->select('households.*')
            ->join('household_user', 'households.id', '=', 'household_user.household_id')
            ->where('household_user.user_id', $user->id)
            ->addSelect([
                'household_user.role as pivot_role',
                'household_user.joined_at as pivot_joined_at',
                'household_user.invited_by as pivot_invited_by',
            ]);

        return $this;
    }

    public function active(): self
    {
        if ($this->user instanceof User) {
            // Safely get active_household_id - it may not be loaded in some contexts
            $activeHouseholdId = $this->user->getAttribute('active_household_id');

            if ($activeHouseholdId !== null) {
                $this->builder->where('households.id', $activeHouseholdId);
            }
        }

        return $this;
    }

    /**
     * @return Builder<Household>
     */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?Household
    {
        /** @var Household|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, Household>
     */
    public function get(): Collection
    {
        /** @var Collection<int, Household> */
        return $this->builder->get();
    }

    /**
     * Check if a user has access to a specific household.
     */
    public function userHasAccess(User $user, string $householdId): bool
    {
        return ($this)()
            ->forUser($user)
            ->builder()
            ->where('households.id', $householdId)
            ->exists();
    }
}
