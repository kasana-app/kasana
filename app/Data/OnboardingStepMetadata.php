<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Data;

final class OnboardingStepMetadata extends Data
{
    public function __construct(
        public string $route,
        public string $component,
        public string $title,
        public string $description,
    ) {}
}
