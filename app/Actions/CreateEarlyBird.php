<?php

declare(strict_types=1);

namespace App\Actions;

use App\Enums\ContactList;
use App\Services\MailTrapService;
use Saloon\Exceptions\Request\FatalRequestException;
use Saloon\Exceptions\Request\RequestException;

final readonly class CreateEarlyBird
{
    public function __construct(
        private MailTrapService $mailTrapService,
    ) {}

    /**
     * @throws FatalRequestException
     * @throws RequestException
     */
    public function handle(string $email): void
    {

        $this->mailTrapService->createContact(
            email: $email,
            contactList: [ContactList::EarlyBirds]
        );

    }
}
