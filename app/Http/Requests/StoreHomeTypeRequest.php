<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\HomeType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class StoreHomeTypeRequest extends FormRequest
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
                Rule::enum(HomeType::class),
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
            'type.required' => 'Please select a home type',
            'type.integer' => 'Invalid home type',
            'type.enum' => 'Invalid home type selected',
            'metadata.array' => 'Invalid metadata format',
        ];
    }
}
