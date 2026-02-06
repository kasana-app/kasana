<?php

declare(strict_types=1);

use App\Enums\InviteStatus;

test('has all expected invite status cases', function (): void {
    $cases = array_map(fn (InviteStatus $inviteStatus) => $inviteStatus->name, InviteStatus::cases());

    expect($cases)->toBe([
        'Pending',
        'Accepted',
        'Expired',
        'Cancelled',
    ]);
});

test('has correct integer values', function (): void {
    expect(InviteStatus::Pending->value)->toBe(1)
        ->and(InviteStatus::Accepted->value)->toBe(2)
        ->and(InviteStatus::Expired->value)->toBe(3)
        ->and(InviteStatus::Cancelled->value)->toBe(4);
});

test('translations exist for all cases', function (): void {
    foreach (InviteStatus::cases() as $status) {
        expect(__("enums.invite_status.{$status->value}"))->not->toBe("enums.invite_status.{$status->value}");
    }
});

test('label method returns translated value', function (): void {
    expect(InviteStatus::Pending->label())->toBe('Pending')
        ->and(InviteStatus::Accepted->label())->toBe('Accepted')
        ->and(InviteStatus::Expired->label())->toBe('Expired')
        ->and(InviteStatus::Cancelled->label())->toBe('Cancelled');
});
