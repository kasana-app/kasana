<?php

declare(strict_types=1);

namespace App\Enums;

use App\Data\OnboardingStepMetadata;

enum HouseholdOnboardingStep: string
{
    case Type = 'type';
    case Home = 'home';

    public function metadata(): OnboardingStepMetadata
    {
        return match ($this) {
            self::Type => new OnboardingStepMetadata(
                route: 'onboarding.household-type.create',
                component: 'onboarding/household-type/create',
                title: 'What type of household do you have?',
                description: 'This helps us customize your cleaning schedule',
            ),
            self::Home => new OnboardingStepMetadata(
                route: 'onboarding.home-type.create',
                component: 'onboarding/home-type/create',
                title: 'What type of home is it?',
                description: 'Different homes have different cleaning needs',
            ),
        };
    }

    /**
     * Get the next step in the onboarding flow.
     */
    public function next(): ?self
    {
        return match ($this) {
            self::Type => self::Home,
            self::Home => null,
        };
    }

    /**
     * Get the previous step in the onboarding flow.
     */
    public function previous(): ?self
    {
        return match ($this) {
            self::Type => null,
            self::Home => self::Type,
        };
    }

    /**
     * Check if this is the first step.
     */
    public function isFirst(): bool
    {
        return $this === self::Type;
    }

    /**
     * Check if this is the last step.
     */
    public function isLast(): bool
    {
        return $this === self::Home;
    }
}
