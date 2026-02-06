<?php

declare(strict_types=1);

use App\Enums\RoomCategory;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;
use App\Models\TaskTemplate;

test('creates task template with all fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly([
            'name' => 'Clean Kitchen',
            'description' => 'Deep clean kitchen surfaces',
            'icon' => '🧹',
            'suggested_frequency' => TaskFrequency::Weekly,
            'estimated_minutes' => 30,
            'room_category' => RoomCategory::Kitchen,
            'task_category' => TaskCategory::Cleaning,
            'is_active' => true,
        ]);

        expect($template->id)->toBeString()
            ->and($template->name)->toBe('Clean Kitchen')
            ->and($template->description)->toBe('Deep clean kitchen surfaces')
            ->and($template->icon)->toBe('🧹')
            ->and($template->suggested_frequency)->toBe(TaskFrequency::Weekly)
            ->and($template->estimated_minutes)->toBe(30)
            ->and($template->room_category)->toBe(RoomCategory::Kitchen)
            ->and($template->task_category)->toBe(TaskCategory::Cleaning)
            ->and($template->is_active)->toBeTrue();
    }
);

test('creates task template with nullable fields',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly([
            'name' => 'Simple Task',
            'description' => null,
            'icon' => null,
            'suggested_frequency' => TaskFrequency::Daily,
            'estimated_minutes' => null,
            'room_category' => null,
            'task_category' => null,
            'is_active' => true,
        ]);

        expect($template->description)->toBeNull()
            ->and($template->icon)->toBeNull()
            ->and($template->estimated_minutes)->toBeNull()
            ->and($template->room_category)->toBeNull()
            ->and($template->task_category)->toBeNull();
    }
);

test('casts suggested_frequency to TaskFrequency enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly([
            'suggested_frequency' => TaskFrequency::Monthly,
        ]);

        expect($template->suggested_frequency)->toBeInstanceOf(TaskFrequency::class)
            ->and($template->suggested_frequency)->toBe(TaskFrequency::Monthly);
    }
);

test('casts room_category to RoomCategory enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly([
            'room_category' => RoomCategory::Bathroom,
        ]);

        expect($template->room_category)->toBeInstanceOf(RoomCategory::class)
            ->and($template->room_category)->toBe(RoomCategory::Bathroom);
    }
);

test('casts task_category to TaskCategory enum',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->createQuietly([
            'task_category' => TaskCategory::Organizing,
        ]);

        expect($template->task_category)->toBeInstanceOf(TaskCategory::class)
            ->and($template->task_category)->toBe(TaskCategory::Organizing);
    }
);

test('factory active state creates active template',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->active()->createQuietly();

        expect($template->is_active)->toBeTrue();
    }
);

test('factory inactive state creates inactive template',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->inactive()->createQuietly();

        expect($template->is_active)->toBeFalse();
    }
);

test('factory cleaning state sets cleaning category and icon',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->cleaning()->createQuietly();

        expect($template->task_category)->toBe(TaskCategory::Cleaning)
            ->and($template->icon)->toBe('🧹');
    }
);

test('factory kitchen state sets kitchen room and cleaning task categories',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->kitchen()->createQuietly();

        expect($template->room_category)->toBe(RoomCategory::Kitchen)
            ->and($template->task_category)->toBe(TaskCategory::Cleaning);
    }
);

test('factory bathroom state sets bathroom room and cleaning task categories',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->bathroom()->createQuietly();

        expect($template->room_category)->toBe(RoomCategory::Bathroom)
            ->and($template->task_category)->toBe(TaskCategory::Cleaning);
    }
);

test('factory weekly state sets weekly frequency',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->weekly()->createQuietly();

        expect($template->suggested_frequency)->toBe(TaskFrequency::Weekly);
    }
);

test('factory daily state sets daily frequency',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var TaskTemplate $template */
        $template = TaskTemplate::factory()->daily()->createQuietly();

        expect($template->suggested_frequency)->toBe(TaskFrequency::Daily);
    }
);
