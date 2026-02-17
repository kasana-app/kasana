<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\MemberRole;
use App\Enums\MemberStatus;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdMemberFactory;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read string $id
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read CarbonImmutable|null $invited_at
 * @property-read CarbonImmutable|null $joined_at
 * @property-read string $household_id
 * @property-read string|null $user_id
 * @property-read string|null $invited_by_id
 * @property-read string|null $managed_by_id
 * @property-read string $name
 * @property-read string|null $avatar_emoji
 * @property-read string|null $avatar
 * @property-read MemberRole $role
 * @property-read int|null $birth_year
 * @property-read bool $is_minor
 * @property-read MemberStatus|null $status
 * @property-read string|null $invite_email
 * @property-read string|null $invite_token
 * @property-read string|null $kid_pin
 * @property-read Household $household
 * @property-read User|null $user
 * @property-read User|null $invitedBy
 * @property-read User|null $managedBy
 */
final class HouseholdMember extends Model
{
    /** @use HasFactory<HouseholdMemberFactory> */
    use HasFactory, HasUuids;

    /**
     * @return array<string, string>
     */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
            'invited_at' => 'immutable_datetime',
            'joined_at' => 'immutable_datetime',
            'household_id' => 'string',
            'user_id' => 'string',
            'invited_by_id' => 'string',
            'managed_by_id' => 'string',
            'name' => 'string',
            'avatar_emoji' => 'string',
            'avatar' => 'string',
            'role' => MemberRole::class,
            'birth_year' => 'integer',
            'is_minor' => 'boolean',
            'status' => MemberStatus::class,
            'invite_email' => 'string',
            'invite_token' => 'string',
            'kid_pin' => 'string',
        ];
    }

    /**
     * @return BelongsTo<Household, $this>
     */
    public function household(): BelongsTo
    {
        return $this->belongsTo(Household::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function invitedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'invited_by_id');
    }

    /**
     * @return BelongsTo<User, $this>
     */
    public function managedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'managed_by_id');
    }
}
