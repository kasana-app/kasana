<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\HouseholdRole;
use App\Enums\InviteStatus;
use Carbon\CarbonImmutable;
use Database\Factories\HouseholdInviteFactory;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property-read string $id
 * @property-read string $household_id
 * @property-read string $invited_by
 * @property-read string $email
 * @property-read string $token
 * @property-read HouseholdRole $role
 * @property-read InviteStatus $status
 * @property-read CarbonImmutable|null $accepted_at
 * @property-read CarbonImmutable $expires_at
 * @property-read CarbonImmutable $created_at
 * @property-read CarbonImmutable $updated_at
 * @property-read Household $household
 * @property-read User $invitedBy
 * @property-read bool $is_expired
 * @property-read bool $is_pending
 * @property-read bool $is_valid
 */
final class HouseholdInvite extends Model
{
    /** @use HasFactory<HouseholdInviteFactory> */
    use HasFactory, HasUuids;

    /** @return array<string, string> */
    public function casts(): array
    {
        return [
            'id' => 'string',
            'household_id' => 'string',
            'invited_by' => 'string',
            'email' => 'string',
            'token' => 'string',
            'role' => HouseholdRole::class,
            'status' => InviteStatus::class,
            'accepted_at' => 'immutable_datetime',
            'expires_at' => 'immutable_datetime',
            'created_at' => 'immutable_datetime',
            'updated_at' => 'immutable_datetime',
        ];
    }

    /** @return BelongsTo<Household, $this> */
    public function household(): BelongsTo
    {
        return $this->belongsTo(Household::class);
    }

    /** @return BelongsTo<User, $this> */
    public function invitedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'invited_by');
    }

    /** @return Attribute<bool, never> */
    public function isExpired(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->expires_at->isPast(),
        );
    }

    /** @return Attribute<bool, never> */
    public function isPending(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->status === InviteStatus::Pending,
        );
    }

    /** @return Attribute<bool, never> */
    public function isValid(): Attribute
    {
        return Attribute::make(
            get: fn (): bool => $this->is_pending && ! $this->is_expired,
        );
    }
}
