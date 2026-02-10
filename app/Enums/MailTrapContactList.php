<?php

declare(strict_types=1);

namespace App\Enums;

use InvalidArgumentException;

enum MailTrapContactList: int
{
    case EarlyBirds = 203640;
    case Users = 203540;

    public static function fromContactList(ContactList $contactList): self
    {
        return match ($contactList) {
            ContactList::EarlyBirds => self::EarlyBirds,
            ContactList::Users => self::Users,
            ContactList::Newsletter => throw new InvalidArgumentException('Newsletter contact list is not supported in MailTrap.'),
        };
    }
}
