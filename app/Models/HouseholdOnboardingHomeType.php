<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\HomeType;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdOnboardingHomeTypeFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read string $id
 * @property-read string $household_onboarding_id
 * @property-read HomeType $type
 * @property-read array<string, mixed>|null $metadata
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read HouseholdOnboarding $householdOnboarding
 */
final class HouseholdOnboardingHomeType extends Model
{
    /** @use HasFactory<HouseholdOnboardingHomeTypeFactory> */
    use HasFactory, HasUuids;

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'household_onboarding_id' => 'string',
            'type' => HomeType::class,
            'metadata' => 'array',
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
