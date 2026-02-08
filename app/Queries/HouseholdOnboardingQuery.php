<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\HouseholdOnboardingStep;
use App\Models\HouseholdOnboarding;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class HouseholdOnboardingQuery
{
    /**
     * @var Builder<HouseholdOnboarding>
     */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = HouseholdOnboarding::query();

        return clone $this;
    }

    public function forUser(User $user): self
    {
        $this->builder->where('user_id', $user->id);

        return $this;
    }

    public function active(): self
    {
        $this->builder->whereNull('completed_at');

        return $this;
    }

    public function completed(): self
    {
        $this->builder->whereNotNull('completed_at');

        return $this;
    }

    public function onStep(HouseholdOnboardingStep $householdOnboardingStep): self
    {
        $this->builder->where('current_step', $householdOnboardingStep);

        return $this;
    }

    public function latest(): self
    {
        $this->builder->latest('created_at');

        return $this;
    }

    public function oldest(): self
    {
        $this->builder->oldest('created_at');

        return $this;
    }

    public function withUser(): self
    {
        $this->builder->with('user');

        return $this;
    }

    public function withHouseType(): self
    {
        $this->builder->with('houseType');

        return $this;
    }

    public function withHomeType(): self
    {
        $this->builder->with('homeType');

        return $this;
    }

    public function withAllRelationships(): self
    {
        $this->builder->with(['user', 'houseType', 'homeType']);

        return $this;
    }

    /**
     * @return Builder<HouseholdOnboarding>
     */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?HouseholdOnboarding
    {
        /** @var HouseholdOnboarding|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, HouseholdOnboarding>
     */
    public function get(): Collection
    {
        /** @var Collection<int, HouseholdOnboarding> */
        return $this->builder->get();
    }

    public function count(): int
    {
        return $this->builder->count();
    }

    public function exists(): bool
    {
        return $this->builder->exists();
    }
}
