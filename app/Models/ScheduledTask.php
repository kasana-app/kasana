<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\TaskFrequency;
use App\Enums\TaskTriggerEvent;
use Carbon\CarbonImmutable;
use Database\Factories\ScheduledTaskFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read string $id
 * @property-read string $household_id
 * @property-read string|null $room_id
 * @property-read string|null $task_template_id
 * @property-read string|null $assigned_to
 * @property-read string $name
 * @property-read string|null $description
 * @property-read TaskFrequency $frequency
 * @property-read string|null $recurrence_rule
 * @property-read int|null $estimated_minutes
 * @property-read CarbonImmutable $next_due_at
 * @property-read CarbonImmutable|null $last_completed_at
 * @property-read bool $rotation_enabled
 * @property-read array<int, string>|null $rotation_members
 * @property-read int $rotation_index
 * @property-read TaskTriggerEvent|null $trigger_event
 * @property-read bool $is_active
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read Household $household
 * @property-read Room|null $room
 * @property-read TaskTemplate|null $taskTemplate
 * @property-read User|null $assignedTo
 * @property-read \Illuminate\Database\Eloquent\Collection<int, TaskCompletion> $completions
 */
final class ScheduledTask extends Model
{
    /** @use HasFactory<ScheduledTaskFactory> */
    use HasFactory, HasUuids;

    /** @return array<string, string> */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'household_id' => 'string',
            'room_id' => 'string',
            'task_template_id' => 'string',
            'assigned_to' => 'string',
            'name' => 'string',
            'description' => 'string',
            'frequency' => TaskFrequency::class,
            'recurrence_rule' => 'string',
            'estimated_minutes' => 'integer',
            'next_due_at' => 'immutable_date',
            'last_completed_at' => 'immutable_date',
            'rotation_enabled' => 'boolean',
            'rotation_members' => 'array',
            'rotation_index' => 'integer',
            'trigger_event' => TaskTriggerEvent::class,
            'is_active' => 'boolean',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /** @return BelongsTo<Household, $this> */
    public function household(): BelongsTo
    {
        return $this->belongsTo(Household::class);
    }

    /** @return BelongsTo<Room, $this> */
    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    /** @return BelongsTo<TaskTemplate, $this> */
    public function taskTemplate(): BelongsTo
    {
        return $this->belongsTo(TaskTemplate::class);
    }

    /** @return BelongsTo<User, $this> */
    public function assignedTo(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    /** @return HasMany<TaskCompletion, $this> */
    public function completions(): HasMany
    {
        return $this->hasMany(TaskCompletion::class);
    }
}
