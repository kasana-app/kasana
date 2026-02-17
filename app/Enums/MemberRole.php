<?php

declare(strict_types=1);

namespace App\Enums;

enum MemberRole: int
{
    case Admin = 1;
    case Adult = 2;
    case Child = 3;
    case Teen = 4;
    case Helper = 5;
}
