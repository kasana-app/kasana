<?php

declare(strict_types=1);

use App\Enums\HouseholdRole;

test('household role permissions work correctly',
    /**
     * @throws Throwable
     */
    function (): void {
        // Owner permissions
        expect(HouseholdRole::Owner->canManageMembers())->toBeTrue()
            ->and(HouseholdRole::Owner->canManageTasks())->toBeTrue()
            ->and(HouseholdRole::Owner->canInviteMembers())->toBeTrue()
            ->and(HouseholdRole::Owner->canDeleteHousehold())->toBeTrue()
            ->and(HouseholdRole::Owner->canManageSettings())->toBeTrue()
            ->and(HouseholdRole::Owner->canViewReports())->toBeTrue()
            ->and(HouseholdRole::Admin->canManageMembers())->toBeTrue()
            ->and(HouseholdRole::Admin->canManageTasks())->toBeTrue()
            ->and(HouseholdRole::Admin->canInviteMembers())->toBeTrue()
            ->and(HouseholdRole::Admin->canDeleteHousehold())->toBeFalse()
            ->and(HouseholdRole::Admin->canManageSettings())->toBeTrue()
            ->and(HouseholdRole::Admin->canViewReports())->toBeTrue()
            ->and(HouseholdRole::Member->canManageMembers())->toBeFalse()
            ->and(HouseholdRole::Member->canManageTasks())->toBeFalse()
            ->and(HouseholdRole::Member->canInviteMembers())->toBeFalse()
            ->and(HouseholdRole::Member->canDeleteHousehold())->toBeFalse()
            ->and(HouseholdRole::Member->canManageSettings())->toBeFalse()
            ->and(HouseholdRole::Member->canViewReports())->toBeTrue();

        // Admin permissions

        // Member permissions
    });

test('household role translations exist',
    /**
     * @throws Throwable
     */
    function (): void {
        foreach (HouseholdRole::cases() as $role) {
            expect(__("enums.household_role.{$role->value}"))->not->toBe("enums.household_role.{$role->value}");
        }
    });

test('household role label method returns translated value',
    /**
     * @throws Throwable
     */
    function (): void {
        expect(HouseholdRole::Owner->label())->toBe('Owner')
            ->and(HouseholdRole::Admin->label())->toBe('Admin')
            ->and(HouseholdRole::Member->label())->toBe('Member');
    });

test('cleaner role permissions',
    /**
     * @throws Throwable
     */
    function (): void {
        expect(HouseholdRole::Cleaner->canManageMembers())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canManageTasks())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canInviteMembers())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canDeleteHousehold())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canManageSettings())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canViewReports())->toBeTrue();
    });

test('property manager role permissions',
    /**
     * @throws Throwable
     */
    function (): void {
        expect(HouseholdRole::PropertyManager->canManageMembers())->toBeTrue()
            ->and(HouseholdRole::PropertyManager->canManageTasks())->toBeTrue()
            ->and(HouseholdRole::PropertyManager->canInviteMembers())->toBeTrue()
            ->and(HouseholdRole::PropertyManager->canDeleteHousehold())->toBeFalse()
            ->and(HouseholdRole::PropertyManager->canManageSettings())->toBeTrue()
            ->and(HouseholdRole::PropertyManager->canViewReports())->toBeTrue();
    });

test('all roles can add notes',
    /**
     * @throws Throwable
     */
    function (): void {
        foreach (HouseholdRole::cases() as $role) {
            expect($role->canAddNotes())->toBeTrue();
        }
    });

test('all roles can view tasks',
    /**
     * @throws Throwable
     */
    function (): void {
        foreach (HouseholdRole::cases() as $role) {
            expect($role->canViewTasks())->toBeTrue();
        }
    });

test('all roles can complete tasks',
    /**
     * @throws Throwable
     */
    function (): void {
        foreach (HouseholdRole::cases() as $role) {
            expect($role->canCompleteTasks())->toBeTrue();
        }
    });

test('owner admin and property manager can create tasks',
    /**
     * @throws Throwable
     */
    function (): void {
        expect(HouseholdRole::Owner->canCreateTasks())->toBeTrue()
            ->and(HouseholdRole::Admin->canCreateTasks())->toBeTrue()
            ->and(HouseholdRole::PropertyManager->canCreateTasks())->toBeTrue()
            ->and(HouseholdRole::Member->canCreateTasks())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canCreateTasks())->toBeFalse();
    });

test('owner admin and property manager can assign tasks',
    /**
     * @throws Throwable
     */
    function (): void {
        expect(HouseholdRole::Owner->canAssignTasks())->toBeTrue()
            ->and(HouseholdRole::Admin->canAssignTasks())->toBeTrue()
            ->and(HouseholdRole::PropertyManager->canAssignTasks())->toBeTrue()
            ->and(HouseholdRole::Member->canAssignTasks())->toBeFalse()
            ->and(HouseholdRole::Cleaner->canAssignTasks())->toBeFalse();
    });
