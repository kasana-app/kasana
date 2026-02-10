<?php

declare(strict_types=1);

use App\Actions\CreateEarlyBird;
use App\Http\Integrations\MailTrap\MailTrapConnector;
use App\Http\Integrations\MailTrap\Requests\CreateNewContactRequest;
use App\Services\MailTrapService;
use Saloon\Http\Faking\MockClient;
use Saloon\Http\Faking\MockResponse;

beforeEach(
    /**
     * @throws Throwable
     */
    function (): void {
        $this->mailTrapConnector = resolve(MailTrapConnector::class);

        // Bind to container so all instances use this mock
        $this->instance(MailTrapConnector::class, $this->mailTrapConnector);

        $this->mailTrapService = new MailTrapService($this->mailTrapConnector);
        $this->action = new CreateEarlyBird($this->mailTrapService);
    });

test('creates early bird contact with email',
    /**
     * @throws Throwable
     */
    function (): void {
        $email = 'test@example.com';

        $this->mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $this->action->handle($email);

        /** @var MockClient $mockClient */
        $mockClient = $this->mailTrapConnector->getMockClient();

        expect($mockClient->getLastRequest())->not->toBeNull();
    });

test('passes email to MailTrapService',
    /**
     * @throws Throwable
     */
    function (): void {
        $email = 'john.doe@example.com';

        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->action->handle($email);

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest->body()->all()['contact']['email'])
            ->toBe($email);
    });

test('passes EarlyBirds contact list to MailTrapService',
    /**
     * @throws Throwable
     */
    function (): void {
        $email = 'test@example.com';

        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->action->handle($email);

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest->body()->all()['contact']['list_ids'])
            ->toBe([203640]); // EarlyBirds = 203640
    });

test('handles various email formats',
    /**
     * @throws Throwable
     */
    function (string $email): void {
        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->action->handle($email);

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest->body()->all()['contact']['email'])
            ->toBe($email);
    })->with([
        'simple email' => ['user@example.com'],
        'email with plus' => ['user+tag@example.com'],
        'email with subdomain' => ['user@mail.example.com'],
        'email with numbers' => ['user123@example.com'],
        'email with dashes' => ['first-last@example.com'],
        'email with dots' => ['first.last@example.com'],
    ]);

test('can be resolved from container',
    /**
     * @throws Throwable
     */
    function (): void {
        $createEarlyBird = resolve(CreateEarlyBird::class);

        expect($createEarlyBird)->toBeInstanceOf(CreateEarlyBird::class);
    });
