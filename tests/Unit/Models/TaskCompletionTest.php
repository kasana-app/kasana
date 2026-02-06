<?php

declare(strict_types=1);

use App\Models\Household;
use App\Models\ScheduledTask;
use App\Models\TaskCompletion;
use App\Models\User;

test('creates task completion with all fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly();

        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->createQuietly([
            'scheduled_task_id' => $task->id,
            'completed_by' => $user->id,
            'household_id' => $household->id,
            'notes' => 'Task completed successfully',
            'rating' => 5,
        ]);

        expect($completion->id)->toBeString()
            ->and($completion->scheduled_task_id)->toBe($task->id)
            ->and($completion->completed_by)->toBe($user->id)
            ->and($completion->household_id)->toBe($household->id)
            ->and($completion->notes)->toBe('Task completed successfully')
            ->and($completion->rating)->toBe(5);
    }
);

test('creates task completion with nullable fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->createQuietly([
            'notes' => null,
            'rating' => null,
        ]);

        expect($completion->notes)->toBeNull()
            ->and($completion->rating)->toBeNull();
    }
);

test('belongs to scheduled task',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var ScheduledTask $task */
        $task = ScheduledTask::factory()->createQuietly();

        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->createQuietly([
            'scheduled_task_id' => $task->id,
        ]);

        expect($completion->scheduledTask->id)->toBe($task->id);
    }
);

test('belongs to user who completed it',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly();

        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->createQuietly([
            'completed_by' => $user->id,
        ]);

        expect($completion->completedBy->id)->toBe($user->id);
    }
);

test('belongs to household',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var Household $household */
        $household = Household::factory()->createQuietly();

        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->createQuietly([
            'household_id' => $household->id,
        ]);

        expect($completion->household->id)->toBe($household->id);
    }
);

test('factory withNotes state sets custom notes',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()
            ->withNotes('Custom notes here')
            ->createQuietly();

        expect($completion->notes)->toBe('Custom notes here');
    }
);

test('factory withRating state sets custom rating',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()
            ->withRating(4)
            ->createQuietly();

        expect($completion->rating)->toBe(4);
    }
);

test('factory excellent state sets rating to 5',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->excellent()->createQuietly();

        expect($completion->rating)->toBe(5);
    }
);

test('factory poor state sets rating to 1',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->poor()->createQuietly();

        expect($completion->rating)->toBe(1);
    }
);

test('factory completedToday state sets completed_at to now',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskCompletion $completion */
        $completion = TaskCompletion::factory()->completedToday()->createQuietly();

        expect($completion->completed_at->isToday())->toBeTrue();
    }
);
