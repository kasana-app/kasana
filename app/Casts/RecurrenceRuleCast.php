<?php

declare(strict_types=1);

namespace App\Casts;

use App\Values\RecurrenceRule;
use Illuminate\Contracts\Database\Eloquent\CastsAttributes;
use Illuminate\Database\Eloquent\Model;

/**
 * @implements CastsAttributes<RecurrenceRule|null, RecurrenceRule|array<string, mixed>|null>
 */
final class RecurrenceRuleCast implements CastsAttributes
{
    public function get(Model $model, string $key, mixed $value, array $attributes): ?RecurrenceRule
    {
        if (! $value) {
            return null;
        }

        $data = is_string($value) ? json_decode($value, true) : $value;

        if (! is_array($data) || ! isset($data['type'])) {
            return null;
        }

        /** @var array{type: string, parameters?: array<string, mixed>} $data */
        return RecurrenceRule::fromArray($data);
    }

    public function set(Model $model, string $key, mixed $value, array $attributes): ?string
    {
        if (! $value) {
            return null;
        }

        if ($value instanceof RecurrenceRule) {
            $encoded = json_encode($value->toArray());

            return $encoded !== false ? $encoded : null;
        }

        return null;
    }
}
