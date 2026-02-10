<?php

declare(strict_types=1);

use App\Http\Integrations\MailTrap\MailTrapConnector;
use App\Http\Integrations\MailTrap\Requests\GetAllContactListsRequest;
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
            GetAllContactListsRequest::class => MockResponse::fixture('mailtrap/all_contact_lists'),
        ]));

        $getAllContactListsTesponse = $mailTrapConnector->send(
            new GetAllContactListsRequest()
        );

        expect($getAllContactListsTesponse->status())
            ->toBe(200);

    });
