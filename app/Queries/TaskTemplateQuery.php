<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use App\Models\TaskTemplate;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class TaskTemplateQuery
{
    /** @var Builder<TaskTemplate> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = TaskTemplate::query();

        return clone $this;
    }

    public function active(): self
    {
        $this->builder->where('is_active', true);

        return $this;
    }

    public function inactive(): self
    {
        $this->builder->where('is_active', false);

        return $this;
    }

    public function byFrequency(TaskFrequency $taskFrequency): self
    {
        $this->builder->where('suggested_frequency', $taskFrequency);

        return $this;
    }

    public function byRoomCategory(RoomCategory $roomCategory): self
    {
        $this->builder->where('room_category', $roomCategory);

        return $this;
    }

    public function byTaskCategory(TaskCategory $taskCategory): self
    {
        $this->builder->where('task_category', $taskCategory);

        return $this;
    }

    public function withRoomCategory(): self
    {
        $this->builder->whereNotNull('room_category');

        return $this;
    }

    public function withoutRoomCategory(): self
    {
        $this->builder->whereNull('room_category');

        return $this;
    }

    public function search(string $search): self
    {
        $this->builder->where(function (Builder $builder) use ($search): void {
            $builder->where('name', 'like', "%{$search}%")
                ->orWhere('description', 'like', "%{$search}%");
        });

        return $this;
    }

    public function withEstimatedTime(): self
    {
        $this->builder->whereNotNull('estimated_minutes');

        return $this;
    }

    public function estimatedTimeUnder(int $minutes): self
    {
        $this->builder->where('estimated_minutes', '<=', $minutes);

        return $this;
    }

    public function estimatedTimeOver(int $minutes): self
    {
        $this->builder->where('estimated_minutes', '>=', $minutes);

        return $this;
    }

    public function ordered(): self
    {
        $this->builder->orderBy('name');

        return $this;
    }

    /** @return Builder<TaskTemplate> */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?TaskTemplate
    {
        /** @var TaskTemplate|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, TaskTemplate>
     */
    public function get(): Collection
    {
        /** @var Collection<int, TaskTemplate> */
        return $this->builder->get();
    }

    public function count(): int
    {
        return $this->builder->count();
    }
}
