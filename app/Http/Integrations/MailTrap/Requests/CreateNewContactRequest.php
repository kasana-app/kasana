<?php

declare(strict_types=1);

namespace App\Http\Integrations\MailTrap\Requests;

use Saloon\Contracts\Body\HasBody;
use Saloon\Enums\Method;
use Saloon\Http\Request;
use Saloon\Traits\Body\HasJsonBody;

final class CreateNewContactRequest extends Request implements HasBody
{
    use HasJsonBody;

    /**
     * The HTTP method of the request
     */
    protected Method $method = Method::POST;

    /**
     * @param  array<int, int>|null  $listIds
     */
    public function __construct(
        private readonly string $email,
        private readonly ?string $firstName = null,
        private readonly ?string $lastName = null,
        private readonly ?array $listIds = []
    ) {}

    /**
     * The endpoint for the request
     */
    public function resolveEndpoint(): string
    {
        return '/contacts';
    }

    /**
     * @return array<string, array<string, string|array<int, int>|null>>
     */
    public function defaultBody(): array
    {
        return [
            'contact' => [
                'email' => $this->email,
                'first_name' => $this->firstName,
                'last_name' => $this->lastName,
                'list_ids' => $this->listIds,
            ],
        ];
    }
}
