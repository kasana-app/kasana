<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Actions\CreateUser;
use App\Actions\DeleteUser;
use App\Http\Requests\CreateUserRequest;
use App\Http\Requests\DeleteUserRequest;
use App\Models\User;
use Illuminate\Container\Attributes\CurrentUser;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

final readonly class UserController
{
    public function create(): Response
    {
        return Inertia::render('user/create');
    }

    public function store(CreateUserRequest $createUserRequest, CreateUser $createUser): RedirectResponse
    {
        /** @var array<string, mixed> $attributes */
        $attributes = $createUserRequest->safe()->except('password');

        $user = $createUser->handle(
            $attributes,
            $createUserRequest->string('password')->value(),
        );

        Auth::login($user);

        $createUserRequest->session()->regenerate();

        return redirect()->intended(route('dashboard', absolute: false));
    }

    public function destroy(DeleteUserRequest $deleteUserRequest, #[CurrentUser] User $user, DeleteUser $deleteUser): RedirectResponse
    {
        Auth::logout();

        $deleteUser->handle($user);

        $deleteUserRequest->session()->invalidate();
        $deleteUserRequest->session()->regenerateToken();

        return to_route('home');
    }
}
