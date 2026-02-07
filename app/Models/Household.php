<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\HomeType;
use App\Enums\HouseholdRole;
use App\Enums\HouseholdType;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property-read string $id
 * @property-read string $name
 * @property-read HouseholdType $type
 * @property-read HomeType|null $home_type
 * @property-read string|null $address
 * @property-read array<int, mixed>|null $settings
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read Collection<int, User> $users
 * @property-read Collection<int, User> $owners
 * @property-read Collection<int, User> $admins
 * @property-read Collection<int, User> $members
 * @property-read Collection<int, User> $cleaners
 * @property-read Collection<int, User> $propertyManagers
 * @property-read Collection<int, UserPreference> $userPreferences
 * @property-read bool $is_vacation
 * @property-read bool $is_short_term_rental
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
            'home_type' => HomeType::class,
            'address' => 'string',
            'settings' => 'array',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /**
     * @return BelongsToMany<User, $this, HouseholdUser>
     */
    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class)
            ->using(HouseholdUser::class)
            ->withPivot('role', 'joined_at', 'invited_by')
            ->withTimestamps();
    }

    /**
     * @return BelongsToMany<User, $this, HouseholdUser>
     */
    public function owners(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Owner);
    }

    /**
     * @return BelongsToMany<User, $this, HouseholdUser>
     */
    public function members(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Member);
    }

    /**
     * @return BelongsToMany<User, $this, HouseholdUser>
     */
    public function cleaners(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::Cleaner);
    }

    /**
     * @return BelongsToMany<User, $this, HouseholdUser>
     */
    public function propertyManagers(): BelongsToMany
    {
        return $this->users()->wherePivot('role', HouseholdRole::PropertyManager);
    }

    /**
     * @return BelongsToMany<User, $this, HouseholdUser>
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
     * @return HasMany<Room, $this>
     */
    public function rooms(): HasMany
    {
        return $this->hasMany(Room::class);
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
