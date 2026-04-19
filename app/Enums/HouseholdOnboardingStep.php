<?php

declare(strict_types=1);

namespace App\Enums;

use App\Data\OnboardingStepMetadata;

enum HouseholdOnboardingStep: string
{
    case Start = 'start';
    case Home = 'home';
    case Name = 'name';
    case Rooms = 'rooms';
    case Type = 'type';

    /**
     * Total number of steps, excluding the Start step.
     */
    public static function totalSteps(): int
    {
        return count(self::orderedSteps());
    }

    public function metadata(): OnboardingStepMetadata
    {
        return match ($this) {
            self::Start => new OnboardingStepMetadata(
                route: 'onboarding.household.create',
                component: 'household-onboarding/create',
                title: 'What type of household is it?',
                description: 'This helps AI understand your space better',
            ),
            self::Name => new OnboardingStepMetadata(
                route: 'onboarding.household-name.create',
                component: 'onboarding/household-name/create',
                title: 'What should we call your household?',
                description: 'Give your household a memorable name',
            ),
            self::Home => new OnboardingStepMetadata(
                route: 'onboarding.home-type.create',
                component: 'onboarding/home-type/create',
                title: 'What type of home is it?',
                description: 'Different homes have different cleaning needs',
            ),
            self::Rooms => new OnboardingStepMetadata(
                route: 'onboarding.rooms.create',
                component: 'onboarding/household-rooms/create',
                title: 'How many rooms does your home have?',
                description: 'We\'ll use this to build your cleaning schedule',
            ),
            self::Type => new OnboardingStepMetadata(
                route: 'onboarding.household-type.create',
                component: 'onboarding/household-type/create',
                title: 'What type of household do you have?',
                description: 'This helps us customize your cleaning schedule',
            )
        };
    }

    /**
     * The 1-indexed position of this step in the flow, excluding Start.
     * Returns null for Start since it is not a numbered step.
     */
    public function stepNumber(): ?int
    {
        $index = array_search($this, self::orderedSteps(), strict: true);

        return $index !== false ? $index + 1 : null;
    }

    /**
     * Get the route name for this step.
     */
    public function routeName(): string
    {
        return $this->metadata()->route;
    }

    /**
     * Generate the URL for this step.
     *
     * @param  array<string, mixed>  $parameters
     */
    public function url(array $parameters = []): string
    {
        return route($this->routeName(), $parameters);
    }

    /**
     * Get the next step in the onboarding flow.
     */
    public function next(): ?self
    {
        return match ($this) {
            self::Start => self::Name,
            self::Name => self::Home,
            self::Home => self::Rooms,
            self::Rooms => self::Type,
            self::Type => null,
        };
    }

    /**
     * Get the previous step in the onboarding flow.
     */
    public function previous(): ?self
    {
        return match ($this) {
            self::Start => null,
            self::Name => self::Start,
            self::Home => self::Name,
            self::Rooms => self::Home,
            self::Type => self::Rooms,
        };
    }

    /**
     * Check if this is the first step.
     */
    public function isFirst(): bool
    {
        return $this === self::Start;
    }

    /**
     * Determine whether this step is reachable when the onboarding's current_step
     * is $currentStep. A step is reachable if it is already at or before the
     * current step (revisits) or is exactly one step forward (the next step).
     */
    public function isReachableFrom(self $currentStep): bool
    {
        $order = [self::Start, ...self::orderedSteps()];

        return (int) array_search($this, $order, true)
            <= (int) array_search($currentStep, $order, true) + 1;
    }

    /**
     * Check if this is the last step.
     */
    public function isLast(): bool
    {
        return $this === self::Type;
    }

    /**
     * Build the ordered list of steps by walking next() from Start,
     * excluding Start itself.
     *
     * @return list<self>
     */
    private static function orderedSteps(): array
    {
        $steps = [];
        $current = self::Start->next();

        while ($current instanceof HouseholdOnboardingStep) {
            $steps[] = $current;
            $current = $current->next();
        }

        return $steps;
    }
}
