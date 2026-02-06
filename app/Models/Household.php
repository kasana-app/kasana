<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property string $id
 * @property string $name
 * @property HouseholdType $type
 * @property ?string $address
 * @property ?array<int, mixed> $settings
 * @property CarbonImmutable $created_at
 * @property CarbonImmutable $updated_at
 */
final class Household extends Model
{
    /** @use HasFactory<HouseholdFactory> */
    use HasFactory, HasUuids;

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'name' => 'string',
            'type' => HouseholdType::class,
            'address' => 'string',
            'settings' => 'array',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)
            ->withPivot('role', 'joined_at', 'invited_by')
            ->withTimestamps();
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function owners(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Owner);
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function members(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Member);
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function cleaners(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Cleaner);
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function propertyManagers(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::PropertyManager);
    }

    /**
     * @return BelongsToMany<User, $this>
     */
    public function admins(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Admin);
    }

    /**
     * @return HasMany<UserPreference, $this>
     */
    public function userPreferences(): HasMany
    {
        return $this->hasMany(UserPreference::class, 'default_household_id');
    }

    /**
     * @return Attribute<bool, bool>
     */
    public function isVacation(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->type === HouseholdType::Vacation,
        );
    }

    /**
     * @return Attribute<bool, bool>
     */
    public function isShortTermRental(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->type === HouseholdType::ShortTermRental,
        );
    }
}
