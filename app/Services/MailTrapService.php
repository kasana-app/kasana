<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\ContactList;
use App\Enums\MailTrapContactList;
use App\Http\Integrations\MailTrap\MailTrapConnector;
use App\Http\Integrations\MailTrap\Requests\CreateNewContactRequest;
use Saloon\Exceptions\Request\FatalRequestException;
use Saloon\Exceptions\Request\RequestException;

final readonly class MailTrapService
{
    public function __construct(
        private MailTrapConnector $mailTrapConnector
    ) {}

    /**
     * @param  array<int, ContactList>  $contactList
     *
     * @throws FatalRequestException
     * @throws RequestException
     */
    public function createContact(
        string $email,
        array $contactList = []
    ): void {

        /** @var array<int, int> $contactList */
        $contactList = array_map(
            static fn (ContactList $contactList) => MailTrapContactList::fromContactList($contactList)->value,
            $contactList
        );

        $this->mailTrapConnector->send(
            new CreateNewContactRequest(
                email: $email,
                listIds: $contactList
            )
        );

    }
}
