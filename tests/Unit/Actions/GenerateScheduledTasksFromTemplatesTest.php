<?php

declare(strict_types=1);

use App\Actions\GenerateScheduledTasksFromTemplates;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(GenerateScheduledTasksFromTemplates::class);
    }
);

test('action exists and can be instantiated',
    /**
     * @throws Throwable
     */
    function (): void {
        expect($this->action)->toBeInstanceOf(GenerateScheduledTasksFromTemplates::class);
    }
);

test('handle method exists',
    /**
     * @throws Throwable
     */
    function (): void {
        expect(method_exists($this->action, 'handle'))->toBeTrue();
    }
);

test('handle method can be called without errors',
    /**
     * @throws Throwable
     */
    function (): void {
        // Currently a stub implementation
        $this->action->handle();

        // If we get here without exception, the method works
        expect(true)->toBeTrue();
    }
);
