<?php

declare(strict_types=1);

namespace App\Http\Resources;

use App\Enums\HouseholdRole;
use App\Models\Household;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Household
 *
 * @property-read int $pivot_role
 */
final class HouseholdResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        // Get role from pivot data (from join query)
        /** @var int $role */
        $role = $this->pivot_role;

        $user = $request->user();

        return [
            'id' => $this->id,
            'name' => $this->name,
            'type' => $this->type->value,
            'type_label' => $this->type->label(),
            'role' => $role,
            'role_label' => HouseholdRole::from($role)->label(),
            'memberCount' => $this->users()->count(),
            'isCurrent' => $this->when(
                $user !== null,
                fn (): bool => (string) $this->id === (string) $user?->active_household_id
            ),
        ];
    }
}
