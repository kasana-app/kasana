<?php

declare(strict_types=1);

use App\Casts\RecurrenceRuleCast;
use App\Values\RecurrenceRule;
use Illuminate\Database\Eloquent\Model;

beforeEach(function (): void {
    $this->cast = new RecurrenceRuleCast;
    $this->model = new class extends Model
    {
        use Illuminate\Database\Eloquent\Factories\HasFactory;
    };
});

test('gets null when value is null',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->get($this->model, 'recurrence', null, []);

        expect($result)->toBeNull();
    });

test('gets null when value is empty string',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->get($this->model, 'recurrence', '', []);

        expect($result)->toBeNull();
    });

test('gets null when value is invalid json',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->get($this->model, 'recurrence', 'invalid-json', []);

        expect($result)->toBeNull();
    });

test('gets null when decoded value is not an array',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->get($this->model, 'recurrence', '"string"', []);

        expect($result)->toBeNull();
    });

test('gets null when array does not have type key',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->get($this->model, 'recurrence', '{"parameters":{}}', []);

        expect($result)->toBeNull();
    });

test('gets recurrence rule from json string',
    /**
     * @throws Throwable
     */
    function (): void {
        $json = json_encode([
            'type' => 'interval',
            'parameters' => ['interval' => 1, 'unit' => 'days'],
        ]);

        $result = $this->cast->get($this->model, 'recurrence', $json, []);

        expect($result)->toBeInstanceOf(RecurrenceRule::class);
        expect($result->describe())->toBe('Daily');
    });

test('gets recurrence rule from array',
    /**
     * @throws Throwable
     */
    function (): void {
        $data = [
            'type' => 'weekly',
            'parameters' => ['days' => [1, 3, 5]],
        ];

        $result = $this->cast->get($this->model, 'recurrence', $data, []);

        expect($result)->toBeInstanceOf(RecurrenceRule::class);
    });

test('sets null when value is null',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->set($this->model, 'recurrence', null, []);

        expect($result)->toBeNull();
    });

test('sets json string from recurrence rule',
    /**
     * @throws Throwable
     */
    function (): void {
        $recurrenceRule = RecurrenceRule::interval(1, 'days');

        $result = $this->cast->set($this->model, 'recurrence', $recurrenceRule, []);

        expect($result)->toBeString();
        expect(json_decode((string) $result, true))->toMatchArray([
            'type' => 'interval',
            'parameters' => ['interval' => 1, 'unit' => 'days'],
        ]);
    });

test('sets null for non recurrence rule and non array value',
    /**
     * @throws Throwable
     */
    function (): void {
        $result = $this->cast->set($this->model, 'recurrence', 123, []);

        expect($result)->toBeNull();
    });
