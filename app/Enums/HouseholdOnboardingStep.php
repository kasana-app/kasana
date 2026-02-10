<?php

declare(strict_types=1);

namespace App\Enums;

use App\Data\OnboardingStepMetadata;

enum HouseholdOnboardingStep: string
{
    case Start = 'start';
    case Home = 'home';
    case Name = 'name';
    case Type = 'type';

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
            self::Type => new OnboardingStepMetadata(
                route: 'onboarding.household-type.create',
                component: 'onboarding/household-type/create',
                title: 'What type of household do you have?',
                description: 'This helps us customize your cleaning schedule',
            )
        };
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
            self::Start => self::Home,
            self::Home => self::Name,
            self::Name => self::Type,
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
            self::Home => self::Start,
            self::Name => self::Home,
            self::Type => self::Name,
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
     * Check if this is the last step.
     */
    public function isLast(): bool
    {
        return $this === self::Type;
    }
}
