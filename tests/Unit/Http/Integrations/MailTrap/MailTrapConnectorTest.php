<?php

declare(strict_types=1);

use App\Http\Integrations\MailTrap\MailTrapConnector;
use Illuminate\Contracts\Container\BindingResolutionException;

test('has the correct base URL',
    /**
     * @throws BindingResolutionException
     * */
    function (): void {

        config()->set('services.mailtrap.account_id', '12345');

        $connector = $this->app->make(MailTrapConnector::class);

        expect($connector->resolveBaseUrl())
            ->toBe('https://mailtrap.io/api/accounts/12345');
    });
