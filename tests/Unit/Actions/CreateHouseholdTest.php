<?php

declare(strict_types=1);

use App\Actions\CreateHousehold;
use App\Enums\HouseholdType;
use App\Models\Household;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var CreateHousehold $action */
        $this->action = app(CreateHousehold::class);
    }
);

test('creates household with valid data',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'name' => 'Test Home',
            'type' => HouseholdType::Family,
        ];

        $household = $this->action->handle($data);

        expect($household)
            ->toBeInstanceOf(Household::class)
            ->and($household->name)->toBe('Test Home')
            ->and($household->type)->toBe(HouseholdType::Family)
            ->and($household->onboarding_completed_at)->toBeNull();
    }
);

test('sets onboarding_completed_at to null',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'name' => 'New Household',
            'type' => HouseholdType::Solo,
            'onboarding_completed_at' => now(), // Should be overridden
        ];

        $household = $this->action->handle($data);

        expect($household->onboarding_completed_at)->toBeNull();
    }
);

test('persists household to database',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'name' => 'Persisted Home',
            'type' => HouseholdType::Couple,
        ];

        $household = $this->action->handle($data);

        expect(Household::query()->find($household->id))
            ->toBeInstanceOf(Household::class)
            ->and($household->name)->toBe('Persisted Home');
    }
);

test('creates household with settings',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'name' => 'Home with Settings',
            'type' => HouseholdType::Roommates,
            'settings' => [
                'bedrooms' => 3,
                'bathrooms' => 2,
            ],
        ];

        $household = $this->action->handle($data);

        expect($household->settings)->toBe([
            'bedrooms' => 3,
            'bathrooms' => 2,
        ]);
    }
);
