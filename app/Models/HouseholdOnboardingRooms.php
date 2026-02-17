<?php

declare(strict_types=1);

namespace App\Models;

use Carbon\CarbonImmutable;
use Database\Factories\HouseholdOnboardingRoomsFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read string $id
 * @property-read string $household_onboarding_id
 * @property-read array<int, array{category: int, name: string, quantity: int}> $rooms
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read HouseholdOnboarding $householdOnboarding
 */
final class HouseholdOnboardingRooms extends Model
{
    /** @use HasFactory<HouseholdOnboardingRoomsFactory> */
    use HasFactory, HasUuids;

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'household_onboarding_id' => 'string',
            'rooms' => 'array',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /**
     * @return BelongsTo<HouseholdOnboarding, $this>
     */
    public function householdOnboarding(): BelongsTo
    {
        return $this->belongsTo(HouseholdOnboarding::class, 'household_onboarding_id');
    }
}
