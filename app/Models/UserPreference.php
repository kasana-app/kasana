<?php

declare(strict_types=1);

namespace App\Models;

use App\Data\NotificationPreferencesData;
use Carbon\CarbonImmutable;
use Database\Factories\UserPreferenceFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read string $id
 * @property-read string $user_id
 * @property-read string $locale
 * @property-read string $timezone
 * @property-read string|null $default_household_id
 * @property-read NotificationPreferencesData $notification_preferences
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read User $user
 * @property-read Household|null $defaultHousehold
 */
final class UserPreference extends Model
{
    /**
     * @use HasFactory<UserPreferenceFactory>
     */
    use HasFactory, HasUuids;

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'user_id' => 'string',
            'locale' => 'string',
            'timezone' => 'string',
            'default_household_id' => 'string',
            'notification_preferences' => NotificationPreferencesData::class,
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
     * @return BelongsTo<Household, $this>
     */
    public function defaultHousehold(): BelongsTo
    {
        return $this->belongsTo(Household::class, 'default_household_id');
    }
}
