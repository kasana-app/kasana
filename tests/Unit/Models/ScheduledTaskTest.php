<?php

declare(strict_types=1);

use App\Enums\TaskFrequency;
use App\Enums\TaskTriggerEvent;
use App\Models\Household;
use App\Models\Room;
use App\Models\ScheduledTask;
use App\Models\TaskCompletion;
use App\Models\TaskTemplate;
use App\Models\User;

test('creates scheduled task with all fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var Room $room */
        $room = Room::factory()->createQuietly(['household_id' => $household->id]);

        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'household_id' => $household->id,
            'room_id' => $room->id,
            'task_template_id' => $template->id,
            'assigned_to' => $user->id,
            'name' => 'Weekly Kitchen Clean',
            'description' => 'Deep clean kitchen surfaces',
            'frequency' => TaskFrequency::Weekly,
            'estimated_minutes' => 30,
            'rotation_enabled' => false,
            'rotation_index' => 0,
            'is_active' => true,
        ]);

        expect($task->id)->toBeString()
            ->and($task->household_id)->toBe($household->id)
            ->and($task->room_id)->toBe($room->id)
            ->and($task->task_template_id)->toBe($template->id)
            ->and($task->assigned_to)->toBe($user->id)
            ->and($task->name)->toBe('Weekly Kitchen Clean')
            ->and($task->description)->toBe('Deep clean kitchen surfaces')
            ->and($task->frequency)->toBe(TaskFrequency::Weekly)
            ->and($task->estimated_minutes)->toBe(30)
            ->and($task->rotation_enabled)->toBeFalse()
            ->and($task->is_active)->toBeTrue();
    }
);

test('creates scheduled task with nullable fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'room_id' => null,
            'task_template_id' => null,
            'assigned_to' => null,
            'description' => null,
            'recurrence_rule' => null,
            'estimated_minutes' => null,
            'last_completed_at' => null,
            'rotation_members' => null,
            'trigger_event' => null,
        ]);

        expect($task->room_id)->toBeNull()
            ->and($task->task_template_id)->toBeNull()
            ->and($task->assigned_to)->toBeNull()
            ->and($task->description)->toBeNull()
            ->and($task->recurrence_rule)->toBeNull()
            ->and($task->estimated_minutes)->toBeNull()
            ->and($task->last_completed_at)->toBeNull()
            ->and($task->rotation_members)->toBeNull()
            ->and($task->trigger_event)->toBeNull();
    }
);

test('casts frequency to TaskFrequency enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'frequency' => TaskFrequency::Monthly,
        ]);

        expect($task->frequency)->toBeInstanceOf(TaskFrequency::class)
            ->and($task->frequency)->toBe(TaskFrequency::Monthly);
    }
);

test('casts trigger_event to TaskTriggerEvent enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'trigger_event' => TaskTriggerEvent::GuestCheckin,
        ]);

        expect($task->trigger_event)->toBeInstanceOf(TaskTriggerEvent::class)
            ->and($task->trigger_event)->toBe(TaskTriggerEvent::GuestCheckin);
    }
);

test('casts rotation_members to array',
    /**
     * @throws Throwable
     */
    function (): void {
        $members = ['user-1-id', 'user-2-id', 'user-3-id'];

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'rotation_members' => $members,
        ]);

        expect($task->rotation_members)->toBeArray()
            ->and($task->rotation_members)->toBe($members);
    }
);

test('belongs to household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'household_id' => $household->id,
        ]);

        expect($task->household->id)->toBe($household->id);
    }
);

test('belongs to room',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'room_id' => $room->id,
        ]);

        expect($task->room->id)->toBe($room->id);
    }
);

test('belongs to task template',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'task_template_id' => $template->id,
        ]);

        expect($task->taskTemplate->id)->toBe($template->id);
    }
);

test('belongs to assigned user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly([
            'assigned_to' => $user->id,
        ]);

        expect($task->assignedTo->id)->toBe($user->id);
    }
);

test('factory active state creates active task',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->active()->createQuietly();

        expect($task->is_active)->toBeTrue();
    }
);

test('factory inactive state creates inactive task',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->inactive()->createQuietly();

        expect($task->is_active)->toBeFalse();
    }
);

test('factory weekly state sets weekly frequency and due date',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->weekly()->createQuietly();

        expect($task->frequency)->toBe(TaskFrequency::Weekly)
            ->and($task->next_due_at->greaterThan(now()))->toBeTrue();
    }
);

test('factory daily state sets daily frequency and due date',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->daily()->createQuietly();

        expect($task->frequency)->toBe(TaskFrequency::Daily)
            ->and($task->next_due_at->greaterThan(now()))->toBeTrue();
    }
);

test('factory overdue state sets past due date',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->overdue()->createQuietly();

        expect($task->next_due_at->isPast())->toBeTrue()
            ->and($task->is_active)->toBeTrue();
    }
);

test('factory withRotation state enables rotation with members',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->withRotation()->createQuietly();

        expect($task->rotation_enabled)->toBeTrue()
            ->and($task->rotation_members)->toBeArray()
            ->and($task->rotation_members)->toHaveCount(3)
            ->and($task->rotation_index)->toBe(0);
    }
);

test('factory assigned state sets assigned user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->assigned($user)->createQuietly();

        expect($task->assigned_to)->toBe($user->id);
    }
);

test('factory inRoom state sets room',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Room $room */
        $room = Room::factory()->createQuietly();

        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->inRoom($room)->createQuietly();

        expect($task->room_id)->toBe($room->id);
    }
);

test('has many task completions',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly();

        /** @var TaskCompletion $completion1 */
        $completion1 = TaskCompletion::factory()->createQuietly([
            'scheduled_task_id' => $task->id,
        ]);

        /** @var TaskCompletion $completion2 */
        $completion2 = TaskCompletion::factory()->createQuietly([
            'scheduled_task_id' => $task->id,
        ]);

        expect($task->completions)->toHaveCount(2)
            ->and($task->completions->pluck('id')->toArray())->toContain($completion1->id, $completion2->id);
    }
);
