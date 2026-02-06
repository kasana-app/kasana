<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use App\Models\Household;
use App\Models\HouseholdInvite;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class HouseholdInviteQuery
{
    /** @var Builder<HouseholdInvite> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = HouseholdInvite::query();

        return clone $this;
    }

    public function forHousehold(Household $household): self
    {
        $this->builder->where('household_id', $household->id);

        return $this;
    }

    public function byEmail(string $email): self
    {
        $this->builder->where('email', $email);

        return $this;
    }

    public function byToken(string $token): self
    {
        $this->builder->where('token', $token);

        return $this;
    }

    public function invitedBy(User $user): self
    {
        $this->builder->where('invited_by', $user->id);

        return $this;
    }

    public function withStatus(InviteStatus $inviteStatus): self
    {
        $this->builder->where('status', $inviteStatus);

        return $this;
    }

    public function pending(): self
    {
        $this->builder->where('status', InviteStatus::Pending);

        return $this;
    }

    public function accepted(): self
    {
        $this->builder->where('status', InviteStatus::Accepted);

        return $this;
    }

    public function expired(): self
    {
        $this->builder->where('expires_at', '<', now());

        return $this;
    }

    public function notExpired(): self
    {
        $this->builder->where('expires_at', '>=', now());

        return $this;
    }

    public function valid(): self
    {
        return $this->pending()->notExpired();
    }

    public function forRole(HouseholdRole $householdRole): self
    {
        $this->builder->where('role', $householdRole);

        return $this;
    }

    public function withHousehold(): self
    {
        $this->builder->with('household');

        return $this;
    }

    public function withInvitedBy(): self
    {
        $this->builder->with('invitedBy');

        return $this;
    }

    public function latest(): self
    {
        $this->builder->latest();

        return $this;
    }

    /** @return Builder<HouseholdInvite> */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?HouseholdInvite
    {
        /** @var HouseholdInvite|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, HouseholdInvite>
     */
    public function get(): Collection
    {
        /** @var Collection<int, HouseholdInvite> */
        return $this->builder->get();
    }

    public function count(): int
    {
        return $this->builder->count();
    }
}
