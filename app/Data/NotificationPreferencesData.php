<?php

declare(strict_types=1);

namespace App\Data;

use Spatie\LaravelData\Data;

final class NotificationPreferencesData extends Data
{
    public function __construct(
        public bool $email = true,
        public bool $push = true,
        public bool $in_app = true,
        public bool $task_reminders = true,
        public bool $task_assignments = true,
    ) {}
}
