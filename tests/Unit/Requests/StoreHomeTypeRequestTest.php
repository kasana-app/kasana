<?php

declare(strict_types=1);

use App\Enums\HomeType;
use App\Http\Requests\StoreHomeTypeRequest;
use Illuminate\Support\Facades\Validator;

test('passes validation with valid home type', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [
        'type' => HomeType::House->value,
    ];

    $validator = Validator::make($data, $request->rules());

    expect($validator->passes())->toBeTrue();
});

test('passes validation with valid home type and metadata', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [
        'type' => HomeType::Apartment->value,
        'metadata' => ['floors' => 2],
    ];

    $validator = Validator::make($data, $request->rules());

    expect($validator->passes())->toBeTrue();
});

test('fails validation when type is missing', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('type'))->toBeTrue()
        ->and($validator->errors()->first('type'))->toBe('Please select a home type');
});

test('fails validation when type is not an integer', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [
        'type' => 'invalid',
    ];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('type'))->toBeTrue()
        ->and($validator->errors()->first('type'))->toBe('Invalid home type');
});

test('fails validation when type is not a valid enum value', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [
        'type' => 999,
    ];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('type'))->toBeTrue()
        ->and($validator->errors()->first('type'))->toBe('Invalid home type selected');
});

test('fails validation when metadata is not an array', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [
        'type' => HomeType::House->value,
        'metadata' => 'not-an-array',
    ];

    $validator = Validator::make($data, $request->rules(), $request->messages());

    expect($validator->fails())->toBeTrue()
        ->and($validator->errors()->has('metadata'))->toBeTrue()
        ->and($validator->errors()->first('metadata'))->toBe('Invalid metadata format');
});

test('accepts all valid home type values', function (): void {
    $request = new StoreHomeTypeRequest();

    foreach (HomeType::cases() as $type) {
        $data = ['type' => $type->value];
        $validator = Validator::make($data, $request->rules());

        expect($validator->passes())->toBeTrue();
    }
});

test('metadata is optional', function (): void {
    $request = new StoreHomeTypeRequest();

    $data = [
        'type' => HomeType::Townhouse->value,
    ];

    $validator = Validator::make($data, $request->rules());

    expect($validator->passes())->toBeTrue();
});

test('has rules method', function (): void {
    $request = new StoreHomeTypeRequest();

    expect($request->rules())->toBeArray()
        ->toHaveKey('type')
        ->toHaveKey('metadata');
});

test('has messages method', function (): void {
    $request = new StoreHomeTypeRequest();

    expect($request->messages())->toBeArray()
        ->toHaveKey('type.required')
        ->toHaveKey('type.integer')
        ->toHaveKey('type.enum')
        ->toHaveKey('metadata.array');
});
