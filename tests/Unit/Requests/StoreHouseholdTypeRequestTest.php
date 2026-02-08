<?php

declare(strict_types=1);

use App\Enums\HouseholdType;
use App\Http\Requests\StoreHouseholdTypeRequest;
use Illuminate\Support\Facades\Validator;

test('passes validation with valid household type', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [
        'type' => HouseholdType::Family->value,
    ];

    $validator = Validator::make($data, $request->rules());

    expect($validator->passes())->toBeTrue();
});

test('passes validation with valid household type and metadata', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [
        'type' => HouseholdType::Solo->value,
        'metadata' => ['note' => 'test'],
    ];

    $validator = Validator::make($data, $request->rules());

    expect($validator->passes())->toBeTrue();
});

test('fails validation when type is missing', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('type'))->toBeTrue()
        ->and($validator->errors()->first('type'))->toBe('Please select a household type');
});

test('fails validation when type is not an integer', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [
        'type' => 'invalid',
    ];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('type'))->toBeTrue()
        ->and($validator->errors()->first('type'))->toBe('Invalid household type');
});

test('fails validation when type is not a valid enum value', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [
        'type' => 999,
    ];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('type'))->toBeTrue()
        ->and($validator->errors()->first('type'))->toBe('Invalid household type selected');
});

test('fails validation when metadata is not an array', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [
        'type' => HouseholdType::Family->value,
        'metadata' => 'not-an-array',
    ];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('metadata'))->toBeTrue()
        ->and($validator->errors()->first('metadata'))->toBe('Invalid metadata format');
});

test('accepts all valid household type values', function (): void {
    $request = new StoreHouseholdTypeRequest();

    foreach (HouseholdType::cases() as $type) {
        $data = ['type' => $type->value];
        $validator = Validator::make($data, $request->rules());

        expect($validator->passes())->toBeTrue();
    }
});

test('metadata is optional', function (): void {
    $request = new StoreHouseholdTypeRequest();

    $data = [
        'type' => HouseholdType::Couple->value,
    ];

    $validator = Validator::make($data, $request->rules());

    expect($validator->passes())->toBeTrue();
});

test('has rules method', function (): void {
    $request = new StoreHouseholdTypeRequest();

    expect($request->rules())->toBeArray()
        ->toHaveKey('type')
        ->toHaveKey('metadata');
});

test('has messages method', function (): void {
    $request = new StoreHouseholdTypeRequest();

    expect($request->messages())->toBeArray()
        ->toHaveKey('type.required')
        ->toHaveKey('type.integer')
        ->toHaveKey('type.enum')
        ->toHaveKey('metadata.array');
});
