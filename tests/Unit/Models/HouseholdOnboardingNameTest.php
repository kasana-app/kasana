<?php

declare(strict_types=1);

use App\Models\HouseholdOnboarding;
use App\Models\HouseholdOnboardingName;

test('creates household onboarding name',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingName $name */
        $name = HouseholdOnboardingName::factory()->createQuietly([
            'name' => 'The Smith Family',
        ]);

        expect($name->name)->toBe('The Smith Family')
            ->and($name->id)->toBeString()
            ->and($name->household_onboarding_id)->toBeString()
            ->and($name->created_at)->toBeInstanceOf(Carbon\CarbonImmutable::class)
            ->and($name->updated_at)->toBeInstanceOf(Carbon\CarbonImmutable::class);
    });

test('belongs to household onboarding',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        /** @var HouseholdOnboardingName $name */
        $name = HouseholdOnboardingName::factory()->createQuietly([
            'household_onboarding_id' => $onboarding->id,
        ]);

        expect($name->householdOnboarding)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($name->householdOnboarding->id)->toBe($onboarding->id);
    });

test('household onboarding has one name',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()->createQuietly();

        /** @var HouseholdOnboardingName $name */
        $name = HouseholdOnboardingName::factory()->createQuietly([
            'household_onboarding_id' => $onboarding->id,
            'name' => 'Test Household',
        ]);

        $onboarding->refresh();

        expect($onboarding->name)->toBeInstanceOf(HouseholdOnboardingName::class)
            ->and($onboarding->name->id)->toBe($name->id)
            ->and($onboarding->name->name)->toBe('Test Household');
    });

test('casts attributes correctly',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingName $name */
        $name = HouseholdOnboardingName::factory()->createQuietly();

        expect($name->id)->toBeString()
            ->and($name->household_onboarding_id)->toBeString()
            ->and($name->name)->toBeString()
            ->and($name->created_at)->toBeInstanceOf(Carbon\CarbonImmutable::class)
            ->and($name->updated_at)->toBeInstanceOf(Carbon\CarbonImmutable::class);
    });

test('uses uuid for primary key',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingName $name */
        $name = HouseholdOnboardingName::factory()->createQuietly();

        expect($name->id)
            ->toBeString()
            ->toBeUuid();
    });

test('to array has all fields in correct order',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboardingName $householdOnboardingName */
        $householdOnboardingName = HouseholdOnboardingName::factory()->createQuietly()->refresh();

        expect(array_keys($householdOnboardingName->toArray()))
            ->toBe([
                'id',
                'created_at',
                'updated_at',
                'household_onboarding_id',
                'name',
            ]);
    });
