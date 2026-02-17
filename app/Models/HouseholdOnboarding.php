<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\HouseholdOnboardingStep;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdOnboardingFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

/**
 * @property-read string $id
 * @property-read string $user_id
 * @property-read HouseholdOnboardingStep $current_step
 * @property-read CarbonImmutable|null $completed_at
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read User $user
 * @property-read HouseholdOnboardingHouseType|null $houseType
 * @property-read HouseholdOnboardingHomeType|null $homeType
 * @property-read HouseholdOnboardingName|null $name
 * @property-read HouseholdOnboardingRooms|null $rooms
 */
final class HouseholdOnboarding extends Model
{
    /** @use HasFactory<HouseholdOnboardingFactory> */
    use HasFactory, HasUuids;

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'user_id' => 'string',
            'current_step' => HouseholdOnboardingStep::class,
            'completed_at' => 'immutable_datetime',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return HasOne<HouseholdOnboardingHouseType, $this>
     */
    public function houseType(): HasOne
    {
        return $this->hasOne(HouseholdOnboardingHouseType::class);
    }

    /**
     * @return HasOne<HouseholdOnboardingHomeType, $this>
     */
    public function homeType(): HasOne
    {
        return $this->hasOne(HouseholdOnboardingHomeType::class);
    }

    /**
     * @return HasOne<HouseholdOnboardingName, $this>
     */
    public function name(): HasOne
    {
        return $this->hasOne(HouseholdOnboardingName::class);
    }

    /**
     * @return HasOne<HouseholdOnboardingRooms, $this>
     */
    public function rooms(): HasOne
    {
        return $this->hasOne(HouseholdOnboardingRooms::class);
    }

    public function isComplete(): bool
    {
        return $this->completed_at !== null;
    }

    public function isActive(): bool
    {
        return $this->completed_at === null;
    }

    public function markComplete(): void
    {
        $this->update(['completed_at' => now()]);
    }
}
