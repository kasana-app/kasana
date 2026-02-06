<?php

declare(strict_types=1);

namespace App\Queries;

use App\Enums\TaskFrequency;
use App\Enums\TaskTriggerEvent;
use App\Models\Household;
use App\Models\Room;
use App\Models\ScheduledTask;
use App\Models\TaskTemplate;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

final class ScheduledTaskQuery
{
    /** @var Builder<ScheduledTask> */
    private Builder $builder;

    public function __invoke(): self
    {
        $this->builder = ScheduledTask::query();

        return clone $this;
    }

    public function forHousehold(Household $household): self
    {
        $this->builder->where('household_id', $household->id);

        return $this;
    }

    public function inRoom(Room $room): self
    {
        $this->builder->where('room_id', $room->id);

        return $this;
    }

    public function fromTemplate(TaskTemplate $taskTemplate): self
    {
        $this->builder->where('task_template_id', $taskTemplate->id);

        return $this;
    }

    public function assignedTo(User $user): self
    {
        $this->builder->where('assigned_to', $user->id);

        return $this;
    }

    public function unassigned(): self
    {
        $this->builder->whereNull('assigned_to');

        return $this;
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
        $this->builder->where('frequency', $taskFrequency);

        return $this;
    }

    public function withTriggerEvent(): self
    {
        $this->builder->whereNotNull('trigger_event');

        return $this;
    }

    public function byTriggerEvent(TaskTriggerEvent $taskTriggerEvent): self
    {
        $this->builder->where('trigger_event', $taskTriggerEvent);

        return $this;
    }

    public function due(): self
    {
        $this->builder->where('next_due_at', '<=', today());

        return $this;
    }

    public function overdue(): self
    {
        $this->builder->where('next_due_at', '<', today());

        return $this;
    }

    public function dueWithin(int $days): self
    {
        $this->builder->where('next_due_at', '<=', today()->addDays($days));

        return $this;
    }

    public function completed(): self
    {
        $this->builder->whereNotNull('last_completed_at');

        return $this;
    }

    public function notCompleted(): self
    {
        $this->builder->whereNull('last_completed_at');

        return $this;
    }

    public function withRotation(): self
    {
        $this->builder->where('rotation_enabled', true);

        return $this;
    }

    public function withoutRotation(): self
    {
        $this->builder->where('rotation_enabled', false);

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

    public function withHousehold(): self
    {
        $this->builder->with('household');

        return $this;
    }

    public function withRoom(): self
    {
        $this->builder->with('room');

        return $this;
    }

    public function withTaskTemplate(): self
    {
        $this->builder->with('taskTemplate');

        return $this;
    }

    public function withAssignedTo(): self
    {
        $this->builder->with('assignedTo');

        return $this;
    }

    public function withCompletions(): self
    {
        $this->builder->with('completions');

        return $this;
    }

    public function orderByDueDate(): self
    {
        $this->builder->oldest('next_due_at');

        return $this;
    }

    public function latest(): self
    {
        $this->builder->latest();

        return $this;
    }

    /** @return Builder<ScheduledTask> */
    public function builder(): Builder
    {
        return $this->builder;
    }

    public function first(): ?ScheduledTask
    {
        /** @var ScheduledTask|null */
        return $this->builder->first();
    }

    /**
     * @return Collection<int, ScheduledTask>
     */
    public function get(): Collection
    {
        /** @var Collection<int, ScheduledTask> */
        return $this->builder->get();
    }

    public function count(): int
    {
        return $this->builder->count();
    }
}
