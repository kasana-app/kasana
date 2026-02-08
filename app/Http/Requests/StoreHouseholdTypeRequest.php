<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\HouseholdType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class StoreHouseholdTypeRequest extends FormRequest
{
    /**
     * @return array<string, array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'type' => [
                'required',
                'integer',
                Rule::enum(HouseholdType::class),
            ],
            'metadata' => ['sometimes', 'array'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'type.required' => 'Please select a household type',
            'type.integer' => 'Invalid household type',
            'type.enum' => 'Invalid household type selected',
            'metadata.array' => 'Invalid metadata format',
        ];
    }
}
