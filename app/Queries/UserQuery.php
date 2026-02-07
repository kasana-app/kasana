<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;

final class UserQuery
{
    /** @var Builder<User> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = User::query();

        return clone $this;
    }

    public function byEmail(string $email): self
    {
        $this->builder->where('email', $email);

        return clone $this;
    }

    public function byId(string $id): self
    {
        $this->builder->where('id', $id);

        return clone $this;
    }

    public function first(): ?User
    {
        /** @var null|User */
        return $this->builder->first();
    }
}
