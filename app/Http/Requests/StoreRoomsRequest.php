<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Enums\RoomCategory;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class StoreRoomsRequest extends FormRequest
{
    /**
     * @return array<string, array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'rooms' => ['required', 'array'],
            'rooms.*.category' => [
                'required',
                'integer',
                Rule::enum(RoomCategory::class),
            ],
            'rooms.*.name' => ['required', 'string', 'max:255'],
            'rooms.*.quantity' => ['required', 'integer', 'min:0', 'max:10'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'rooms.required' => 'Please add at least one room',
            'rooms.array' => 'Invalid rooms format',
            'rooms.*.category.required' => 'Each room must have a category',
            'rooms.*.category.integer' => 'Invalid room category',
            'rooms.*.category.enum' => 'Invalid room category selected',
            'rooms.*.name.required' => 'Each room must have a name',
            'rooms.*.name.string' => 'Invalid room name',
            'rooms.*.name.max' => 'Room name may not be greater than 255 characters',
            'rooms.*.quantity.required' => 'Each room must have a quantity',
            'rooms.*.quantity.integer' => 'Room quantity must be a whole number',
            'rooms.*.quantity.min' => 'Room quantity must be at least 0',
            'rooms.*.quantity.max' => 'Room quantity may not be greater than 10',
        ];
    }
}
