<?php

declare(strict_types=1);

namespace App\Enums;

enum SocialAuthProvider: string
{
    case Google = 'google';
    case Facebook = 'facebook';
    case Apple = 'apple';

}
