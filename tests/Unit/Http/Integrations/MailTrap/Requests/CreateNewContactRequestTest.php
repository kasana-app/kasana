<?php

declare(strict_types=1);

use App\Enums\MailTrapContactList;
use App\Http\Integrations\MailTrap\MailTrapConnector;
use App\Http\Integrations\MailTrap\Requests\CreateNewContactRequest;
use Illuminate\Contracts\Container\BindingResolutionException;
use Saloon\Http\Faking\MockClient;
use Saloon\Http\Faking\MockResponse;

test('creates a new contact',
    /**
     * @throws BindingResolutionException
     */
    function (): void {

        $mailTrapConnector = $this->app->make(MailTrapConnector::class);
        $mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $createNewContactResponse = $mailTrapConnector->send(
            new CreateNewContactRequest(
                email: 'francisco.barrento+16@gmail.com',
                listIds: [
                    MailTrapContactList::EarlyBirds->value,
                ]
            )
        );

        expect($createNewContactResponse->json('data'))
            ->toHaveKey('email')
            ->toHaveKey('list_ids')
            ->and($createNewContactResponse->status())
            ->toBe(201);
    });
