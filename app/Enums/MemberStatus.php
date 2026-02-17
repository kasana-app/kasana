<?php

declare(strict_types=1);

namespace App\Enums;

enum MemberStatus: int
{
    case Linked = 1;
    case Invited = 2;
    case Managed = 3;
    case Pending = 4;
}
