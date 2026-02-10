<?php

declare(strict_types=1);

namespace App\Http\Integrations\MailTrap;

use Illuminate\Container\Attributes\Config;
use Saloon\Http\Auth\TokenAuthenticator;
use Saloon\Http\Connector;
use Saloon\Traits\Plugins\AcceptsJson;
use SensitiveParameter;

final class MailTrapConnector extends Connector
{
    use AcceptsJson;

    public function __construct(
        #[SensitiveParameter]
        #[Config('services.mailtrap.token')]
        private readonly string $token,
        #[SensitiveParameter]
        #[Config('services.mailtrap.account_id')]
        private readonly string $accountId
    ) {}

    /**
     * The Base URL of the API
     */
    public function resolveBaseUrl(
    ): string {
        return "https://mailtrap.io/api/accounts/$this->accountId";
    }

    protected function defaultAuth(): TokenAuthenticator
    {
        return new TokenAuthenticator($this->token);
    }

    /**
     * Default headers for every request
     */
    protected function defaultHeaders(): array
    {
        return [];
    }

    /**
     * Default HTTP client options
     */
    protected function defaultConfig(): array
    {
        return [];
    }
}
