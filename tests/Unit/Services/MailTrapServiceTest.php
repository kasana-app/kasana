<?php

declare(strict_types=1);

use App\Enums\ContactList;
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
    });

test('creates contact with email only',
    /**
     * @throws Throwable
     */
    function (): void {
        $this->mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $this->mailTrapService->createContact(
            email: 'test@example.com'
        );

        /** @var MockClient $mockClient */
        $mockClient = $this->mailTrapConnector->getMockClient();

        expect($mockClient->getLastRequest())
            ->not->toBeNull();
    });

test('creates contact with email and contact list',
    /**
     * @throws Throwable
     */
    function (): void {
        $this->mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: [ContactList::Users]
        );

        /** @var MockClient $mockClient */
        $mockClient = $this->mailTrapConnector->getMockClient();

        expect($mockClient->getLastRequest())
            ->not->toBeNull();
    });

test('creates contact with multiple contact lists',
    /**
     * @throws Throwable
     */
    function (): void {
        $this->mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: [ContactList::Users, ContactList::EarlyBirds]
        );

        /** @var MockClient $mockClient */
        $mockClient = $this->mailTrapConnector->getMockClient();

        expect($mockClient->getLastRequest())
            ->not->toBeNull();
    });

test('creates contact with empty contact list array',
    /**
     * @throws Throwable
     */
    function (): void {
        $this->mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: []
        );

        /** @var MockClient $mockClient */
        $mockClient = $this->mailTrapConnector->getMockClient();

        expect($mockClient->getLastRequest())
            ->not->toBeNull();
    });

test('transforms ContactList enums to MailTrapContactList integers',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MockClient $mockClient */
        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: [ContactList::Users, ContactList::EarlyBirds]
        );

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest)
            ->toBeInstanceOf(CreateNewContactRequest::class)
            ->and($lastRequest->body()->all())
            ->toHaveKey('contact')
            ->and($lastRequest->body()->all()['contact'])
            ->toHaveKey('list_ids')
            ->and($lastRequest->body()->all()['contact']['list_ids'])
            ->toBe([203540, 203640]); // Users = 203540, EarlyBirds = 203640
    });

test('handles EarlyBirds contact list',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MockClient $mockClient */
        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: [ContactList::EarlyBirds]
        );

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest->body()->all()['contact']['list_ids'])
            ->toBe([203640]); // EarlyBirds = 203640
    });

test('handles Users contact list',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MockClient $mockClient */
        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: [ContactList::Users]
        );

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest->body()->all()['contact']['list_ids'])
            ->toBe([203540]); // Users = 203540
    });

test('throws exception when Newsletter contact list is used',
    /**
     * @throws Throwable
     */
    function (): void {
        $this->mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $this->mailTrapService->createContact(
            email: 'test@example.com',
            contactList: [ContactList::Newsletter]
        );
    })->throws(InvalidArgumentException::class, 'Newsletter contact list is not supported in MailTrap.');

test('passes email to CreateNewContactRequest',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MockClient $mockClient */
        $mockClient = new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]);

        $this->mailTrapConnector->withMockClient($mockClient);

        $this->mailTrapService->createContact(
            email: 'john.doe@example.com'
        );

        /** @var CreateNewContactRequest $lastRequest */
        $lastRequest = $mockClient->getLastRequest();

        expect($lastRequest->body()->all()['contact']['email'])
            ->toBe('john.doe@example.com');
    });
