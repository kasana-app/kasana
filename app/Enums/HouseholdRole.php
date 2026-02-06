<?php

declare(strict_types=1);

namespace App\Enums;

use App\Enums\Concerns\HasTranslations;

enum HouseholdRole: int
{
    use HasTranslations;

    case Owner = 1;
    case Admin = 2;
    case Member = 3;
    case Cleaner = 4;
    case PropertyManager = 5;

    public function canViewTasks(): bool
    {
        return true; // All roles can view tasks
    }

    public function canCompleteTasks(): bool
    {
        return true; // All roles can complete tasks
    }

    public function canCreateTasks(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canAssignTasks(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canManageMembers(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canManageTasks(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canInviteMembers(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canDeleteHousehold(): bool
    {
        return $this === self::Owner;
    }

    public function canManageSettings(): bool
    {
        return match ($this) {
            self::Owner, self::Admin, self::PropertyManager => true,
            self::Member, self::Cleaner => false,
        };
    }

    public function canViewReports(): bool
    {
        return true; // All roles can view reports
    }

    public function canAddNotes(): bool
    {
        return true; // All roles can add notes/photos to tasks
    }
}
