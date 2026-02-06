<?php

declare(strict_types=1);

namespace App\Actions;

use App\Models\Household;

final readonly class CreateHousehold
{
    /**
     * @param  array<string, mixed>  $attributes
     */
    public function handle(array $attributes): Household
    {
        return Household::query()->create([
            ...$attributes,
            'onboarding_completed_at' => null,
        ]);
    }
}
