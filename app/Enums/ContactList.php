<?php

declare(strict_types=1);

namespace App\Enums;

enum ContactList: string
{
    case Users = 'users';
    case EarlyBirds = 'early_birds';
    case Newsletter = 'newsletter';

}
