<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateEarlyBird;
use App\Http\Requests\CreateEarlyBirdRequest;
use Illuminate\Http\RedirectResponse;
use Saloon\Exceptions\Request\FatalRequestException;
use Saloon\Exceptions\Request\RequestException;

use function to_route;

final class EarlyBirdController
{
    /**
     * @throws FatalRequestException
     * @throws RequestException
     */
    public function store(
        CreateEarlyBirdRequest $createEarlyBirdRequest,
        CreateEarlyBird $createEarlyBird
    ): RedirectResponse {

        $createEarlyBird->handle($createEarlyBirdRequest->string('email')->toString());

        return to_route('home');

    }
}
