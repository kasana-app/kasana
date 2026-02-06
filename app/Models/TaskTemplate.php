<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use Carbon\CarbonImmutable;
use Database\Factories\TaskTemplateFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @property-read string $id
 * @property-read string $name
 * @property-read string|null $description
 * @property-read string|null $icon
 * @property-read TaskFrequency $suggested_frequency
 * @property-read int|null $estimated_minutes
 * @property-read RoomCategory|null $room_category
 * @property-read TaskCategory|null $task_category
 * @property-read bool $is_active
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 */
final class TaskTemplate extends Model
{
    /** @use HasFactory<TaskTemplateFactory> */
    use HasFactory, HasUuids;

    /** @return array<string, string> */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'name' => 'string',
            'description' => 'string',
            'icon' => 'string',
            'suggested_frequency' => TaskFrequency::class,
            'estimated_minutes' => 'integer',
            'room_category' => RoomCategory::class,
            'task_category' => TaskCategory::class,
            'is_active' => 'boolean',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }
}
