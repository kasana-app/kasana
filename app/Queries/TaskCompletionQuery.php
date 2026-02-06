<?php

declare(strict_types=1);

namespace App\Queries;

use App\Models\Household;
use App\Models\ScheduledTask;
use App\Models\TaskCompletion;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class TaskCompletionQuery
{
    /** @var Builder<TaskCompletion> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = TaskCompletion::query();

        return clone $this;
    }

    public function forTask(ScheduledTask $scheduledTask): self
    {
        $this->builder->where('scheduled_task_id', $scheduledTask->id);

        return $this;
    }

    public function completedBy(User $user): self
    {
        $this->builder->where('completed_by', $user->id);

        return $this;
    }

    public function forHousehold(Household $household): self
    {
        $this->builder->where('household_id', $household->id);

        return $this;
    }

    public function withRating(): self
    {
        $this->builder->whereNotNull('rating');

        return $this;
    }

    public function withoutRating(): self
    {
        $this->builder->whereNull('rating');

        return $this;
    }

    public function ratingAbove(int $rating): self
    {
        $this->builder->where('rating', '>=', $rating);

        return $this;
    }

    public function ratingBelow(int $rating): self
    {
        $this->builder->where('rating', '<=', $rating);

        return $this;
    }

    public function withNotes(): self
    {
        $this->builder->whereNotNull('notes');

        return $this;
    }

    public function completedAfter(string $date): self
    {
        $this->builder->where('completed_at', '>=', $date);

        return $this;
    }

    public function completedBefore(string $date): self
    {
        $this->builder->where('completed_at', '<=', $date);

        return $this;
    }

    public function completedToday(): self
    {
        return $this->completedAfter(today()->toDateString())
            ->completedBefore(today()->endOfDay()->toDateTimeString());
    }

    public function withScheduledTask(): self
    {
        $this->builder->with('scheduledTask');

        return $this;
    }

    public function withCompletedBy(): self
    {
        $this->builder->with('completedBy');

        return $this;
    }

    public function withHousehold(): self
    {
        $this->builder->with('household');

        return $this;
    }

    public function latest(): self
    {
        $this->builder->latest('completed_at');

        return $this;
    }

    public function oldest(): self
    {
        $this->builder->oldest('completed_at');

        return $this;
    }

    /** @return Builder<TaskCompletion> */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?TaskCompletion
    {
        /** @var TaskCompletion|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, TaskCompletion>
     */
    public function get(): Collection
    {
        /** @var Collection<int, TaskCompletion> */
        return $this->builder->get();
    }

    public function count(): int
    {
        return $this->builder->count();
    }
}
