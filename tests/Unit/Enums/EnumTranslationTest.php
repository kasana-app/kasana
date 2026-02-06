<?php

declare(strict_types=1);

use App\Enums\HouseholdType;
use App\Enums\TaskCategory;
use App\Enums\TaskFrequency;

test('all enums have translations in english',
    /**
     * @throws Throwable
     */
    function (): void {
        // Test HouseholdType
        foreach (HouseholdType::cases() as $type) {
            expect($type->label())->not->toContain('enums.');
        }

        // Test TaskFrequency
        foreach (TaskFrequency::cases() as $frequency) {
            expect($frequency->label())->not->toContain('enums.');
        }

        // Test TaskCategory
        foreach (TaskCategory::cases() as $category) {
            expect($category->label())->not->toContain('enums.');
        }
    });

test('enum label method falls back to name when translation missing',
    /**
     * @throws Throwable
     */
    function (): void {
        // Temporarily change locale to a non-existent one
        app()->setLocale('xx');

        // Should fall back to the enum name
        expect(HouseholdType::Solo->label())->toBe('Solo');

        // Reset locale
        app()->setLocale('en');
    });
