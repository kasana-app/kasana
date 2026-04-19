<?php

declare(strict_types=1);

use App\Actions\CompleteHouseholdOnboarding;
use App\Models\HouseholdOnboarding;
use Carbon\CarbonImmutable;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->action = resolve(CompleteHouseholdOnboarding::class);
    });

test('sets completed_at on active onboarding',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()
            ->active()
            ->createQuietly();

        expect($onboarding->completed_at)->toBeNull();

        $result = $this->action->handle($onboarding);

        expect($result)->toBeInstanceOf(HouseholdOnboarding::class)
            ->and($result->completed_at)->toBeInstanceOf(CarbonImmutable::class)
            ->and($result->isComplete())->toBeTrue();
    });

test('persists completed_at to database',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()
            ->active()
            ->createQuietly();

        $this->action->handle($onboarding);

        $this->assertDatabaseMissing('household_onboardings', [
            'id' => $onboarding->id,
            'completed_at' => null,
        ]);
    });

test('returns fresh model instance',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var HouseholdOnboarding $onboarding */
        $onboarding = HouseholdOnboarding::factory()
            ->active()
            ->createQuietly();

        $result = $this->action->handle($onboarding);

        expect($result->id)->toBe($onboarding->id)
            ->and($result->completed_at)->not->toBeNull();
    });
