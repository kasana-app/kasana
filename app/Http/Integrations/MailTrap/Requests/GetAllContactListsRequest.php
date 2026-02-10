<?php

declare(strict_types=1);

namespace App\Http\Integrations\MailTrap\Requests;

use Saloon\Enums\Method;
use Saloon\Http\Request;

final class GetAllContactListsRequest extends Request
{
    /**
     * The HTTP method of the request
     */
    protected Method $method = Method::GET;

    /**
     * The endpoint for the request
     */
    public function resolveEndpoint(): string
    {
        return '/contacts/lists';
    }
}
