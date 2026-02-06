<?php

declare(strict_types=1);

use App\Data\NotificationPreferencesData;

test('creates with default values', function (): void {
    $data = new NotificationPreferencesData;

    expect($data->email)->toBeTrue()
        ->and($data->push)->toBeTrue()
        ->and($data->in_app)->toBeTrue()
        ->and($data->task_reminders)->toBeTrue()
        ->and($data->task_assignments)->toBeTrue();
});

test('creates with custom values', function (): void {
    $data = new NotificationPreferencesData(
        email: false,
        push: false,
        in_app: false,
        task_reminders: false,
        task_assignments: false
    );

    expect($data->email)->toBeFalse()
        ->and($data->push)->toBeFalse()
        ->and($data->in_app)->toBeFalse()
        ->and($data->task_reminders)->toBeFalse()
        ->and($data->task_assignments)->toBeFalse();
});

test('creates with partial values using defaults', function (): void {
    $data = new NotificationPreferencesData(
        email: false,
        push: false
    );

    expect($data->email)->toBeFalse()
        ->and($data->push)->toBeFalse()
        ->and($data->in_app)->toBeTrue()
        ->and($data->task_reminders)->toBeTrue()
        ->and($data->task_assignments)->toBeTrue();
});

test('converts to array', function (): void {
    $data = new NotificationPreferencesData(
        email: true,
        push: false,
        in_app: true,
        task_reminders: false,
        task_assignments: true
    );

    expect($data->toArray())->toBe([
        'email' => true,
        'push' => false,
        'in_app' => true,
        'task_reminders' => false,
        'task_assignments' => true,
    ]);
});

test('creates from array', function (): void {
    $notificationPreferencesData = NotificationPreferencesData::from([
        'email' => false,
        'push' => true,
        'in_app' => false,
        'task_reminders' => true,
        'task_assignments' => false,
    ]);

    expect($notificationPreferencesData->email)->toBeFalse()
        ->and($notificationPreferencesData->push)->toBeTrue()
        ->and($notificationPreferencesData->in_app)->toBeFalse()
        ->and($notificationPreferencesData->task_reminders)->toBeTrue()
        ->and($notificationPreferencesData->task_assignments)->toBeFalse();
});

test('creates from partial array using defaults', function (): void {
    $notificationPreferencesData = NotificationPreferencesData::from([
        'email' => false,
    ]);

    expect($notificationPreferencesData->email)->toBeFalse()
        ->and($notificationPreferencesData->push)->toBeTrue()
        ->and($notificationPreferencesData->in_app)->toBeTrue()
        ->and($notificationPreferencesData->task_reminders)->toBeTrue()
        ->and($notificationPreferencesData->task_assignments)->toBeTrue();
});

test('converts to json', function (): void {
    $data = new NotificationPreferencesData(
        email: true,
        push: false,
        in_app: true,
        task_reminders: false,
        task_assignments: true
    );

    $json = json_decode($data->toJson(), true);

    expect($json)->toBe([
        'email' => true,
        'push' => false,
        'in_app' => true,
        'task_reminders' => false,
        'task_assignments' => true,
    ]);
});
