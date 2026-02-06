<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\RoomCategory;
use App\Models\Household;
use App\Models\Room;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class RoomQuery
{
    /** @var Builder<Room> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = Room::query();

        return clone $this;
    }

    public function forHousehold(Household $household): self
    {
        $this->builder->where('household_id', $household->id);

        return $this;
    }

    public function byCategory(RoomCategory $roomCategory): self
    {
        $this->builder->where('room_category', $roomCategory);

        return $this;
    }

    public function withCategory(): self
    {
        $this->builder->whereNotNull('room_category');

        return $this;
    }

    public function withoutCategory(): self
    {
        $this->builder->whereNull('room_category');

        return $this;
    }

    public function byName(string $name): self
    {
        $this->builder->where('name', $name);

        return $this;
    }

    public function search(string $search): self
    {
        $this->builder->where('name', 'like', "%{$search}%");

        return $this;
    }

    public function withHousehold(): self
    {
        $this->builder->with('household');

        return $this;
    }

    public function ordered(): self
    {
        $this->builder->orderBy('sort_order')->orderBy('name');

        return $this;
    }

    /** @return Builder<Room> */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?Room
    {
        /** @var Room|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, Room>
     */
    public function get(): Collection
    {
        /** @var Collection<int, Room> */
        return $this->builder->get();
    }

    public function count(): int
    {
        return $this->builder->count();
    }
}
