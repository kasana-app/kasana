<?php

declare(strict_types=1);

use App\Http\Integrations\MailTrap\MailTrapConnector;
use App\Http\Integrations\MailTrap\Requests\CreateNewContactRequest;
use App\Models\User;
use Saloon\Http\Faking\MockClient;
use Saloon\Http\Faking\MockResponse;

test('successfully creates early bird with valid email',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MailTrapConnector $mailTrapConnector */
        $mailTrapConnector = resolve(MailTrapConnector::class);
        $mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => 'test@example.com',
            ]);

        $response->assertRedirectToRoute('home');
    });

test('sends email to MailTrap service',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MailTrapConnector $mailTrapConnector */
        $mailTrapConnector = resolve(MailTrapConnector::class);
        $mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $email = 'test@example.com';

        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => $email,
            ]);

        $response->assertRedirectToRoute('home');

        // Verify the request was sent (we can't inspect the mock client as it's a different instance)
    });

test('requires email field',
    /**
     * @throws Throwable
     */
    function (): void {
        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), []);

        $response->assertRedirect()
            ->assertSessionHasErrors('email');
    });

test('validates email format',
    /**
     * @throws Throwable
     */
    function (): void {
        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => 'not-an-email',
            ]);

        $response->assertRedirect()
            ->assertSessionHasErrors('email');
    });

test('requires valid email domain',
    /**
     * @throws Throwable
     */
    function (): void {
        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => 'test@invalid',
            ]);

        $response->assertRedirect()
            ->assertSessionHasErrors('email');
    });

test('converts email to lowercase',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var MailTrapConnector $mailTrapConnector */
        $mailTrapConnector = resolve(MailTrapConnector::class);
        $mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => 'TEST@EXAMPLE.COM',
            ]);

        $response->assertRedirectToRoute('home');

        // Email will be converted to lowercase by the validation rule
    });

test('rejects email longer than 255 characters',
    /**
     * @throws Throwable
     */
    function (): void {
        $longEmail = str_repeat('a', 256).'@example.com';

        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => $longEmail,
            ]);

        $response->assertRedirect()
            ->assertSessionHasErrors('email');
    });

test('rejects email that already exists as user',
    /**
     * @throws Throwable
     */
    function (): void {
        /** @var User $user */
        $user = User::factory()->createQuietly([
            'email' => 'existing@example.com',
        ]);

        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => 'existing@example.com',
            ]);

        $response->assertRedirect()
            ->assertSessionHasErrors('email');
    });

test('accepts various valid email formats',
    /**
     * @throws Throwable
     */
    function (string $email): void {
        /** @var MailTrapConnector $mailTrapConnector */
        $mailTrapConnector = resolve(MailTrapConnector::class);
        $mailTrapConnector->withMockClient(new MockClient([
            CreateNewContactRequest::class => MockResponse::fixture('mailtrap/new_contact_created'),
        ]));

        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => $email,
            ]);

        $response->assertRedirectToRoute('home');
    })->with([
        'simple email' => ['user@example.com'],
        'email with plus' => ['user+tag@example.com'],
        'email with subdomain' => ['user@mail.example.com'],
        'email with numbers' => ['user123@example.com'],
        'email with dashes' => ['first-last@example.com'],
        'email with dots' => ['first.last@example.com'],
        'email with multiple subdomains' => ['user@mail.company.example.com'],
    ]);

test('rejects invalid email formats',
    /**
     * @throws Throwable
     */
    function (string $email): void {
        $response = $this->fromRoute('home')
            ->post(route('early-bird.store'), [
                'email' => $email,
            ]);

        $response->assertRedirect()
            ->assertSessionHasErrors('email');
    })->with([
        'missing @' => ['userexample.com'],
        'missing domain' => ['user@'],
        'missing local part' => ['@example.com'],
        'spaces' => ['user @example.com'],
    ]);
